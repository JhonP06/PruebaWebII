import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiRes } from '../../models/staff';

@Injectable({
  providedIn: 'root',
})
export class FuturamaServices {
  private http = inject(HttpClient);

  private API_FUTUR = "https://futuramaapi.com/";

  getSusDta():Observable<ApiRes>{
  return this.http.get<ApiRes>(this.API_FUTUR)
  }
}
