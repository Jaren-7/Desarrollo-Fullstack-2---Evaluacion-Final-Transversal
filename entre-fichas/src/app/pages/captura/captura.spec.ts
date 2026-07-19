import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Captura } from './captura';

xdescribe('Captura', () => {
  let component: Captura;
  let fixture: ComponentFixture<Captura>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Captura],
    }).compileComponents();

    fixture = TestBed.createComponent(Captura);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  xit('should create', () => {
    expect(component).toBeTruthy();
  });
});
