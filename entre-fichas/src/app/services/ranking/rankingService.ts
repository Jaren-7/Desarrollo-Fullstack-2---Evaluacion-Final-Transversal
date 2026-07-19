import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RankingModel } from '../../models/rankingModel';
import { API_URL } from '../../config/api';

/**
 *
 * RANKINGSERVICE.TS
 *
 * Ranking service realiza las peticiones al json-server mediante los verbos
 *
 * - GET
 *
 */

@Injectable({
  providedIn: 'root',
})
export class RankingService {
  private readonly apiUrl = `${API_URL.baseUrl}/ranking`;

  constructor(private http: HttpClient) {}

  getRanking(): Observable<RankingModel[]> {
    return this.http.get<RankingModel[]>(this.apiUrl);
  }
}
