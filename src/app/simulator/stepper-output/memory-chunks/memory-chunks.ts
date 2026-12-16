import { Component, input } from '@angular/core';
import { MemoryChunk, ModelState } from '../../../shared/state';
import { CommonModule } from '@angular/common';


@Component({
  imports: [CommonModule],
  selector: 'app-memory-chunks',
  styleUrl: './memory-chunks.scss',
  templateUrl: './memory-chunks.html',
})
export class MemoryChunks {
    chunks = input.required<MemoryChunk[]>();
    keys = (obj: object): string[] => Object.keys(obj);
}
