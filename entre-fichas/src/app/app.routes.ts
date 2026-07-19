import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Estrategia } from './pages/estrategia/estrategia';
import { Comercio } from './pages/comercio/comercio';
import { Captura } from './pages/captura/captura';
import { Carreras } from './pages/carreras/carreras';
import { Registro } from './pages/registro/registro';
import { ModificarPerfil } from './pages/modificar-perfil/modificar-perfil';
import { Recuperar } from './pages/recuperar/recuperar';
import { Login } from './pages/login/login';
import { Navbar } from './layout/navbar/navbar';
import { DashboardVentas } from './pages/dashboard-ventas/dashboard-ventas';
import { RankingJuegos } from './pages/ranking-juegos/ranking-juegos';
import { Pedidos } from './pages/pedidos/pedidos';
import { FormPedido } from './pages/pedidos/form-pedido/form-pedido';

import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import { Usuarios } from './pages/usuarios/usuarios';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: '',
    component: Navbar,
    children: [
      {
        path: 'inicio',
        component: Inicio,
        canActivate: [authGuard],
      },
      {
        path: 'estrategia',
        component: Estrategia,
        canActivate: [authGuard],
      },
      {
        path: 'comercio',
        component: Comercio,
        canActivate: [authGuard],
      },
      {
        path: 'captura',
        component: Captura,
        canActivate: [authGuard],
      },
      {
        path: 'carreras',
        component: Carreras,
        canActivate: [authGuard],
      },
      {
        path: 'ranking-juegos',
        component: RankingJuegos,
        canActivate: [authGuard],
      },
      {
        path: 'pedidos',
        component: Pedidos,
        canActivate: [authGuard],
      },
      {
        path: 'pedidos/nuevo',
        component: FormPedido,
        canActivate: [authGuard],
      },
      {
        path: 'pedidos/editar/:id',
        component: FormPedido,
        canActivate: [authGuard],
      },
      {
        path: 'usuarios',
        component: Usuarios,
        canActivate: [adminGuard],
      },
      {
        path: 'dashboard-ventas',
        component: DashboardVentas,
        canActivate: [adminGuard],
      },
    ],
  },
  {
    path: 'registro',
    component: Registro,
  },
  {
    path: 'modificar-perfil',
    component: ModificarPerfil,
  },
  {
    path: 'recuperar',
    component: Recuperar,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
