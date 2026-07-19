import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

/**
 * RECUPERAR.TS:
 *
 * Recuperar es el formulario que el usuario utiliza para cambiar la contraseña, en el formulario reactivo se valida
 * que la contraseña sea de 6 a 18 caracteres, que al menos contenga una mayuscula y un digito, tambien se valida que
 * el usuario al que se le cambiara la contraseña exista en localstorage y tanto la contraseña como el confirmar
 * contraseña sean la misma.
 *
 * Finalmente se actualiza la contraseña del usuario redirigiendo al login.
 *
 */

@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './recuperar.html',
  styleUrl: './recuperar.css',
})
export class Recuperar {
  errorUsuario = '';
  errorPassword = '';
  errorPassword2 = '';

  recuperarForm;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.recuperarForm = this.fb.group({
      nombreUsuario: ['', Validators.required],
      password: ['', Validators.required],
      password2: ['', Validators.required],
    });
  }

  recuperar(): void {
    let esValido = true;

    this.ocultarErrores();

    const regexPassword = /^(?=.*[A-Z])(?=.*\d).{6,18}$/;

    const nombreUsuario = this.recuperarForm.value.nombreUsuario?.trim() || '';
    const password = this.recuperarForm.value.password || '';
    const password2 = this.recuperarForm.value.password2 || '';

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const indiceUsuario = usuarios.findIndex(
      (u: any) => u.usuario.toLowerCase() === nombreUsuario.toLowerCase(),
    );

    if (indiceUsuario === -1) {
      this.errorUsuario = 'Usuario no encontrado *';
      esValido = false;
    }

    if (password.trim() == '') {
      this.errorPassword = 'Debe ingresar una contraseña *';
      esValido = false;
    } else if (!regexPassword.test(password)) {
      this.errorPassword =
        'La contraseña debe tener entre 6 y 18 caracteres, una mayúscula y un número *';
      esValido = false;
    }

    if (password !== password2) {
      this.errorPassword2 = 'Las contraseñas no coinciden *';
      esValido = false;
    }

    if (!esValido) {
      return;
    }

    usuarios[indiceUsuario].password = password;

    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    const sesion = JSON.parse(localStorage.getItem('sesionActiva') || 'null');

    if (sesion && sesion.usuario === usuarios[indiceUsuario].usuario) {
      sesion.password = password;

      localStorage.setItem('sesionActiva', JSON.stringify(sesion));
    }

    alert('Contraseña actualizada correctamente');

    this.router.navigate(['/login']);
  }

  ocultarErrores(): void {
    this.errorUsuario = '';
    this.errorPassword = '';
    this.errorPassword2 = '';
  }

  limpiarFormulario(): void {
    this.recuperarForm.reset();

    this.ocultarErrores();
  }
}
