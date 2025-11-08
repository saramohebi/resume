import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoriteFood } from './favorite-food';

describe('FavoriteFood', () => {
  let component: FavoriteFood;
  let fixture: ComponentFixture<FavoriteFood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoriteFood]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavoriteFood);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
