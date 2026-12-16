import { Component, computed, input } from '@angular/core';
import { ProductionRules } from '../../../shared/state';
import { CommonModule } from '@angular/common';

/** Displays a set of production rules */
@Component({
  imports: [CommonModule],
  selector: 'app-production-view',
  styleUrl: './production-view.scss',
  templateUrl: './production-view.html',
})
export class ProductionView {
    rules = input.required<ProductionRules>();
    rulesArray = computed(() => {
        const rules = this.rules();
        const keys = Object.keys(rules);
        return keys.map(key => [key, rules[key]]);
    });
}
