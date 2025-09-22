import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanLoad,
  Route,
  UrlSegment,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router
} from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate, CanLoad {
  constructor(private authService: AuthService, private router: Router) {}

  private checkRole(expectedRoles: string[]): boolean | UrlTree {
    const currentUser = this.authService.currentUserValue;
    if (currentUser && expectedRoles.includes(currentUser.role)) {
      return true;
    }
    console.warn(
      `RoleGuard: User '${currentUser?.username}' (Role: ${currentUser?.role}) not authorized for roles: ${expectedRoles.join(', ')}.`
    );
    return this.router.createUrlTree(['/dashboard']);
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    const expectedRoles = route.data['roles'] as string[] || [];
    return this.checkRole(expectedRoles);
  }

  canLoad(
    route: Route,
    segments: UrlSegment[]
  ): boolean | UrlTree {
    const expectedRoles = route.data?.['roles'] as string[] || [];
    return this.checkRole(expectedRoles);
  }
}
