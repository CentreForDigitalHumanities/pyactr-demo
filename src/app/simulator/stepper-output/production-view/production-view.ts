import { Component, input } from '@angular/core';
import { ProductionRules } from '../../../shared/state';

@Component({
  imports: [],
  selector: 'app-production-view',
  styleUrl: './production-view.scss',
  templateUrl: './production-view.html',
})
export class ProductionView {
    rules = input.required<ProductionRules>();
}
