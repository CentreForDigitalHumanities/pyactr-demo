import { Component, input } from '@angular/core';
import { ModelState } from '../../../shared/state';
import { CommonModule } from '@angular/common';


@Component({
  imports: [CommonModule],
  selector: 'app-declarative-memory',
  styleUrl: './declarative-memory.scss',
  templateUrl: './declarative-memory.html',
})
export class DeclarativeMemory {
    modelState = input.required<ModelState>();
    keys = (obj: object): string[] => Object.keys(obj);
}
