import type { IncomingMessage, ServerResponse } from 'node:http';
import { SECURITY_CONFIG } from '../config/constants';
import { BadRequestError, NotFoundError, AppError } from '../domain/errors';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'OPTIONS' | 'PATCH';

export interface ApiRequest extends IncomingMessage {
  path: string;
  query: Record<string, string>;
  params: Record<string, string>;
  body: any;
  user?: {
    accountId: string;
    email: string;
  };
}

export interface ApiResponse extends ServerResponse {
  json(statusCode: number, data: unknown): void;
  send(statusCode: number, text: string, contentType?: string): void;
}

export type Middleware = (
  req: ApiRequest,
  res: ApiResponse,
  next: (err?: unknown) => void
) => void | Promise<void>;

export type RouteHandler = (
  req: ApiRequest,
  res: ApiResponse,
  next: (err?: unknown) => void
) => void | Promise<void>;

interface RouteEntry {
  method: HttpMethod;
  pattern: RegExp;
  paramNames: string[];
  handlers: RouteHandler[];
}

export class Router {
  private routes: RouteEntry[] = [];
  private middlewares: Middleware[] = [];

  use(middleware: Middleware): void {
    this.middlewares.push(middleware);
  }

  addRoute(method: HttpMethod, pathPattern: string, ...handlers: RouteHandler[]): void {
    const paramNames: string[] = [];
    const regexPattern = pathPattern
      .replace(/:([a-zA-Z0-9_]+)/g, (_, name) => {
        paramNames.push(name);
        return '([^/]+)';
      })
      .replace(/\//g, '\\/');

    const pattern = new RegExp(`^${regexPattern}$`);
    this.routes.push({
      method,
      pattern,
      paramNames,
      handlers
    });
  }

  get(path: string, ...handlers: RouteHandler[]): void {
    this.addRoute('GET', path, ...handlers);
  }

  post(path: string, ...handlers: RouteHandler[]): void {
    this.addRoute('POST', path, ...handlers);
  }

  put(path: string, ...handlers: RouteHandler[]): void {
    this.addRoute('PUT', path, ...handlers);
  }

  delete(path: string, ...handlers: RouteHandler[]): void {
    this.addRoute('DELETE', path, ...handlers);
  }

  async handle(rawReq: IncomingMessage, rawRes: ServerResponse): Promise<void> {
    const req = rawReq as ApiRequest;
    const res = rawRes as ApiResponse;

    // Augment response
    res.json = (statusCode: number, data: unknown) => {
      res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(JSON.stringify(data));
    };

    res.send = (statusCode: number, text: string, contentType = 'text/plain') => {
      res.writeHead(statusCode, {
        'Content-Type': contentType,
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(text);
    };

    // Parse URL, path, and query
    const rawUrl = req.url || '/';
    const [pathname, queryString] = rawUrl.split('?');
    req.path = pathname || '/';
    req.query = {};
    req.params = {};

    if (queryString) {
      const searchParams = new URLSearchParams(queryString);
      for (const [key, value] of searchParams.entries()) {
        req.query[key] = value;
      }
    }

    try {
      // Execute global middlewares
      for (const mw of this.middlewares) {
        let middlewareError: unknown = null;
        await new Promise<void>((resolve, reject) => {
          try {
            const maybePromise = mw(req, res, (err) => {
              if (err) reject(err);
              else resolve();
            });
            if (maybePromise && typeof (maybePromise as Promise<void>).catch === 'function') {
              (maybePromise as Promise<void>).catch(reject);
            }
          } catch (err) {
            reject(err);
          }
        }).catch((err) => {
          middlewareError = err;
        });

        if (middlewareError) {
          throw middlewareError;
        }

        if (res.writableEnded) {
          return;
        }
      }

      // Handle OPTIONS preflight
      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }

      // Match route
      const method = (req.method || 'GET').toUpperCase() as HttpMethod;
      let matchedRoute: RouteEntry | null = null;
      let matchResult: RegExpExecArray | null = null;

      for (const route of this.routes) {
        if (route.method !== method) continue;
        const match = route.pattern.exec(req.path);
        if (match) {
          matchedRoute = route;
          matchResult = match;
          break;
        }
      }

      if (!matchedRoute || !matchResult) {
        throw new NotFoundError(`Endpoint not found: ${method} ${req.path}`);
      }

      // Extract params
      for (let i = 0; i < matchedRoute.paramNames.length; i++) {
        const name = matchedRoute.paramNames[i]!;
        const val = matchResult[i + 1]!;
        req.params[name] = decodeURIComponent(val);
      }

      // Parse JSON body if applicable
      if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
        req.body = await parseRequestBody(req);
      }

      // Execute route handlers sequentially via next()
      let index = 0;
      const executeNext = async (err?: unknown): Promise<void> => {
        if (err) throw err;
        if (index < matchedRoute!.handlers.length && !res.writableEnded) {
          const handler = matchedRoute!.handlers[index++]!;
          // Call handler with next callback
          await handler(req, res, executeNext);
        }
      };

      await executeNext();
    } catch (err) {
      if (err instanceof AppError) {
        res.json(err.statusCode, err.toResponse());
      } else {
        res.json(500, {
          error: {
            code: 'INTERNAL_SERVER_ERROR',
            message: err instanceof Error ? err.message : 'An unexpected internal server error occurred.'
          }
        });
      }
    }
  }
}

async function parseRequestBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let raw = '';
    let bytesReceived = 0;

    req.on('data', (chunk) => {
      bytesReceived += chunk.length;
      if (bytesReceived > SECURITY_CONFIG.MAX_BODY_BYTES) {
        reject(new BadRequestError('Request payload exceeds maximum allowed size (1 MB).'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf-8');
    });

    req.on('end', () => {
      if (!raw || !raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new BadRequestError('Malformed JSON payload in request body.'));
      }
    });

    req.on('error', (err) => {
      reject(err);
    });
  });
}
