import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * COMERCIO.TS
 *
 * En la categoria comercio el usuario puede ver los juegos disponibles, esta vista no contiene validacion pero si tiene un array de juegos
 * con sus especificaciones que pertenecen a la categoria.
 *
 */

@Component({
  selector: 'app-comercio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './comercio.html',
  styleUrl: './comercio.css',
})
export class Comercio {
  juegos = [
    {
      nombre: 'Catan El Juego',
      jugadores: '3 a 4 jugadores',
      descripcion:
        'Consiste en la colonización de una isla rica en recursos cuyos terrenos generan materias primas de acuerdo al azar de los dados. Los recursos se invierten en levantar rutas de transporte y nuevos pueblos. Es indispensable negociar e intercambiar cartas con los oponentes para alcanzar antes los 10 puntos de victoria.',
      imagen: '/img/catan-el-juego.jpg',
      precio: '$34.990 CLP',
      precioOferta: '',
      urlCompra:
        'https://www.falabella.com/falabella-cl/product/123069772/juego-de-mesa-catan-6-piezas-estrategia-y-construccion/123069773',
    },

    {
      nombre: 'Monopoly Clásico',
      jugadores: '2 a 6 jugadores',
      descripcion:
        'Los participantes mueven sus peones en un circuito cerrado comprando propiedades raíces, cobrando arriendos y edificando casas u hoteles para elevar el costo de su suelo. El fin es acumular la mayor cantidad de capital y arrastrar de forma paulatina a los rivales hacia la bancarrota.',
      imagen: '/img/monopoly-clasico.jpg',
      precio: '$17.990 CLP',
      precioOferta: '$16.990 CLP',
      urlCompra:
        'https://www.lider.cl/ip/juguetes-por-edad/juegos-de-mesa-juego-de-mesa-monopoly-clasico/00063050929925',
    },

    {
      nombre: 'Sushi Go',
      jugadores: '2 a 5 jugadores',
      descripcion:
        'Un dinámico juego de cartas basado en mecánicas de reclutamiento simultáneo (drafting). Los jugadores eligen una carta de su mano y pasan el mazo restante al vecino. El fin de la partida es combinar de la mejor forma las cartas para armar los menús de sushi con el puntaje más alto a lo largo de tres rondas.',
      imagen: '/img/sushi-go.jpg',
      precio: '$12.990 CLP',
      precioOferta: '',
      urlCompra: 'https://kaiojuegos.cl/juegos-de-mesa/737-sushi-go-.html',
    },
  ];
}
