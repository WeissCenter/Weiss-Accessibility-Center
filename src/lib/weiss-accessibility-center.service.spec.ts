import { WeissAccessibilityCenterService } from './weiss-accessibility-center.service';

describe('WeissAccessibilityCenterService', () => {
  const key = 'weiss-accessibility-settings';
  let host: Document;

  beforeEach(() => {
    host = document.implementation.createHTMLDocument();
    localStorage.removeItem(key);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    localStorage.removeItem(key);
  });

  it('preserves host language and direction through initialization, updates and reset', () => {
    host.documentElement.lang = 'fr-CA';
    host.documentElement.dir = 'ltr';
    localStorage.setItem(key, JSON.stringify({ language: 'ar' }));
    const service = new WeissAccessibilityCenterService(host, 'browser');
    const expectHostLanguage = () => {
      expect(host.documentElement.lang).toBe('fr-CA');
      expect(host.documentElement.dir).toBe('ltr');
    };
    expectHostLanguage();
    expect(host.documentElement.dataset.weissAccessibilityLanguage).toBe('ar');
    service.updateSettings({ language: 'es' });
    expectHostLanguage();
    expect(host.documentElement.dataset.weissAccessibilityLanguage).toBe('es');
    service.resetSettings();
    expectHostLanguage();
  });

  it('leaves host attributes absent when rendering on the server', () => {
    new WeissAccessibilityCenterService(host, 'server');
    expect(host.documentElement.hasAttribute('lang')).toBe(false);
    expect(host.documentElement.hasAttribute('dir')).toBe(false);
  });

  it('applies and resets settings even when browser storage is unavailable', () => {
    const blocked = () => { throw new DOMException('Blocked', 'SecurityError'); };
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    const service = new WeissAccessibilityCenterService(host, 'browser');
    service.updateSettings({ fontSize: 'large' });
    expect(service.getCurrentSettings().fontSize).toBe('large');
    expect(host.documentElement.dataset.weissAccessibilityFontSize).toBe('large');
    service.resetSettings();
    expect(host.documentElement.dataset.weissAccessibilityFontSize).toBe('default');
  });

  it('restores saved settings when storage is available', () => {
    new WeissAccessibilityCenterService(host, 'browser').updateSettings({ theme: 'monochrome' });
    const restored = new WeissAccessibilityCenterService(host, 'browser');
    expect(restored.getCurrentSettings().theme).toBe('monochrome');
  });
});
