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
    fixture.componentRef.setInput('chunks', [
        {
            typeName: 'test',
            values: {
                'x': '1',
                'y': '2',
            }
        }
    ])
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
