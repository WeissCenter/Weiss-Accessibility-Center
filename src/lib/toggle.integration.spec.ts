import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { WeissAccessibilityCenterComponent, WeissAccessibilityToggleDirective } from '../public-api';

@Component({
  standalone: true,
  imports: [WeissAccessibilityCenterComponent, WeissAccessibilityToggleDirective],
  template: `
    <button weissA11yToggle="settings"><span>Open</span></button>
    <weiss-accessibility-center />
  `,
})
class Host {}

describe('Zoneless host', () => {
  it.each(['click', 'Enter', ' '])('opens via %s and restores focus on Escape', async (key) => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const button = root.querySelector('button')!;
    const dialog = root.querySelector<HTMLElement>('[role=dialog]')!;
    expect(button.getAttribute('aria-controls')).toBe(dialog.id);
    expect(dialog.hidden).toBe(true);

    if (key === 'click') {
      button.querySelector('span')!.click();
    } else {
      button.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    }
    await fixture.whenStable();
    expect(dialog.hidden).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(dialog.hidden).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });
});
