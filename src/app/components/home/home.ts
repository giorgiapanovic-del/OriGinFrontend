import { Component, HostListener, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { UtilitiesServices } from '../../services/utilities-services';

import { CreateYourGin } from '../create-your-gin/create-your-gin';
import { Login } from '../../dialogs/login/login';
import { AuthService } from '../../auth/auth-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    CreateYourGin,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  private readonly routing: Router = inject(Router);
  public readonly auth:AuthService = inject(AuthService);
  private readonly util:UtilitiesServices = inject(UtilitiesServices);

  menuOpen = false;
  isScrolled = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 2;
  }

  login(){
    this.util.openDialog(Login,{},{
        width: '460px',
    maxWidth: 'calc(100vw - 24px)',
    maxHeight: 'calc(100dvh - 24px)',
    panelClass: 'origin-auth-dialog',
    autoFocus: false
    })
  }
  

  logout() {
    console.log('logout');
  }

  navigate(path: string) {
    this.routing.navigate([path]);
    this.closeMenu();
  }

  

}