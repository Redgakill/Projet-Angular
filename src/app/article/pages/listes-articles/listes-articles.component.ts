import { Component } from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {Router} from '@angular/router';
import {ListeArticleServiceService} from '../../services/liste-article-service.service';


@Component({
  selector: 'app-listes-articles',
  imports: [HttpClientModule],
  templateUrl: './listes-articles.component.html',
  styleUrl: './listes-articles.component.scss'
})
export class ListesArticlesComponent {
  constructor(private http: HttpClient, private ListeArticleServiceService: ListeArticleServiceService,
              private router: Router) {}
  public article: any[] = [];

  openArticle(id: number)  {
      this.router.navigate(['/article', id])
  }

  openAddArticle() {
    open('ajouter-article')
  }


  onClickCallApi() {
    this.ListeArticleServiceService.getArticles().subscribe({
      next: data => {
        if (data.code == "200") {
          this.article = data.data;
        }
      }
    })
  }
}

