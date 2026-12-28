import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StripComponent } from './strip.component';

describe('StripComponent', () => {
  let component: StripComponent;
  let fixture: ComponentFixture<StripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StripComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates selection and reset targets when the host changes modules', () => {
    fixture.componentRef.setInput('data', { modules: { theme: { data: [] } } });
    fixture.detectChanges();
    component.toggleModule('theme');
    expect(component.showSelectionPanel).toBe(true);
    fixture.componentRef.setInput('data', { modules: { fontSize: { data: [] } } });
    fixture.detectChanges();
    expect(component.moduleKeys).toEqual(['fontSize']);
    expect(component.showSelectionPanel).toBe(false);
  });
});
