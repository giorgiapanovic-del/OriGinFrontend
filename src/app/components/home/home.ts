import { AfterViewInit, Component, HostListener, inject, OnDestroy } from '@angular/core';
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
export class Home implements AfterViewInit, OnDestroy  {

  private readonly routing: Router = inject(Router);
  private sectionObserver?: IntersectionObserver;

  menuOpen = false;
  isScrolled = false;

  ngAfterViewInit() {
  const section = document.getElementById('create-your-gin');

  if (!section) return;

  this.sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.routing.navigate(['/home/create-your-gin'], {
            replaceUrl: true
          });
        } else if (window.scrollY < section.offsetTop) {
          this.routing.navigate(['/home'], {
            replaceUrl: true
          });
        }
      });
    },
    {
      threshold: 0.3
    }
  );

  this.sectionObserver.observe(section);
}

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

 scrollToSection(sectionId: string) {
    this.closeMenu();

    this.routing.navigate(['/home/create-your-gin']).then(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  navigate(path: string) {
    this.routing.navigate([path]);
    this.closeMenu();
  }

  ngOnDestroy() {
    this.sectionObserver?.disconnect();
  }
}