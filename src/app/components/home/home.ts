import { Component, HostListener, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

import { CreateYourGin } from '../create-your-gin/create-your-gin';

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

  login() {
    console.log('login');
  }

  logout() {
    console.log('logout');
  }

  navigate(path: string) {
    this.routing.navigate([path]);
    this.closeMenu();
  }
}