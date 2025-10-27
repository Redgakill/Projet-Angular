import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {ListeArticleServiceService} from '../../services/liste-article-service.service';

@Component({
  selector: 'app-modification-article',
  imports: [FormsModule,
    HttpClientModule],
  templateUrl: './modification-article.component.html',
  styleUrl: './modification-article.component.scss'
})
export class ModificationArticleComponent {

    public id: string = "";
    public title: string = "";
    public desc: string = "";
    public author : string = "";
    public imgPath: string = "";

    public article: any = [];
    public selectArticle: any = {}

  constructor(private  ListeArticleServiceService: ListeArticleServiceService,
              private http: HttpClient,) {}

    ngOnInit() {
      this.ListeArticleServiceService.getArticles().subscribe({
        next: data => {
          if (data.code == "200") {
            this.article = data.data;
          }
        }
      });
    };

    modifyArticle(articles: any) {
      this.selectArticle = articles;
    };

    sendModifyArticle(){
      const articleData = {
        id: this.selectArticle.id,
        title: this.selectArticle.title,
        desc: this.selectArticle.desc,
        author: this.selectArticle.author,
        imgPath: this.selectArticle.imgPath,
      }

      if(this.title !== '') {
        articleData.title = this.title;
      };
      if(this.desc !== '') {
        articleData.desc = this.desc;
      };
      if(this.imgPath !== '') {
        articleData.imgPath = this.imgPath;
      };
      if(this.imgPath !== '') {
        articleData.imgPath = this.imgPath;
      };

      this.ListeArticleServiceService.addArticle(articleData).subscribe({
        next: () => {
          alert("Successfully added the article");
        }
      });
    }
  }

