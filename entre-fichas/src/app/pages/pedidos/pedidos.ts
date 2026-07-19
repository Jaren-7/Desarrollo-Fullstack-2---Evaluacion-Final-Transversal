import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VentasService } from '../../services/ventas/ventasService';
import { VentasModel } from '../../models/ventasModel';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

/**
 *
 * PEDIDOS.TS
 *
 * pedidos es la vista donde el cliente y el administrador ven los pedidos realizados y pueden
 * administrarlos mediante los botones editar y eliminar, la diferencia entre el administrador
 * y el clientes es que el cliente solo puede manipular sus pedidos y el administrador puede
 * editar y eliminar todas las ventas de cualquier cliente.
 *
 *
 */

@Component({
  selector: 'app-pedidos',
  imports: [CommonModule, RouterLink],
  templateUrl: './pedidos.html',
  styleUrl: './pedidos.css',
})
export class Pedidos implements OnInit {
  private _ventasService = inject(VentasService);
  pedidos = signal<VentasModel[]>([]);
  cargando = signal<boolean>(true);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.cargarPedidos();
  }

  cargarPedidos(): void {
    this._ventasService.getVentas().subscribe({
      next: (ventas) => {
        const sesion = JSON.parse(localStorage.getItem('sesionActiva') || '{}');

        if (sesion.rol === 'administrador') {
          this.pedidos.set(ventas);
        } else {
          const pedidosUsuario = ventas.filter((venta) => venta.cliente === sesion.nombre);
          this.pedidos.set(pedidosUsuario);
        }

        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al cargar los pedidos:', error);
        this.cargando.set(false);
      },
    });
  }

  editarVenta(id: string): void {
    this.router.navigate(['/pedidos/editar', id]);
  }

  eliminarVenta(id: string): void {
    const confirmar = confirm('¿Está seguro de eliminar este pedido?');

    if (!confirmar) {
      return;
    }

    this._ventasService.deleteVenta(id).subscribe({
      next: () => {
        alert('Pedido eliminado correctamente.');
        this.cargarPedidos();
      },
      error: (error) => {
        console.error(error);
        alert('Ocurrio un error al eliminar el pedido');
      },
    });
  }
}
