export interface RawFeedItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  imageUrl?: string;
  author?: string;
}

export function cleanHtml(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, '$1')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\s+([!?,.:;])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Robust RSS 2.0 & Atom parser that extracts normalized feed items
 * without external XML parser dependencies. Works across browser and Node.
 */
export function parseRssOrAtom(xmlText: string): RawFeedItem[] {
  const items: RawFeedItem[] = [];

  // Match either RSS <item>...</item> or Atom <entry>...</entry>
  const itemRegex = /<(?:item|entry)[\s\S]*?<\/(?:item|entry)>/gi;
  const rawItems = xmlText.match(itemRegex) || [];

  for (const block of rawItems) {
    // 1. Title
    const titleMatch =
      block.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/i) ||
      block.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = cleanHtml(titleMatch ? titleMatch[1] ?? '' : '');
    if (!title) continue;

    // 2. Link
    let link = '';
    const atomLinkMatch = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*\/>/i) ||
                          block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
    if (atomLinkMatch && atomLinkMatch[1]) {
      link = atomLinkMatch[1].trim();
    } else {
      const rssLinkMatch = block.match(/<link>([\s\S]*?)<\/link>/i);
      if (rssLinkMatch && rssLinkMatch[1]) {
        link = cleanHtml(rssLinkMatch[1]);
      } else {
        const guidMatch = block.match(/<guid[^>]*isPermaLink=["']true["'][^>]*>([\s\S]*?)<\/guid>/i) ||
                          block.match(/<guid[^>]*>([\s\S]*?)<\/guid>/i);
        if (guidMatch && guidMatch[1] && guidMatch[1].startsWith('http')) {
          link = cleanHtml(guidMatch[1]);
        }
      }
    }
    if (!link || !link.startsWith('http')) continue;

    // 3. Description / Summary
    const descMatch =
      block.match(/<(?:content:encoded|content)><!\[CDATA\[([\s\S]*?)\]\]><\/(?:content:encoded|content)>/i) ||
      block.match(/<(?:content:encoded|content)[^>]*>([\s\S]*?)<\/(?:content:encoded|content)>/i) ||
      block.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/i) ||
      block.match(/<description[^>]*>([\s\S]*?)<\/description>/i) ||
      block.match(/<summary><!\[CDATA\[([\s\S]*?)\]\]><\/summary>/i) ||
      block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);
    const description = cleanHtml(descMatch ? descMatch[1] ?? '' : '');

    // 4. Publication Date
    const dateMatch =
      block.match(/<(?:pubDate|published|updated|dc:date)>([\s\S]*?)<\/(?:pubDate|published|updated|dc:date)>/i);
    let pubDateIso = new Date().toISOString();
    if (dateMatch && dateMatch[1]) {
      const parsed = Date.parse(dateMatch[1].trim());
      if (!isNaN(parsed)) {
        pubDateIso = new Date(parsed).toISOString();
      }
    }

    // 5. Image Extraction
    let imageUrl: string | undefined;
    const mediaThumbMatch =
      block.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i) ||
      block.match(/<media:content[^>]+url=["']([^"']+)["'][^>]*type=["']image\/[^"']+["']/i) ||
      block.match(/<media:content[^>]+url=["']([^"']+)["']/i) ||
      block.match(/<enclosure[^>]+url=["']([^"']+)["'][^>]*type=["']image\/[^"']+["']/i) ||
      block.match(/<enclosure[^>]+url=["']([^"']+)["']/i);

    if (mediaThumbMatch && mediaThumbMatch[1]) {
      const candidate = cleanHtml(mediaThumbMatch[1]);
      if (candidate.startsWith('http')) {
        imageUrl = candidate;
      }
    }

    if (!imageUrl && descMatch && descMatch[1]) {
      const imgTagMatch = descMatch[1].match(/<img[^>]+src=["']([^"']+)["']/i);
      if (imgTagMatch && imgTagMatch[1]) {
        const candidate = cleanHtml(imgTagMatch[1]);
        if (candidate.startsWith('http')) {
          imageUrl = candidate;
        }
      }
    }

    // 6. Author
    let author: string | undefined;
    const authorMatch =
      block.match(/<dc:creator><!\[CDATA\[([\s\S]*?)\]\]><\/dc:creator>/i) ||
      block.match(/<dc:creator[^>]*>([\s\S]*?)<\/dc:creator>/i) ||
      block.match(/<author><name>([\s\S]*?)<\/name><\/author>/i) ||
      block.match(/<author[^>]*>([\s\S]*?)<\/author>/i);
    if (authorMatch && authorMatch[1]) {
      author = cleanHtml(authorMatch[1]);
    }

    items.push({
      title,
      link,
      description,
      pubDate: pubDateIso,
      imageUrl,
      author
    });
  }

  return items;
}
