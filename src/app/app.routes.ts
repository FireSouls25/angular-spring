import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { PedidosComponent } from './components/pedidos/pedidos';
import { ProductosComponent } from './components/productos/productos';
import { InventarioComponent } from './components/inventario/inventario';
import { AuthComponent } from './components/auth/auth';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: AuthComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'clientes', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'pedidos', component: PedidosComponent, canActivate: [authGuard] },
  { path: 'productos', component: ProductosComponent, canActivate: [authGuard] },
  { path: 'inventario', component: InventarioComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'dashboard' },
];
