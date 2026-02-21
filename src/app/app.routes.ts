import { Routes } from '@angular/router';
import { Home } from './shared/home/home';
import { Registro } from './shared/registro/registro';
import { Login } from './shared/login/login';
import { Hola } from './shared/hola/hola';
import { activatedGuardGuard } from './guards/activated-guard-guard';

export const routes: Routes = [
    {
        path:"*", component:Hola
    },
    {
        path:"staff", component:Home, canActivate:[activatedGuardGuard]
    },
    {
        path:"registro", component:Registro
    },
    {
        path:"login", component:Login
    }
];
