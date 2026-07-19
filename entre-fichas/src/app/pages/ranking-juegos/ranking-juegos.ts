import { Component, signal, inject, OnInit } from '@angular/core';
import { RankingModel } from '../../models/rankingModel';
import { RankingService } from '../../services/ranking/rankingService';
import { CommonModule } from '@angular/common';

/**
 * RANKING-JUEGOS.TS:
 *
 * En ranking juegso se obtienen los datos de la api consumiendo el servicio de ranking
 * obteniendo los datos que existen en el json.
 *
 */

@Component({
  selector: 'app-ranking-juegos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ranking-juegos.html',
  styleUrl: './ranking-juegos.css',
})
export class RankingJuegos implements OnInit {
  private _rankingService = inject(RankingService);

  ranking = signal<RankingModel[]>([]);
  cargando = signal<boolean>(true);

  constructor() {}

  ngOnInit() {
    this.obtenerRanking();
  }

  obtenerRanking(): void {
    this._rankingService.getRanking().subscribe({
      next: (ranking) => {
        console.log('Datos recibidos de la API:', ranking);
        this.ranking.set(ranking);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al obtener el ranking:', err);
        this.cargando.set(false);
      },
    });
  }
}
