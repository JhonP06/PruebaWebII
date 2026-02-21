import { Component, inject, signal } from '@angular/core';
import { Futurama } from '../../../models/staff';
import { FuturamaServices } from '../../services/futurama-services';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private Staff = inject(FuturamaServices)

  futuramass = signal<Futurama[]>([]);

  ngOnInit(){
    this.Staff.getSusDta().subscribe((data) => {
    this.futuramass.set(data.productos);
  });
  }

}
