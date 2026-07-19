export interface VentasModel {
  id: string;
  titulo: string;
  categoria: string;
  cantidad: number;
  precio: number;
  precioTotal: number;
  cliente: string;
  fechaContabilizacion: string;
  tipoVenta: string;
}
