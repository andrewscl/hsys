import { inject } from "@angular/core";
import { Router, CanActivateFn } from "@angular/router";
import { AuthService } from "../services/auth-service";

export const roleGuard: CanActivateFn = (route) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // Rol que pide la ruta, definido en app.routes.ts
    const requiredRole = route.data['requiredRole'] as string | undefined;

    // Deja pasar solo si la ruta indica un rol y el usuario lo tiene
    if (requiredRole && authService.currentUserRoles().includes(requiredRole)) {
        return true;
    }

    // Tiene sesión, pero no permiso: vuelve al inicio
    console.warn('Acceso denegado: falta el rol', requiredRole);
    return router.createUrlTree(['/admin/dashboard']);
}