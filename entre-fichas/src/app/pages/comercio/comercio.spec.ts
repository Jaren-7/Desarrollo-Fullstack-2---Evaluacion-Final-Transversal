import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Comercio } from './comercio';

xdescribe('Comercio', () => {
  let component: Comercio;
  let fixture: ComponentFixture<Comercio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comercio],
    }).compileComponents();

    fixture = TestBed.createComponent(Comercio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  xit('should create', () => {
    expect(component).toBeTruthy();
  });
});
