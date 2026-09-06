import { describe, it, expect } from 'vitest';
import { isChromeExtension, getPlatformType } from '../src/core/utils/platform';

describe('platform utilities', () => {
  it('should return false for isChromeExtension in node/unit test environment', () => {
    expect(isChromeExtension()).toBe(false);
  });

  it('should return "web_browser" in node/unit test environment', () => {
    expect(getPlatformType()).toBe('web_browser');
  });
});
