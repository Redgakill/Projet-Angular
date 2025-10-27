import { Component } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ListeArticleServiceService} from '../../services/liste-article-service.service';

@Component({
  selector: 'app-article',
  imports: [HttpClientModule],
  templateUrl: './article.component.html',
  styleUrl: './article.component.scss'
})
export class ArticleComponent {
  constructor(private http: HttpClient, private ListeArticleServiceService: ListeArticleServiceService,
              private ActivatedRoute: ActivatedRoute,) {
  }
  public article: any = [];

  ngOnInit() {
    const articleId = this.ActivatedRoute.snapshot.paramMap.get('id');
    this.ListeArticleServiceService.getArticles().subscribe({
      next: data => {
        if (data.code =="200" && data.data && articleId) {
          this.article = data.data.find((art : any) => art.id.toString() === articleId);
        }
      }
    })
  }

  deleteThisArticle(id : any) {
      this.ListeArticleServiceService.deleteArticle(id).subscribe({});
  }
}


