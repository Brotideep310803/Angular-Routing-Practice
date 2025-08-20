import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { PoemComponent } from './component/poem/poem.component';
import { StoryComponent } from './component/story/story.component';
import { TodaysNewsComponent } from './component/todays-news/todays-news.component';
import { AboutMeComponent } from './component/about-me/about-me.component';

export const routes: Routes = [

  {
    path:'Home',
    component: HomeComponent
  },
  {
    path:'Poem',
    component: PoemComponent
  },
  {
    path:'Story',
    component: StoryComponent
  },
  {
    path:'Todays-news',
    component: TodaysNewsComponent
  },
  {
    path:'About-me',
    component: AboutMeComponent
  }
];
