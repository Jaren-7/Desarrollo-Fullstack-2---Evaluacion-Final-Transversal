import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormGroup,
  FormsModule,
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { VentasService } from '../../../services/ventas/ventasService';

/**
 *
 * FORM-PEDIDOS.TS
 *
 * form pedidos es el formulario que manipula la logica para ejecutar las funciones de crear y actualizar
 * mediante el formulario, el formulario se reutiliza tanto para el modo crear y actualizar, mientras que
 * si el cliente ingresa el nombre de cliente queda directamente con su nombre y no puede ser modificado, pero
 * el administrador puede generar un pedido a nombrede cualquier otro cliente.
 *
 * Este formulario consume datos de la api mediante el service de ventas, ademas realizar el calculo automatico
 * del precio total del articulo que se esta solictando, mediante las funciones internas: cargarPrecioTotal() y
 * actualizarTotal()
 *
 */

@Component({
  selector: 'app-form-pedido',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './form-pedido.html',
  styleUrl: './form-pedido.css',
})
export class FormPedido {
  pedidoForm!: FormGroup;

  modoEdicion = false;
  idPedido = '';
  precioTotal = 0;
  esAdministrador = false;
  clientes: string[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private ventasService: VentasService,
  ) {}

  ngOnInit(): void {
    this.crearFormulario();
    this.detectarModo();
    this.cargarUsuario();
    this.calcularPrecioTotal();
  }

  crearFormulario(): void {
    this.pedidoForm = this.fb.group({
      titulo: ['', Validators.required],
      categoria: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precio: [0, [Validators.required, Validators.min(1)]],
      cliente: ['', Validators.required],
      fechaContabilizacion: [new Date().toISOString().split('T')[0], Validators.required],
      tipoVenta: ['venta', Validators.required],
    });
  }

  cargarVenta(id: string): void {
    this.ventasService.getVentaById(id).subscribe({
      next: (venta) => {
        this.pedidoForm.patchValue({
          titulo: venta.titulo,
          categoria: venta.categoria,
          cantidad: venta.cantidad,
          precio: venta.precio,
          cliente: venta.cliente,
          fechaContabilizacion: venta.fechaContabilizacion,
          tipoVenta: venta.tipoVenta,
        });
        this.precioTotal = venta.precioTotal;
      },
      error: (error) => {
        console.error('Error al cargar la venta:', error);
        alert('Error al cargar la venta');
        this.router.navigate(['/pedidos']);
      },
    });
  }

  detectarModo(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.modoEdicion = true;
      this.idPedido = id;
      this.cargarVenta(this.idPedido);
    }
  }

  cargarUsuario(): void {
    const sesion = JSON.parse(localStorage.getItem('sesionActiva') || '{}');

    if (!sesion) return;

    this.esAdministrador = sesion.rol === 'administrador';

    if (!this.esAdministrador) {
      this.pedidoForm.patchValue({
        cliente: sesion.nombre,
      });
    } else {
      this.clientes = [];
    }
  }

  calcularPrecioTotal(): void {
    this.pedidoForm.get('cantidad')?.valueChanges.subscribe(() => {
      this.actualizarTotal();
    });

    this.pedidoForm.get('precio')?.valueChanges.subscribe(() => {
      this.actualizarTotal();
    });
  }

  actualizarTotal(): void {
    const cantidad = this.pedidoForm.get('cantidad')?.value || 0;
    const precio = Number(this.pedidoForm.get('precio')?.value) || 0;

    this.precioTotal = cantidad * precio;
  }

  guardarPedido(): void {
    if (this.pedidoForm.invalid) {
      this.pedidoForm.markAllAsTouched();
      return;
    }

    const pedido = {
      ...this.pedidoForm.value,

      precioTotal: this.precioTotal,
    };

    if (this.modoEdicion) {
      const pedido = {
        ...this.pedidoForm.getRawValue(),
        id: this.idPedido,
        precioTotal: this.precioTotal,
      };

      this.ventasService.updateVenta(this.idPedido, pedido).subscribe({
        next: () => {
          alert('Pedido actualizado correctamente');
          this.router.navigate(['/pedidos']);
        },
        error: (error) => {
          console.error('Error al actualizar el pedido:', error);
          alert('Error al actualizar el pedido');
        },
      });
    } else {
      this.ventasService.createVenta(pedido).subscribe({
        next: () => {
          alert('Pedido creado correctamente');
          this.router.navigate(['/pedidos']);
        },
        error: (error) => {
          console.error('Error al crear el pedido:', error);
          alert('Error al crear el pedido');
        },
      });
    }
  }

  volver(): void {
    this.router.navigate(['/pedidos']);
  }
}
