import { Component, input } from '@angular/core';
import { MemoryChunk } from '../../../shared/state';
import { CommonModule } from '@angular/common';

/** Displays a list of memory chunks */
@Component({
  imports: [CommonModule],
  selector: 'app-memory-chunks-view',
  styleUrl: './memory-chunks-view.scss',
  templateUrl: './memory-chunks-view.html',
})
export class MemoryChunksView {
    chunks = input.required<MemoryChunk[]>();
    keys = (obj: object): string[] => Object.keys(obj);
}
