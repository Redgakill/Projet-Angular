import { Component } from '@angular/core';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {ListeArticleServiceService} from '../../services/liste-article-service.service';

@Component({
  selector: 'app-ajout-article',
  imports: [
    FormsModule,
    HttpClientModule,
  ],
  templateUrl: './ajout-article.component.html',
  styleUrl: './ajout-article.component.scss'
})
export class AjoutArticleComponent {
  constructor(private http: HttpClient,
              private listeArtcleService: ListeArticleServiceService) {}
  public titre = "";
  public description = "";
  public auteur = "";
  public image = "";

  sendAjoutArticle() {
    const data = {
      "title": this.titre,
      "desc": this.description,
      "author": this.auteur,
      "imgPath" : this.image,
    }

    this.listeArtcleService.addArticle(data).subscribe({
      next: data => {
        if (data.code == "200") {
          alert("Article ajouter a la liste des article")
        }
      }
    })


  }
}
