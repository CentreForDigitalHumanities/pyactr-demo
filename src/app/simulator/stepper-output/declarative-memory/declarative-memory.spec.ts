import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeclarativeMemory } from './declarative-memory';

describe('DeclarativeMemory', () => {
  let component: DeclarativeMemory;
  let fixture: ComponentFixture<DeclarativeMemory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclarativeMemory]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DeclarativeMemory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
