import { Routes } from '@angular/router';

import { AdminPanel } from './admin-panel/admin-panel';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Messages } from './messages/messages';
import { Opportunities } from './opportunities/opportunities';
import { Profile } from './profile/profile';
import { Register } from './register/register';
import { SchedulePickup } from './schedule-pickup/schedule-pickup';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'dashboard', component: Dashboard },
  { path: 'admin-panel', component: AdminPanel },
  { path: 'messages', component: Messages },
  { path: 'opportunities', component: Opportunities },
  { path: 'profile', component: Profile },
  { path: 'schedule-pickup', component: SchedulePickup },

];