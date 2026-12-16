import { Component, input, model } from '@angular/core';
import { Simulation } from '../simulation-manager';
import { OutputConsole } from '../output-console/output-console';
import { NgbNav, NgbNavContent, NgbNavItem, NgbNavLinkBase, NgbNavLinkButton, NgbNavOutlet, NgbDropdown, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { MemoryChunksView } from './memory-chunks-view/memory-chunks-view';
import { ProductionView } from './production-view/production-view';
import { FormsModule } from '@angular/forms';

/**
 * Container for all output (console, model state) from the stepper
 */
@Component({
    imports: [
    OutputConsole, NgbNavContent, NgbNav, NgbNavItem, NgbNavLinkButton,
    NgbNavLinkBase, NgbNavOutlet, CommonModule, MemoryChunksView,
    ProductionView, FormsModule
],
    selector: 'app-stepper-output',
    styleUrl: './stepper-output.scss',
    templateUrl: './stepper-output.html',
})
export class StepperOutput {
    simulation = input.required<Simulation>();
    stateView = model<'decmem' | 'goal' | 'productions'>('decmem');
}
