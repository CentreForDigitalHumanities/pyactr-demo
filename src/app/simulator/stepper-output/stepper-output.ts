import { Component, input } from '@angular/core';
import { Simulation } from '../simulation-manager';
import { OutputConsole } from '../output-console/output-console';
import { NgbNav, NgbNavContent, NgbNavItem, NgbNavLink, NgbNavLinkBase, NgbNavLinkButton, NgbNavOutlet } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';

@Component({
    imports: [
        OutputConsole, NgbNavContent, NgbNav, NgbNavItem, NgbNavLink, NgbNavLinkButton,
        NgbNavLinkBase, NgbNavOutlet, CommonModule,
    ],
    selector: 'app-stepper-output',
    styleUrl: './stepper-output.scss',
    templateUrl: './stepper-output.html',
})
export class StepperOutput {
    simulation = input.required<Simulation>();
}
