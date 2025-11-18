import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mealplanner } from './mealplanner';

describe('Mealplanner', () => {
  let component: Mealplanner;
  let fixture: ComponentFixture<Mealplanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mealplanner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mealplanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
