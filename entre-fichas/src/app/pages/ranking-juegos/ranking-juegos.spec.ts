import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RankingJuegos } from './ranking-juegos';

xdescribe('RankingJuegos', () => {
  let component: RankingJuegos;
  let fixture: ComponentFixture<RankingJuegos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RankingJuegos],
    }).compileComponents();

    fixture = TestBed.createComponent(RankingJuegos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  xit('should create', () => {
    expect(component).toBeTruthy();
  });
});
