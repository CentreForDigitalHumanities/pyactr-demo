import { Component, input } from '@angular/core';
import { ModelState } from '../../../shared/state';

@Component({
  imports: [],
  selector: 'app-declarative-memory',
  styleUrl: './declarative-memory.scss',
  templateUrl: './declarative-memory.html',
})
export class DeclarativeMemory {
    modelState = input.required<ModelState>();
}
