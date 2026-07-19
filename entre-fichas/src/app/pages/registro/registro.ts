import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

/**
 * REGISTRO.TS:
 *
 * El formulario reactivo de registro permite a un nuevo usuario registrar sus datos para poder iniciar sesion posteriormente,
 * para esto el nuevo usuario debe ingresar de forma obligatoria a excepcion de su dirrecion todos los datos solicitados en el
 * formulario.
 *
 * Se valida lo siguiente:
 *
 * - Cada campo obligatorio no puede estar vacio.
 * - El nombre de usuario no debe existir en localstorage.
 * - El correo debe estar en el formato correcto de un correo.
 * - Al ingresar la fecha de nacimiento se valida que el usuario es mayor a 13 años mediante una funcion calcularEdad(fechaNacimiento).
 * - La contraseña debe contener entre 6 y 18 caracteres, debe tener una letra mayuscula y un digito como minimo.
 *
 * El registro contiene mensajes de error que indican al usuario si el campo no cumple con lo requerido, de lo contrario los mensajes
 * se ocultaran.
 */

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro implements OnInit {
  registroForm!: FormGroup;

  errorNombre = '';
  errorUsuario = '';
  errorEmail = '';
  errorFecha = '';
  errorDireccion = '';
  errorPassword = '';
  errorPassword2 = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.registroForm = this.fb.group({
      nombre: ['', Validators.required],
      nombreUsuario: ['', Validators.required],
      email: ['', Validators.required],
      fechaNacimiento: ['', Validators.required],
      direccion: [''],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      rol: ['cliente'],
    });
  }

  registro(): void {
    let esValido = true;

    const form = this.registroForm.value;

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const regexPassword = /^(?=.*[A-Z])(?=.*\d).{6,18}$/;

    this.ocultarErrores();

    if (!form.nombre?.trim()) {
      this.errorNombre = 'Debe ingresar nombre completo *';
      esValido = false;
    }

    if (!form.nombreUsuario?.trim()) {
      this.errorUsuario = 'Debe ingresar un nombre de usuario *';
      esValido = false;
    }

    if (!form.email?.trim()) {
      this.errorEmail = 'Debe ingresar un email *';
      esValido = false;
    } else if (!regexEmail.test(form.email)) {
      this.errorEmail = 'Debe ingresar un email válido *';
      esValido = false;
    }

    if (!form.fechaNacimiento) {
      this.errorFecha = 'Debe ingresar una fecha de nacimiento *';
      esValido = false;
    } else if (this.calcularEdad(form.fechaNacimiento) < 13) {
      this.errorFecha = 'Debes tener al menos 13 años para registrarte *';
      esValido = false;
    }

    if (!form.password) {
      this.errorPassword = 'Debe ingresar una contraseña *';
      esValido = false;
    } else if (!regexPassword.test(form.password)) {
      this.errorPassword =
        'La contraseña debe tener entre 6 y 18 caracteres, al menos una mayúscula y un número *';
      esValido = false;
    }

    if (form.password !== form.confirmPassword) {
      this.errorPassword2 = 'Las contraseñas no coinciden *';
      esValido = false;
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const existeUsuario = usuarios.some(
      (u: any) => u.usuario.toLowerCase() === form.nombreUsuario.toLowerCase(),
    );

    if (existeUsuario) {
      this.errorUsuario = 'El nombre de usuario ya existe *';
      esValido = false;
    }

    if (!esValido) {
      return;
    }

    const nuevoUsuario = {
      nombre: form.nombre,
      usuario: form.nombreUsuario,
      email: form.email,
      fechaNacimiento: form.fechaNacimiento,
      direccion: form.direccion,
      password: form.password,
      rol: form.rol,
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    alert('Usuario registrado correctamente');

    this.router.navigate(['/login']);
  }

  ocultarErrores(): void {
    this.errorNombre = '';
    this.errorUsuario = '';
    this.errorEmail = '';
    this.errorFecha = '';
    this.errorDireccion = '';
    this.errorPassword = '';
    this.errorPassword2 = '';
  }

  calcularEdad(fechaNacimiento: string): number {
    const hoy = new Date();

    const nacimiento = new Date(fechaNacimiento);

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad;
  }

  limpiarFormulario(): void {
    this.registroForm.reset({
      rol: 'cliente',
    });

    this.ocultarErrores();
  }
}
