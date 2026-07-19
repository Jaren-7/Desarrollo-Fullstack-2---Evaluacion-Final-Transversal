import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormBuilder,
  FormsModule,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { Router } from "@angular/router";

/**
 * MODIFICAR-PERFIL.TS:
 *
 * Al igual que el registro, modificar perfil valida en su formulario reactivo que la informacion del perfil
 * cumpla con un usuario que no exista en localstorage, el correo se encuentre en el formato correcto,
 * la contraseña tenga un largo de entre 6 a 18 caracteres incluyendo una mayuscula y un digito y que el
 * usuario tenga una edad mayor a 13 años segun su fecha de nacimiento.
 *
 * A diferencia del registro se actualiza el usuario de la sesion activa en localstorage.
 */

@Component({
  selector: "app-modificar-perfil",
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: "./modificar-perfil.html",
  styleUrl: "./modificar-perfil.css",
})
export class ModificarPerfil implements OnInit {
  errorNombre = "";
  errorUsuario = "";
  errorEmail = "";
  errorFecha = "";
  errorDireccion = "";
  errorPassword = "";
  errorPassword2 = "";

  perfilForm;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.perfilForm = this.fb.group({
      nombre: ["", Validators.required],
      nombreUsuario: ["", Validators.required],
      email: ["", Validators.required],
      fechaNacimiento: ["", Validators.required],
      direccion: [""],
      password: ["", Validators.required],
      confirmPassword: ["", Validators.required],
      rol: ["cliente"],
    });
  }

  ngOnInit(): void {
    this.cargarDatosUsuario();
  }

  cargarDatosUsuario(): void {
    const sesion = JSON.parse(localStorage.getItem("sesionActiva") || "{}");

    if (!sesion) {
      return;
    }

    this.perfilForm.patchValue({
      nombre: sesion.nombre,
      nombreUsuario: sesion.usuario,
      email: sesion.email,
      fechaNacimiento: sesion.fechaNacimiento,
      direccion: sesion.direccion,
      password: sesion.password,
      confirmPassword: sesion.password,
      rol: sesion.rol,
    });
  }

  modificarPerfil(): void {
    let esValido = true;

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const regexPassword = /^(?=.*[A-Z])(?=.*\d).{6,18}$/;

    this.ocultarErrores();

    const nombre = this.perfilForm.value.nombre?.trim() || "";
    const nombreUsuario = this.perfilForm.value.nombreUsuario?.trim() || "";
    const email = this.perfilForm.value.email?.trim() || "";
    const fechaNacimiento = this.perfilForm.value.fechaNacimiento || "";
    const direccion = this.perfilForm.value.direccion || "";
    const password = this.perfilForm.value.password || "";
    const confirmPassword = this.perfilForm.value.confirmPassword || "";
    const rol = this.perfilForm.value.rol || "cliente";

    if (nombre === "") {
      this.errorNombre = "Debe ingresar nombre completo *";

      esValido = false;
    }

    if (nombreUsuario === "") {
      this.errorUsuario = "Debe ingresar un nombre de usuario *";

      esValido = false;
    }

    if (email === "") {
      this.errorEmail = "Debe ingresar un email *";

      esValido = false;
    } else if (!regexEmail.test(email)) {
      this.errorEmail = "Debe ingresar un email válido *";

      esValido = false;
    }

    if (fechaNacimiento === "") {
      this.errorFecha = "Debe ingresar una fecha de nacimiento *";

      esValido = false;
    } else if (this.calcularEdad(fechaNacimiento) < 13) {
      this.errorFecha = "Debes tener al menos 13 años para registrarte *";

      esValido = false;
    }

    if (password === "") {
      this.errorPassword = "Debe ingresar una contraseña *";

      esValido = false;
    } else if (!regexPassword.test(password)) {
      this.errorPassword =
        "La contraseña debe tener entre 6 y 18 caracteres, al menos una mayúscula y un número *";

      esValido = false;
    }

    if (password !== confirmPassword) {
      this.errorPassword2 = "Las contraseñas no coinciden *";

      esValido = false;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    const sesion = JSON.parse(localStorage.getItem("sesionActiva") || "null");

    const existeUsuario = usuarios.some(
      (u: any) =>
        u.usuario.toLowerCase() === nombreUsuario.toLowerCase() &&
        u.usuario !== sesion.usuario,
    );

    if (existeUsuario) {
      this.errorUsuario = "El nombre de usuario ya existe *";

      esValido = false;
    }

    if (!esValido) {
      return;
    }

    const indiceUsuario = usuarios.findIndex(
      (u: any) => u.usuario === sesion.usuario,
    );

    if (indiceUsuario === -1) {
      alert("No se encontró el usuario");

      return;
    }

    const usuarioActualizado = {
      nombre,
      usuario: nombreUsuario,
      email,
      fechaNacimiento,
      direccion,
      password,
      rol,
    };

    usuarios[indiceUsuario] = usuarioActualizado;

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    localStorage.setItem("sesionActiva", JSON.stringify(usuarioActualizado));

    alert("Perfil actualizado correctamente");

    this.router.navigate(["/inicio"]);
  }

  ocultarErrores(): void {
    this.errorNombre = "";
    this.errorUsuario = "";
    this.errorEmail = "";
    this.errorFecha = "";
    this.errorDireccion = "";
    this.errorPassword = "";
    this.errorPassword2 = "";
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
    this.cargarDatosUsuario();

    this.ocultarErrores();
  }
}
