import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth/auth';

/**
 * AUTH-GUARD.TS:
 *
 * El guard consulta al servicio de auth si existe una sesion, si no existe una sesion activa redirige al usuario al login.
 *
 * Esto permite proteger rutas.
 *
 */

export const authGuard: CanActivateFn = () => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (authService.estaLogueado()) {
    return true;
  }

  router.navigate(['/login']);

  return false;
};
