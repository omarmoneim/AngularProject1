import { Portfolio } from './../components/portfolio/portfolio';
import { About } from '../components/about/about';
import { Contact } from '../components/contact/contact';
import { Home } from './../components/home/home';
import { Routes } from '@angular/router';
import { Footer } from '../components/footer/footer';
import { Navbar } from '../components/navbar/navbar';
import { Notfound } from '../components/notfound/notfound';

export const routes: Routes = [
  {path:'',redirectTo:'home',pathMatch:'full'},
  {path:'home',component:Home,title:'home'},
  {path:'about',component:About , title:'about'},
  {path:'contact',component:Contact , title:'contact'},
  {path:'portfolio',component:Portfolio ,title:'portfolio'},
  {path:'navbar', component:Navbar},
  {path:'footer',component:Footer},
  {path:'**',component:Notfound,title:'NotFound'}
];
