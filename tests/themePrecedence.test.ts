import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { applyThemeTokens } from '../src/features/theme/themeEngine';
import { BUILT_IN_PERSONAS } from '../src/features/persona/data/builtInPersonas';
import { DEFAULT_PREFERENCES } from '../src/core/constants/defaults';

describe('themePrecedence', () => {
  let mockStyles: Record<string, string>;
  let mockAttributes: Record<string, string>;
  let mockClasses: Set<string>;
  const originalDocument = global.document;

  beforeEach(() => {
    mockStyles = {};
    mockAttributes = {};
    mockClasses = new Set<string>();

    const mockElement = {
      style: {
        setProperty: (key: string, val: string) => {
          mockStyles[key] = val;
        }
      },
      setAttribute: (name: string, val: string) => {
        mockAttributes[name] = val;
      },
      classList: {
        add: (cls: string) => mockClasses.add(cls),
        remove: (cls: string) => mockClasses.delete(cls)
      }
    };

    // @ts-expect-error - Mocking document for unit tests
    global.document = { documentElement: mockElement };
  });

  afterEach(() => {
    global.document = originalDocument;
  });

  it('should apply persona defaults when no preferences are specified', () => {
    const vigilante = BUILT_IN_PERSONAS[0]!;
    applyThemeTokens(vigilante.theme);

    expect(mockStyles['--bg-primary']).toBe(vigilante.theme.colors.bgPrimary);
    expect(mockStyles['--accent']).toBe(vigilante.theme.colors.accent);
    expect(mockAttributes['data-theme-mode']).toBe('dark');
  });

  it('should override dark mode with light mode when appearance preference is set to light', () => {
    const vigilante = BUILT_IN_PERSONAS[0]!;
    applyThemeTokens(vigilante.theme, {
      ...DEFAULT_PREFERENCES.appearance,
      themeMode: 'light'
    });

    expect(mockStyles['--bg-primary']).toBe('oklch(0.97 0.005 260)');
    expect(mockStyles['--text-primary']).toBe('oklch(0.12 0.01 260)');
    expect(mockAttributes['data-theme-mode']).toBe('light');
  });

  it('should scale down ambient glow when environment intensity is subtle', () => {
    const vigilante = BUILT_IN_PERSONAS[0]!;
    applyThemeTokens(vigilante.theme, {
      ...DEFAULT_PREFERENCES.appearance,
      environmentIntensity: 'subtle'
    });

    const expectedGlow = (vigilante.theme.ambientGlowIntensity ?? 0.2) * 0.5;
    expect(Number(mockStyles['--ambient-glow-intensity'])).toBeCloseTo(expectedGlow, 2);
  });

  it('should apply density compact tokens and classes', () => {
    const stoic = BUILT_IN_PERSONAS[1]!;
    applyThemeTokens(stoic.theme, {
      ...DEFAULT_PREFERENCES.appearance,
      density: 'compact'
    });

    expect(mockStyles['--space-stack']).toBe('1.0rem');
    expect(mockClasses.has('density-compact')).toBe(true);
    expect(mockClasses.has('density-comfortable')).toBe(false);
  });

  it('should override fonts with neutral sans-serif when readableFont is enabled', () => {
    const ronin = BUILT_IN_PERSONAS[3]!;
    applyThemeTokens(
      ronin.theme,
      DEFAULT_PREFERENCES.appearance,
      {
        ...DEFAULT_PREFERENCES.accessibility,
        readableFont: true
      }
    );

    expect(mockStyles['--font-heading']).toContain('SF Pro Display');
  });
});
