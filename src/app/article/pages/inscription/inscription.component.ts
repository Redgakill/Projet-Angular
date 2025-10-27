import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {ConnexionServiceService} from '../../services/connexion-service.service';

@Component({
  selector: 'app-inscription',
  imports: [FormsModule, HttpClientModule],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.scss'
})
export class InscriptionComponent {
  public email: string = ""
  public password: string = ""
  public passwordConfirm: string = ""
  public pseudo: string = ""
  public cityCode: string = ""
  public city: string = ""
  public phone: string = ""

  public newUser = {}

  constructor(private ConnexionService: ConnexionServiceService, private http: HttpClient) {}


  sendData(){
    this.newUser = {
      email: this.email,
      password: this.password,
      passwordConfirm: this.passwordConfirm,
      pseudo: this.pseudo,
      cityCode: this.cityCode,
      city: this.city,
      phone: this.phone,
    }

    if (this.password === this.passwordConfirm) {
      this.ConnexionService.inscrire(this.newUser).subscribe({
        next: data => {
          if (data.code === "200") {
            alert(data.message);
          } else {
            alert(data.message);
          }
        }
      })
    }
    else{
      alert("Les mots de passes ne sont pas identique")
    }
  }
}

