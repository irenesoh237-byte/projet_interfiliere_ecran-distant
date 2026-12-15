
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard-page/dashboard-page')
        .then(m => m.DashboardPage)
  },
  {
    path: 'alarmes',
    loadComponent: () =>
      import('./features/alarms/pages/alarms-page/alarms-page')
        .then(m => m.AlarmsPage)
  },
  {
    path: 'sessions',
    loadComponent: () =>
      import('./features/sessions/pages/sessions-page/sessions-page')
        .then(m => m.SessionsPage)
  },
  {
    path: 'analyses',
    loadComponent: () =>
      import('./features/analytics/pages/analytics-page/analytics-page')
        .then(m => m.AnalyticsPage)
  },
  {
    path: 'parametres-essai',
    loadComponent: () =>
      import('./features/test-settings/pages/test-settings-page/test-settings-page')
        .then(m => m.TestSettingsPage)
  },
  {
    path: 'commandes',
    loadComponent: () =>
      import('./features/commands/pages/commands-page/commands-page')
        .then(m => m.CommandsPage)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
