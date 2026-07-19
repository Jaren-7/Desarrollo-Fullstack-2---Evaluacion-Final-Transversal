import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Carreras } from './carreras';

xdescribe('Carreras', () => {
  let component: Carreras;
  let fixture: ComponentFixture<Carreras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carreras],
    }).compileComponents();

    fixture = TestBed.createComponent(Carreras);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  xit('should create', () => {
    expect(component).toBeTruthy();
  });
});
