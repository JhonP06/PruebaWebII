import { Component, inject, signal } from '@angular/core';
import { UsuarioServices } from '../../services/usuario-services';
import { Usuario } from '../../../models/usuario';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

  private serviceUser = inject(UsuarioServices);

  //usrReactiva
  listaUsuar = signal<Usuario[]>([]);

  newUser: Usuario={
    name:'',
    email:'',
    password:'',
  };

  editar = false;

  ngOnInit(){
    this.obtenerUser();
  }
  obtenerUser(){
    this.serviceUser.getUser().subscribe(datosUsuarios=>{
      this.listaUsuar.set(datosUsuarios)
    });
  };
  seleccionEditar(user:Usuario){
    this.editar=true;
    this.newUser = {...user};
  }

  registerUser(){
    if(this.editar && this.newUser.id){
      this.serviceUser.putUser(this.newUser.id, this.newUser).subscribe(()=>{
        this.obtenerUser();
        this.limpiar();
      })
    }else{
    this.serviceUser.postUser(this.newUser).subscribe(()=>{
    this.obtenerUser();
    this.limpiar();
    })
  }}

  limpiar(){
    this.editar = false;
    this.newUser= {
      name:'',
      email:'',
      password:'',
    }
  }
}
