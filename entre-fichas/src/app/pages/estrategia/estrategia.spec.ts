import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Estrategia } from './estrategia';

xdescribe('Estrategia', () => {
  let component: Estrategia;
  let fixture: ComponentFixture<Estrategia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Estrategia],
    }).compileComponents();

    fixture = TestBed.createComponent(Estrategia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  xit('should create', () => {
    expect(component).toBeTruthy();
  });
});
