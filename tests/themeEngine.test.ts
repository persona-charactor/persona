import { describe, it, expect } from 'vitest';
import { applyThemeTokens } from '../src/features/theme/themeEngine';
import { BUILT_IN_PERSONAS } from '../src/features/persona/data/builtInPersonas';

describe('themeEngine', () => {
  it('should safely execute without error when document is undefined or in node', () => {
    const vigilante = BUILT_IN_PERSONAS[0]!;
    expect(() => applyThemeTokens(vigilante.theme)).not.toThrow();
  });

  it('should set CSS custom properties on documentElement when document is mocked', () => {
    const mockStyles: Record<string, string> = {};
    const mockAttributes: Record<string, string> = {};

    const mockElement = {
      style: {
        setProperty: (key: string, val: string) => {
          mockStyles[key] = val;
        }
      },
      setAttribute: (name: string, val: string) => {
        mockAttributes[name] = val;
      }
    };

    // Temporarily mount mock document
    const originalDocument = global.document;
    // @ts-expect-error - Mocking global document for node test
    global.document = { documentElement: mockElement };

    try {
      const stoic = BUILT_IN_PERSONAS[1]!;
      applyThemeTokens(stoic.theme);

      expect(mockStyles['--bg-primary']).toBe(stoic.theme.colors.bgPrimary);
      expect(mockStyles['--accent']).toBe(stoic.theme.colors.accent);
      expect(mockAttributes['data-persona-theme']).toBe(stoic.theme.id);
      expect(mockAttributes['data-theme-mode']).toBe('dark');
    } finally {
      global.document = originalDocument;
    }
  });
});
