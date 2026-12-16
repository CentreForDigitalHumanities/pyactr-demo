import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepperOutput } from './stepper-output';
import { Simulation } from '../simulation-manager';
import { PythonMock } from '../../shared/python-mock';
import { Python } from '../../shared/python';

describe('StepperOutput', () => {
  let component: StepperOutput;
  let fixture: ComponentFixture<StepperOutput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepperOutput]
    })
      .compileComponents();

    fixture = TestBed.createComponent(StepperOutput);
    const simulation = new Simulation(new PythonMock() as any as Python, '');
    fixture.componentRef.setInput('simulation', simulation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
