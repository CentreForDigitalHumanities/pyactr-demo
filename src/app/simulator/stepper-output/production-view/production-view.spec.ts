import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductionView } from './production-view';

describe('ProductionView', () => {
  let component: ProductionView;
  let fixture: ComponentFixture<ProductionView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductionView]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ProductionView);
    fixture.componentRef.setInput('rules', {
        'test': ''
    });
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
