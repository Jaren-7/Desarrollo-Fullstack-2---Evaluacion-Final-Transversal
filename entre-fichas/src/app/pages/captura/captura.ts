import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * CAPTURA.TS
 *
 * En la categoria captura el usuario puede ver los juegos disponibles, esta vista no contiene validacion pero si tiene un array de juegos
 * con sus especificaciones que pertenecen a la categoria.
 *
 */

@Component({
  selector: 'app-captura',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './captura.html',
  styleUrl: './captura.css',
})
export class Captura {
  juegos = [
    {
      nombre: 'Reversi (Othello)',
      jugadores: '2 jugadores',
      descripcion:
        'Se juega con fichas de dos caras (blanca y negra). Los jugadores colocan una pieza por turno atrapando una o más fichas enemigas entre la pieza que acaban de poner y otra de su propio color ya presente en el tablero. Las piezas atrapadas se dan vuelta, cambiando de bando. Gana quien tenga más fichas de su color al llenarse el tablero.',
      imagen: '/img/reversi.jpg',
      precio: '$13.900 CLP',
      precioOferta: '',
      urlCompra: 'https://www.mercadolibre.cl/reverschip-magnetico-cayro/p/MLC21293081',
    },

    {
      nombre: 'Nueve Hombres de Morris',
      jugadores: '2 jugadores',
      descripcion:
        'Cada jugador tiene 9 fichas que coloca por turnos en una cuadrícula de líneas interconectadas. Al alinear tres piezas en una fila recta (hacer un "molino"), el jugador puede retirar permanentemente una pieza del oponente. El juego termina cuando un participante se queda con solo dos fichas o no puede realizar movimientos legales.',
      imagen: '/img/nueve-hombres-morris.jpg',
      precio: '$27.536 CLP',
      precioOferta: '$24.990 CLP',
      urlCompra:
        'https://www.lider.cl/ip/juegos-de-mesa/juego-de-mesa-de-ajedrez-rompecabezas-entretenimiento-juego-de-morris-de-nueve-hombres-para-acampar/00078727653744',
    },

    {
      nombre: 'Damas Chinas',
      jugadores: '2 a 6 jugadores',
      descripcion:
        'En un tablero con forma de estrella de seis puntas, cada jugador busca trasladar todas sus canicas o clavijas desde su punta de inicio hasta la punta exactamente opuesta. Las piezas avanzan moviéndose a un espacio vacío contiguo o dando saltos en cadena sobre otras piezas, ya sean propias o de los rivales.',
      imagen: '/img/damas-chinas.jpg',
      precio: '$5.990 CLP',
      precioOferta: '',
      urlCompra:
        'https://lineasport.cl/juego-de-damas-chinas-de-madera-tablero-con-fichas-de-colores/',
    },
  ];
}
