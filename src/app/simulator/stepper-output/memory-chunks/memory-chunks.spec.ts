import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemoryChunks } from './memory-chunks';

describe('MemoryChunks', () => {
  let component: MemoryChunks;
  let fixture: ComponentFixture<MemoryChunks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryChunks]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MemoryChunks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
