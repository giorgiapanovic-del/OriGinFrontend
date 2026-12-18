import { AfterViewInit, Component, HostListener, inject, OnDestroy } from '@angular/core';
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
export class Home implements AfterViewInit, OnDestroy  {

  private readonly routing: Router = inject(Router);
<<<<<<< HEAD
  private sectionObserver?: IntersectionObserver;
=======
  public readonly auth:AuthService = inject(AuthService);
  private readonly util:UtilitiesServices = inject(UtilitiesServices);
>>>>>>> armijo

  menuOpen = false;
  isScrolled = false;

  ngAfterViewInit() {
    const section = document.getElementById('create-your-gin');

    if (!section) return;

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          if (this.routing.url !== '/home/create-your-gin') {
            this.routing.navigate(['/home/create-your-gin'], {
              replaceUrl: true
            });
          }
        } else if (window.scrollY < section.offsetTop) {
          if (this.routing.url !== '/home') {
            this.routing.navigate(['/home'], {
              replaceUrl: true
            });
          }
        }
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

  // Raggiunge la sezione Crea il tuo Gin
  scrollToSection(sectionId: string) {
    this.closeMenu();

    const navigateAndScroll = () => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    };

    if (this.routing.url !== '/home/create-your-gin') {
      this.routing.navigate(['/home/create-your-gin']).then(() => {
        setTimeout(navigateAndScroll, 100);
      });
    } else {
      navigateAndScroll();
    }
  }

   // Torna all'inizio della Home
  goToHome() {
    this.closeMenu();

    this.routing.navigate(['/home']).then(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  navigate(path: string) {
    this.routing.navigate([path]);
    this.closeMenu();
  }

<<<<<<< HEAD
  ngOnDestroy() {
    this.sectionObserver?.disconnect();
  }
=======
  

>>>>>>> armijo
}