import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * ESTRATEGIA.TS
 *
 * En la categoria estrategia el usuario puede ver los juegos disponibles, esta vista no contiene validacion pero si tiene un array de juegos
 * con sus especificaciones que pertenecen a la categoria.
 *
 */

@Component({
  selector: 'app-estrategia',
  imports: [CommonModule],
  templateUrl: './estrategia.html',
  styleUrl: './estrategia.css',
})
export class Estrategia {
  juegos = [
    {
      nombre: 'Tablero de Ajedrez',
      jugadores: '2 jugadores',
      descripcion:
        'Se disputa sobre un tablero de 64 casillas con 16 piezas por jugador. Cada tipo de pieza tiene un movimiento único (ej. torres en línea recta, alfiles en diagonal). El objetivo final es arrinconar al rey enemigo hasta lograr el Jaque Mate.',
      imagen: '/img/tablero-ajedrez.jpg',
      precio: '$18.990 CLP',
      precioOferta: '$14.970 CLP',
      urlCompra:
        'https://nacionajedrez.cl/products/tablero-de-ajedrez-profesional?variant=47480440979738',
    },

    {
      nombre: 'Damas Clásicas',
      jugadores: '2 jugadores',
      descripcion:
        'Las piezas se desplazan una casilla hacia adelante de forma diagonal por las casillas oscuras. Se capturan las fichas del oponente saltando sobre ellas. Si una pieza logra alcanzar el extremo opuesto del tablero, es coronada como Dama.',
      imagen: '/img/damas-clasicas.jpg',
      precio: '$18.990 CLP',
      precioOferta: '$14.970 CLP',
      urlCompra: 'https://bix.cl/products/juego-de-mesa-5-en-1',
    },

    {
      nombre: 'Go (Weiqi)',
      jugadores: '2 jugadores',
      descripcion:
        'Los competidores se turnan para colocar piedras blancas y negras en las intersecciones de una rejilla de 19x19 líneas. El propósito principal es rodear y controlar una mayor porción de territorio.',
      imagen: '/img/go-weiqi.jpg',
      precio: '$18.990 CLP',
      precioOferta: '$14.970 CLP',
      urlCompra:
        'https://www.lider.cl/ip/juguetes-para-bebes/set-go-game-we-games-traditional-con-almacenamiento-30-cm-chapa-de-madera',
    },
  ];
}
