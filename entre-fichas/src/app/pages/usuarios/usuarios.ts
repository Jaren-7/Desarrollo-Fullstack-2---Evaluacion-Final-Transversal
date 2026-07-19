import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {
  usuarios: any[] = [];

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  }
}
