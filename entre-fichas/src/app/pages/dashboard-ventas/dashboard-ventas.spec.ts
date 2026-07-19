import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardVentas } from './dashboard-ventas';
import { of } from 'rxjs';
import { VentasService } from '../../services/ventas/ventasService';

console.log(
  'PRUEBA UNITARIA DASHBOARD VENTAS: debe calcular correctamente los indicadores -> totalVentas, totalPreventas, ingresosTotales, juegosVendidos',
);

describe('DashboardVentas', () => {
  let component: DashboardVentas;
  let fixture: ComponentFixture<DashboardVentas>;

  const ventasServiceMock = {
    getVentas: jasmine.createSpy('getVentas').and.returnValue(of([])),
    createVenta: jasmine.createSpy('createVenta').and.returnValue(of({})),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardVentas],
      providers: [
        {
          provide: VentasService,
          useValue: ventasServiceMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardVentas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debería calcular correctamente los indicadores', () => {
    component.ventas.set([
      {
        id: '1',
        titulo: 'Juego 1',
        categoria: 'Acción',
        cantidad: 1,
        precio: 10000,
        precioTotal: 10000,
        cliente: 'Sebastian',
        fechaContabilizacion: '2026-07-13',
        tipoVenta: 'venta',
      },
      {
        id: '2',
        titulo: 'Juego 2',
        categoria: 'RPG',
        cantidad: 2,
        precio: 15000,
        precioTotal: 30000,
        cliente: 'Pedro',
        fechaContabilizacion: '2026-07-13',
        tipoVenta: 'preventa',
      },
    ]);

    expect(component.totalVentas()).toBe(2);
    expect(component.totalPreventas()).toBe(1);
    expect(component.ingresosTotales()).toBe(40000);
    expect(component.juegosVendidos()).toBe(3);
  });
});
