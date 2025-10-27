import { Routes } from '@angular/router';
import {ListesArticlesComponent} from './article/pages/listes-articles/listes-articles.component';
import {AjoutArticleComponent} from './article/pages/ajout-article/ajout-article.component';
import {ArticleComponent} from './article/pages/article/article.component';
import {ModificationArticleComponent} from './article/pages/modification-article/modification-article.component';
import {InscriptionComponent} from './article/pages/inscription/inscription.component';
import {PageConnexionComponent} from './article/pages/page-connexion/page-connexion.component';
import {ReinitialisationmpdComponent} from './article/pages/reinitialisationmpd/reinitialisationmpd.component';

export const routes: Routes = [
  {path: "liste-article", component : ListesArticlesComponent},
  {path: "ajouter-article", component : AjoutArticleComponent},
  {path: "article/:id", component : ArticleComponent},
  {path: "modification", component : ModificationArticleComponent},
  {path: "inscription", component : InscriptionComponent},
  {path: "connexion", component : PageConnexionComponent},
  {path: "reinitialisation", component : ReinitialisationmpdComponent}
];
