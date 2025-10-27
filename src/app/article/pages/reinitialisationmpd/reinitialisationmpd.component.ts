import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {Router} from '@angular/router';
import {ConnexionServiceService} from '../../services/connexion-service.service';

@Component({
  selector: 'app-reinitialisationmpd',
  imports: [FormsModule, HttpClientModule],
  templateUrl: './reinitialisationmpd.component.html',
  styleUrl: './reinitialisationmpd.component.scss'
})
export class ReinitialisationmpdComponent {
  constructor(private http: HttpClient, private ConnexionService: ConnexionServiceService) { }

  public email : string  =" "

  resetPassword(){
    this.ConnexionService.resetPassword(this.email).subscribe({
      next: data => {
        if (data.code === "200") {
          alert(`${data.message}. Votre nouveau mot de passe : ${data.data}`);
        } else {
          alert(data.message);
        }
      }
    })
  }
}
