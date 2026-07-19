import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { VentasService } from '../../services/ventas/ventasService';
import { CommonModule } from '@angular/common';
import { VentasModel } from '../../models/ventasModel';

/**
 * DASHBOARD-VENTAS.TS:
 *
 * En el dashboard se obtienen los datos de la api consumiendo el servicio de Ventas
 * obteniendo los datos que existen en el json.
 *
 */

@Component({
  selector: 'app-dashboard-ventas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-ventas.html',
  styleUrl: './dashboard-ventas.css',
})
export class DashboardVentas implements OnInit {
  private _ventasService = inject(VentasService);

  ventas = signal<VentasModel[]>([]);
  cargando = signal<boolean>(true);

  totalVentas = computed(() => this.ventas().length);

  totalPreventas = computed(
    () => this.ventas().filter((venta) => venta.tipoVenta === 'preventa').length,
  );

  ingresosTotales = computed(() =>
    this.ventas().reduce((total, venta) => total + venta.precioTotal, 0),
  );

  juegosVendidos = computed(() =>
    this.ventas().reduce((total, venta) => total + venta.cantidad, 0),
  );

  constructor() {}

  ngOnInit() {
    this.obtenerVentas();
  }

  obtenerVentas(): void {
    this._ventasService.getVentas().subscribe({
      next: (ventas) => {
        // console.log('Datos recibidos de la API:', ventas);
        this.ventas.set(ventas);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al obtener las ventas:', err);
        this.cargando.set(false);
      },
    });
  }

  createVentaPrueba(): void {
    const nuevaVenta: VentasModel = {
      id: '',
      titulo: 'Juego de prueba',
      categoria: 'Acción',
      cantidad: 1,
      precio: 100,
      precioTotal: 100,
      cliente: 'Cliente de prueba',
      fechaContabilizacion: new Date().toISOString().split('T')[0], // Formato YYYY-MM-DD
      tipoVenta: 'venta',
    };

    this._ventasService.createVenta(nuevaVenta).subscribe({
      next: (ventaCreada) => {
        console.log('Venta creada:', ventaCreada);
        this.ventas.update((ventas) => [...ventas, ventaCreada]);
      },
      error: (err) => {
        console.error('Error al crear la venta:', err);
      },
    });
  }
}
