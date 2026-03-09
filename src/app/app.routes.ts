import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Purchases } from './pages/purchases/purchases';
import { Sales } from './pages/sales/sales';
import { Services } from './pages/services/services';
import { Entities } from './pages/entities/entities';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: Dashboard },
    { path: 'compras', component: Purchases },
    { path: 'ventas', component: Sales },
    { path: 'servicios', component: Services },
    { path: 'entidades', component: Entities },
    { path: '**', redirectTo: 'dashboard' }
];
