import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'any'
})
export class ConnexionServiceService {

  constructor(private http: HttpClient) { }

  connexion(email : string, password: string) : Observable<any> {
    const infos = {
      email: email,
      password: password,
    }
    return this.http.post<any>(`http://localhost:3000/login`, infos)
  }

  inscrire(user: any){
    return this.http.post<any>(`http://localhost:3000/signup`, user)
  }

  resetPassword(email: any) {
    return this.http.post<any>(`http://localhost:3000/reset-password`, email)
  }
}


