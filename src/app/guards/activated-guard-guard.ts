import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/auth-services';

export const activatedGuardGuard: CanActivateFn = (route, state) => {

  const servicioAuth = inject(AuthServices);
  const router = inject(Router);

  //si los datos están correctos, deja ingresar
  if(servicioAuth.secInicio()){
    return true
  }//else
  //se retorna a login
  return router.navigate(['/login']);

};
