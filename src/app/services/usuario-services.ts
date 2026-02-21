import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Usuario } from '../../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class UsuarioServices {
  private httpU = inject(HttpClient);
  private API_USUARIOS = 'https://appweb-84711-default-rtdb.firebaseio.com';

  getUser():Observable<Usuario[]>{
      return this.httpU.get<{[key:string]:Usuario}>(`${this.API_USUARIOS}/usuarios.json`).pipe(
        map(salida =>{
          if(!salida){
            return[];
          }
          return Object.keys(salida).map(id =>{
            const userID = {...salida[id], id:id};
            return userID;
          })
        })
      )
    }

  //POST
  postUser(usuario:Usuario):Observable<Usuario>{
    return this.httpU.post<Usuario>(`${this.API_USUARIOS}/usuarios.json `, usuario);
  };
  putUser(id:string, usuario:Usuario):Observable<Usuario>{
    return this.httpU.put<Usuario>(`${this.API_USUARIOS}/usuarios/${id}.json`, usuario)
  }
}
