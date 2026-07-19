import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { FormPedido } from './form-pedido';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VentasService } from '../../../services/ventas/ventasService';
import { ActivatedRoute, Router } from '@angular/router';

console.log(
  'PRUEBA UNITARIA FORM PEDIDO: debe crear el formulario y calcular el precio total correctamente',
);

describe('FormPedido', () => {
  let component: FormPedido;
  let fixture: ComponentFixture<FormPedido>;

  const ventasServiceMok = {
    getVentasById: jasmine.createSpy('getVentasById').and.returnValue(of({})),
    createVenta: jasmine.createSpy('createVenta').and.returnValue(of({})),
    updateVenta: jasmine.createSpy('updateVenta').and.returnValue(of({})),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPedido, ReactiveFormsModule, FormsModule, CommonModule],
      providers: [
        { provide: VentasService, useValue: ventasServiceMok },
        { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => null } } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FormPedido);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deberia crear el formulario con los campos requeridos', () => {
    component.crearFormulario();
    expect(component.pedidoForm).toBeTruthy();

    expect(component.pedidoForm.contains('titulo')).toBeTrue();
    expect(component.pedidoForm.contains('categoria')).toBeTrue();
    expect(component.pedidoForm.contains('precio')).toBeTrue();
    expect(component.pedidoForm.contains('cliente')).toBeTrue();
    expect(component.pedidoForm.contains('fechaContabilizacion')).toBeTrue();
    expect(component.pedidoForm.contains('tipoVenta')).toBeTrue();
  });

  it('deberia calcular correctamente el precio total', () => {
    component.crearFormulario();

    component.pedidoForm.patchValue({
      cantidad: 3,
      precio: 5000,
    });

    component.actualizarTotal();
    expect(component.precioTotal).toBe(15000);
  });
});
