import { Component, input } from '@angular/core';
import { Simulation } from '../simulation-manager';
import { OutputConsole } from '../output-console/output-console';

@Component({
  imports: [OutputConsole],
  selector: 'app-stepper-output',
  styleUrl: './stepper-output.scss',
  templateUrl: './stepper-output.html',
})
export class StepperOutput {
    simulation = input.required<Simulation>();
}
