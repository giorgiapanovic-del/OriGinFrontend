import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { CreateYourGin } from './components/create-your-gin/create-your-gin';
import { GinCreationComponent } from './components/gin-creation/gin-creation';

export const routes: Routes = [
    { path: 'home', component: Home, children: [{ path: 'create-your-gin', component: Home }]},
    // { path: 'create-your-gin', component: CreateYourGin },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'gin-creation', component: GinCreationComponent },
    { path: '**', redirectTo: 'home' }
];
