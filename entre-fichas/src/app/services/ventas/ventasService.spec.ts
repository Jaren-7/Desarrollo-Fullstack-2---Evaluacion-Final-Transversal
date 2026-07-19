import { TestBed } from '@angular/core/testing';

import { VentasService } from './ventasService';

xdescribe('Ventas', () => {
  let service: VentasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VentasService);
  });

  xit('should be created', () => {
    expect(service).toBeTruthy();
  });
});
