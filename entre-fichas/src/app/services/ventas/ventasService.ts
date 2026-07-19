import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VentasModel } from '../../models/ventasModel';
import { API_URL } from '../../config/api';

/**
 *
 * VENTASSERVICE.TS
 *
 * Ventas service realiza las peticiones al json-server mediante los verbos
 *
 * - GET
 * - POST
 * - PUT
 * - DELETE
 *
 */

@Injectable({
  providedIn: 'root',
})
export class VentasService {
  private readonly apiUrl = `${API_URL.baseUrl}/ventas`;

  constructor(private http: HttpClient) {}

  getVentas(): Observable<VentasModel[]> {
    return this.http.get<VentasModel[]>(this.apiUrl);
  }

  getVentaById(id: string): Observable<VentasModel> {
    return this.http.get<VentasModel>(`${this.apiUrl}/${id}`);
  }

  createVenta(venta: VentasModel): Observable<VentasModel> {
    return this.http.post<VentasModel>(this.apiUrl, venta);
  }

  updateVenta(id: string, venta: VentasModel): Observable<VentasModel> {
    return this.http.put<VentasModel>(`${this.apiUrl}/${id}`, venta);
  }

  deleteVenta(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
