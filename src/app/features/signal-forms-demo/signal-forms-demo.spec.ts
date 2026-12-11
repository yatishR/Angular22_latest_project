import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalFormsDemoComponent } from './signal-forms-demo';

describe('SignalFormsDemoComponent', () => {
  let component: SignalFormsDemoComponent;
  let fixture: ComponentFixture<SignalFormsDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalFormsDemoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalFormsDemoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
