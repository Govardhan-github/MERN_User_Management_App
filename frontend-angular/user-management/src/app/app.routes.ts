import { Routes } from '@angular/router';
import { Home } from '../pages/home/home';
import { Login } from '../pages/login/login';
import { Register } from '../pages/register/register';
import { Users } from '../pages/users/users';
import { Dashboard } from '../pages/dashboard/dashboard';
import { Layout } from '../components/layout/layout';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login/:type', component: Login },
  { path: 'register', component: Register },
  {
    path: '',
    component: Layout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'users', component: Users },
    ],
  },
];