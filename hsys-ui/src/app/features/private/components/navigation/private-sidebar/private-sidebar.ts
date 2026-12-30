import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth-service';

interface SubMenuItem {
  label: string;
  route: string;
  requiredRole?: string;
}

interface MenuGroup {
  label: string;
  icon: string;
  isOpen: boolean;
  submenu: SubMenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './private-sidebar.html',
  styleUrls: ['./private-sidebar.scss']
})

export class PrivateSidebar {
  private authService = inject(AuthService);

  // 1. Definición de modulos
  private allMenuGroups = signal<MenuGroup[]>([ 
    {
      label: 'Usuarios y Accesos',
      icon: '👥',
      isOpen: true,
      submenu: [
        { label: 'Gestión de Usuarios', route: '/admin/user', requiredRole: 'ROLE_ADMIN' },
        { label: 'Asignación de empresas', route: '/admin/user-access', requiredRole: 'ROLE_ADMIN' },
        { label: 'Roles y Permisos', route: '/admin/roles', requiredRole: 'ROLE_ADMIN' }
      ]
    },
    {
      label: 'Administración Global',
      icon: '🏢',
      isOpen: false,
      submenu: [
        { label: 'Clientes', route: '/admin/clientes', requiredRole: 'ROLE_ADMIN' },
        { label: 'Empresas', route: '', requiredRole: 'ROLE_ADMIN' }
      ]
    }
  ]);

  // 2. Signal computada que filtra el menú en microsegundos
  public filteredMenuGroups = computed(() => {
    const userRoles = this.authService.currentUserRoles();

    return this.allMenuGroups()
      .map(group => ({
        ...group,
        submenu: group.submenu.filter(item => 
          !item.requiredRole || userRoles.includes(item.requiredRole)
        )
      }))
      // Si un grupo queda vacio para este usuario, lo removemos del mapa
      .filter(group => group.submenu.length > 0);
  });

  // 3. Efecto acordeon inteligente
  public toggleGroup(targetGroup: MenuGroup): void {
    this.allMenuGroups.update(groups =>
      groups.map(g => ({
        ...g,
        // Si es el grupo clickeado, invierte su estado; si es otro, lo cierra.
        isOpen: g.label === targetGroup.label ? !g.isOpen : false
      }))
    );
  }

  // metodo rapido en caso de que se agregue un boton de logout en el footer del sidebar.
  public onLogout(): void {
    this.authService.logout();
  }

}

