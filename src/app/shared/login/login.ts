import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthServices } from '../../services/auth-services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  correo: string='';
  contras: string ='';

  private servicioAuthen = inject(AuthServices);
  private ruter = inject(Router);

  iniciarSesion(){
    this.servicioAuthen.login(this.correo, this.contras).subscribe(success=>{
      if(success){
        alert('Bienvenido a la Futurama');
        this.ruter.navigate(['/registro']);
      }else{
        alert('No se encontro ningun usuario')
      }
    })
    
  }
}
