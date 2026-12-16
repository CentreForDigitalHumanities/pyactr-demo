import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemoryChunksView } from './memory-chunks-view';

describe('MemoryChunksView', () => {
  let component: MemoryChunksView;
  let fixture: ComponentFixture<MemoryChunksView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryChunksView]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MemoryChunksView);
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
