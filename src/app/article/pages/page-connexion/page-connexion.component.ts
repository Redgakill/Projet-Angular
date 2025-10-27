import {Component} from '@angular/core';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {ConnexionServiceService} from '../../services/connexion-service.service';

@Component({
  selector: 'app-page-connexion',
  imports: [HttpClientModule, FormsModule],
  templateUrl: './page-connexion.component.html',
  styleUrl: './page-connexion.component.scss'
})
export class PageConnexionComponent {
  public email: string = ""
  public password: string = ""

  constructor(private http: HttpClient,
              private ConnexionService: ConnexionServiceService,) {
  }

  sendData() {
    this.ConnexionService.connexion(this.email, this.password).subscribe({
      next: data => {
        if (data.code === "200") {
          alert(data.message);
        }
        else {
          alert(data.message);
        }
      }
    })
  }

  passwordForgot(){
    window.open('/reset-password', '_self')
  }
}
