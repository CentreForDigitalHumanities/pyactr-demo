import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepperOutput } from './stepper-output';

describe('StepperOutput', () => {
  let component: StepperOutput;
  let fixture: ComponentFixture<StepperOutput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepperOutput]
    })
      .compileComponents();

    fixture = TestBed.createComponent(StepperOutput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
