import { Component, computed, input, ChangeDetectionStrategy, signal } from '@angular/core';
import { Simulation } from '../simulation-manager';
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { StepperOutput } from '../stepper-output/stepper-output';

@Component({
    selector: 'app-stepper',
    imports: [CommonModule, StepperOutput],
    templateUrl: './stepper.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './stepper.scss',
})
export class Stepper {
    simulation = input.required<Simulation>();
    disable$ = computed(() => this.disableStepper$(this.simulation()));

    intervalValue = signal<number>(1);
    intervalUnit = signal<string>('steps');

    onIntervalValueChange(event: Event) {
        const input = event.target as HTMLInputElement;
        const value = Number(input.value);
        if (this.intervalUnit() === 'steps') {
            this.intervalValue.set(Math.floor(value));
        } else {
            this.intervalValue.set(value);
        }
    }

    private disableStepper$(simulation: Simulation) {
        return simulation.status$.pipe(
            map(status => ['error', 'interrupt', 'complete'].includes(status.status)),
        )

    }
}
