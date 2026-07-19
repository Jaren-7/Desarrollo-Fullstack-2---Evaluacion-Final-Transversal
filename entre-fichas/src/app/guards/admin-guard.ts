import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth/auth';

/**
 * ADMIN-GUARD.TS:
 *
 * El guard consulta al servicio de auth si existe una sesion, si no existe una sesion activa redirige al usuario al login, adicionalmente si el usuario
 * es administrador se obtiene el rol para obtener acceso a vistas exclusivas del rol administrador.
 *
 * Esto permite proteger rutas.
 *
 */

export const adminGuard: CanActivateFn = () => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (authService.esAdministrador()) {
    return true;
  }

  router.navigate(['/inicio']);
  return false;
};
