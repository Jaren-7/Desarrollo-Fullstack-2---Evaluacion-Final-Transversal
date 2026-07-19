import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

/**
 * CARRERAS.TS
 *
 * En la categoria carreras el usuario puede ver los juegos disponibles, esta vista no contiene validacion pero si tiene un array de juegos
 * con sus especificaciones que pertenecen a la categoria.
 *
 */

@Component({
  selector: 'app-carreras',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carreras.html',
  styleUrl: './carreras.css',
})
export class Carreras {
  juegos = [
    {
      nombre: 'Backgammon Dactic',
      jugadores: '2 jugadores',
      descripcion:
        'Cada participante avanza 15 fichas por un circuito de 24 triángulos basándose en el lanzamiento de dos dados. El primero en retirar todas sus piezas de su cuadrante de origen resulta ganador, existiendo además la mecánica de capturar fichas enemigas que se encuentren solas.',
      imagen: '/img/backgammon-dactic.jpg',
      precio: '$4.600 CLP',
      precioOferta: '',
      urlCompra: 'https://www.mataquito.cl/backgammon',
    },

    {
      nombre: 'Ludo Magnético',
      jugadores: '2 a 4 jugadores',
      descripcion:
        'Cada competidor cuenta con 4 fichas que deben realizar un recorrido completo al circuito urbano según los números que arroje el dado. Los jugadores buscan resguardarse en casillas seguras y, en caso de coincidir exactamente con una ficha ajena desprotegida, capturarla para mandarla de regreso a su base.',
      imagen: '/img/ludo-magnetico.jpg',
      precio: '$3.990 CLP',
      precioOferta: '',
      urlCompra:
        'https://www.mercadolibre.cl/ludo-magnetico-juego-mesa-clasico-educativo-tablero/p/MLC41559144',
    },

    {
      nombre: 'El juego de la Oca',
      jugadores: '2 a 4 jugadores',
      descripcion:
        'Un tablero clásico en forma de espiral donde se avanza la cantidad exacta marcada por los dados. Caer en casillas de "Oca" permite saltar a la siguiente y volver a tirar, mientras que otras casillas especiales contienen penalizaciones como retroceder casillas, perder turnos (la Posada) o reiniciar el juego (la Calavera).',
      imagen: '/img/go-weiqi.jpg',
      precio: '$3.990 CLP',
      precioOferta: '',
      urlCompra: 'https://greendolphin.cl/products/el-juego-de-la-oca',
    },
  ];
}
