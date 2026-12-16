import { Component, input } from '@angular/core';
import { Simulation } from '../simulation-manager';
import { OutputConsole } from '../output-console/output-console';
import { NgbNav, NgbNavContent, NgbNavItem, NgbNavLinkBase, NgbNavLinkButton, NgbNavOutlet } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { MemoryChunks } from './memory-chunks/memory-chunks';
import { ProductionView } from './production-view/production-view';

@Component({
    imports: [
    OutputConsole, NgbNavContent, NgbNav, NgbNavItem, NgbNavLinkButton,
    NgbNavLinkBase, NgbNavOutlet, CommonModule, MemoryChunks,
    ProductionView
],
    selector: 'app-stepper-output',
    styleUrl: './stepper-output.scss',
    templateUrl: './stepper-output.html',
})
export class StepperOutput {
    simulation = input.required<Simulation>();
}
