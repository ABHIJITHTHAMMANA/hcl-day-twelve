import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from '../models/user.model';
import { AuthService } from '../services/auth.service';

/**
 * Role guard factory, used like: canActivate: [roleGuard('ADMIN')]
 *  - not logged in        -> /login
 *  - wrong role           -> /unauthorized
 *  - correct role         -> access allowed
 */
export const roleGuard = (requiredRole: Role): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.isLoggedIn()) {
      return router.createUrlTree(['/login']);
    }
    if (auth.role() !== requiredRole) {
      return router.createUrlTree(['/unauthorized']);
    }
    return true;
  };
};
