import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Portfolio } from './components/portfolio/portfolio';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  {path:"Home", component:Home},
  {path:"About", component:About},
  {path:"Contact", component:Contact},
  {path:"Portfolio", component:Portfolio},
  {path:"**", component:NotFound}
];
