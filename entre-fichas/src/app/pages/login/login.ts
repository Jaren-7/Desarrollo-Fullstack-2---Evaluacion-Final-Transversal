import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { Auth } from '../../services/auth/auth';

/**
 * LOGIN.TS:
 *
 * En login el usuario ingresa su usuario y contraseña la cual sera validada por login.ts.
 *
 * Se utiliza formulario reactivo, al iniciar la validacion se comprueban que los campos nombre usuario y contraseña no se encuentren vacios,
 * a la vez cuando el usuario hace clic en ingresar el usuario que ingreso es buscado en localstorage, si existe se le permite ingresar con redireccion
 * a /inicio, de lo contrario el usuario recibe un alert que le indica que el usuario o contraseña son incorrectos.
 *
 */

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: Auth,
  ) {
    this.loginForm = this.fb.group({
      nombreUsuario: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const nombreUsuario = this.loginForm.get('nombreUsuario')?.value ?? '';

    const password = this.loginForm.get('password')?.value ?? '';

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const usuario = usuarios.find(
      (u: any) => u.usuario === nombreUsuario && u.password === password,
    );

    if (!usuario) {
      alert('Usuario o contraseña incorrectos');
      return;
    }

    localStorage.setItem('sesionActiva', JSON.stringify(usuario));

    this.authService.iniciarSesion(usuario);
    this.router.navigate(['/inicio']);
  }
}
