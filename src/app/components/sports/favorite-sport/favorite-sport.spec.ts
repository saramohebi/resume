import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoriteSport } from './favorite-sport';

describe('FavoriteSport', () => {
  let component: FavoriteSport;
  let fixture: ComponentFixture<FavoriteSport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoriteSport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavoriteSport);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
