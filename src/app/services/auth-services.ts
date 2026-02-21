import { inject, Injectable, signal } from '@angular/core';
import { UsuarioServices } from './usuario-services';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {

  private serviUsuario = inject(UsuarioServices);


  secInicio = signal<boolean>(localStorage.getItem('sesion')==='true');

  login(email: string, password: string): Observable<boolean>{
    return this.serviUsuario.getUser().pipe(
      map(usuarios =>{
        const userIgual = usuarios.find(u => u.email === email && u.password === password);
        if(userIgual){
          localStorage.setItem('sesion', 'true');
          localStorage.setItem('user', JSON.stringify(userIgual));

          this.secInicio.set(true)
          return true;
        }
        return false;
      })
    )
  }
}
