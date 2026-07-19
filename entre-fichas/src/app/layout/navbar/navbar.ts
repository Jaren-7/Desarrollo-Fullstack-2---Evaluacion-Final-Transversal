import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { Auth } from '../../services/auth/auth';
import { CommonModule } from '@angular/common';

/**
 * NAVBAR.TS:
 *
 * Es donde el usuario puede navegar entre las vista que tiene nuestra pagina web, tambien al iniciar obtiene del service auth si el usuario que ingreso
 * es administrador, lo que permite activar la vista de "usuarios" para ver la lista de usuario registrados y sus datos.
 *
 * Tambien cuenta con un boton para cerrar sesion, lo que le indica al aut service que debe destruir la sesion activa del usuario.
 *
 */

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterOutlet, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  esAdministrador = false;

  constructor(
    private authService: Auth,
    private router: Router,
  ) {}

  ngOnInit() {
    this.esAdministrador = this.authService.esAdministrador();
  }

  cerrarSesion() {
    this.authService.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
