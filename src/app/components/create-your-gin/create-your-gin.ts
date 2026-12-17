
import { Component, OnInit } from '@angular/core';
import { HomeService } from '../../services/home-service';
import { Home } from '../../models/Home';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-create-your-gin',
  styleUrl: './create-your-gin.css',
  templateUrl: './create-your-gin.html',
})
export class CreateYourGin implements OnInit {

  homeImages: Home[] = [];

  private readonly imageBaseUrl = 'http://localhost:8080';

  constructor(
    private homeService: HomeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadHomeImages();  
  }

  loadHomeImages(): void {
  console.log('Caricamento immagini in corso...');

  this.homeService.getHomeImages().subscribe({
    next: (res: Home[]) => { 
      this.homeImages = res;
      console.log('HomeImages aggiornato:', this.homeImages);
    },
    error: (err) => {
      console.error('Errore caricamento immagini:', err);
    }
  });
}

  goToGinCreation(): void {
    this.router.navigate(['/gin-creation']);
  }

}
