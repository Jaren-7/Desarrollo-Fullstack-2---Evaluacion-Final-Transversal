import { Injectable } from '@angular/core';

/**
 * Service AUTH.JS:
 *
 * Administra el estado de la autenticacion del usuario, iniciar sesion y guardar sesion en localstorage, cerrar sesion, saber si la sesion esta activa, rol del usuario.
 *
 */

@Injectable({
  providedIn: 'root',
})
export class Auth {
  obtenerSesion() {
    if (typeof window === 'undefined') {
      return null;
    }
    return JSON.parse(localStorage.getItem('sesionActiva') || 'null');
  }

  iniciarSesion(usuario: any) {
    localStorage.setItem('sesionActiva', JSON.stringify(usuario));
  }

  cerrarSesion() {
    localStorage.removeItem('sesionActiva');
  }

  estaLogueado(): boolean {
    return this.obtenerSesion() !== null;
  }

  esAdministrador(): boolean {
    const usuario = this.obtenerSesion();
    return usuario?.rol === 'administrador';
  }
}
