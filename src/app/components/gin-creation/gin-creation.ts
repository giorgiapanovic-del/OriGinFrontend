import {
  Component,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Botanicals } from '../../models/Botanicals';
import { Categories } from '../../models/Categories';
import { CategoriesService } from '../../services/categories-service';
import { BotanicalsService } from '../../services/botanicals-service';

@Component({
  selector: 'app-gin-creation',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './gin-creation.css',
  templateUrl: './gin-creation.html',
})
export class GinCreationComponent implements OnInit {

  private readonly categoriesService = inject(CategoriesService);
  private readonly botanicalsService = inject(BotanicalsService);
  private readonly backendBaseUrl = 'http://localhost:8080';

  private readonly gridTrack = viewChild<ElementRef<HTMLElement>>('botanicalsTrack');

  categories = signal<Categories[]>([]);
  botanicals = signal<Botanicals[]>([]);
  selectedBotanicals = signal<Botanicals[]>([]);
  selectedCategory = signal<Categories | null>(null);
  brokenImageIds = signal<Set<number>>(new Set());

  canScrollLeft = signal(false);
  canScrollRight = signal(false);

  loading = signal(false);
  step = signal(1);
  readonly maxBotanicals = 5;

  categoryIcons: Record<string, string> = {
    'frutta e agrumi': '🍊',
    'erbe aromatiche': '🌿',
    'fiori': '🌸',
    'spezie': '🌶️',
    'premium': '💎'
  };

  getCategoryIcon(categoryName: string): string {
    const normalizedName = (categoryName ?? '').trim().toLowerCase();
    return this.categoryIcons[normalizedName] || '🌿';
  }

  getBotanicalImageUrl(botanical: Botanicals): string {
    const raw = botanical.imageUrl?.trim();
    if (!raw) return '';

    if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:image/')) {
      return raw;
    }

    const cleanFile = raw
      .replace(/^\/+/, '')
      .replace(/^images\//i, '')
      .replace(/^uploads\//i, '');

    return `${this.backendBaseUrl}/images/${cleanFile}`;
  }

  hasBrokenImage(botanicalId: number): boolean {
    return this.brokenImageIds().has(botanicalId);
  }

  onImageError(botanicalId: number): void {
    this.brokenImageIds.update(current => {
      const next = new Set(current);
      next.add(botanicalId);
      return next;
    });
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoriesService.getActive().subscribe({
      next: (data: Categories[]) => {
        const sorted = [...data].sort(
          (a, b) => a.displayOrder - b.displayOrder
        );
        this.categories.set(sorted);

        if (sorted.length > 0) {
          this.selectCategory(sorted[0]);
        }
      },
      error: error => console.error('Errore categorie:', error)
    });
  }

  selectCategory(category: Categories): void {
    this.selectedCategory.set(category);
    this.loading.set(true);

    const el = this.gridTrack()?.nativeElement;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }

    this.botanicalsService.getByCategory(category.id).subscribe({
      next: (data: Botanicals[]) => {
        if (this.selectedCategory()?.id !== category.id) return;

        this.botanicals.set(data);
        this.loading.set(false);
        setTimeout(() => this.updateScrollButtons(), 0);
      },
      error: error => {
        console.error('Errore botaniche:', error);
        if (this.selectedCategory()?.id === category.id) {
          this.loading.set(false);
        }
      }
    });
  }

  // SCORRIMENTO CARD CON FRECCE
  scrollBotanicals(direction: -1 | 1): void {
    const el = this.gridTrack()?.nativeElement;
    if (!el) return;

    const stepAmount = Math.max(260, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction * stepAmount,
      behavior: 'smooth'
    });
  }

  updateScrollButtons(): void {
    const el = this.gridTrack()?.nativeElement;
    if (!el) {
      this.canScrollLeft.set(false);
      this.canScrollRight.set(false);
      return;
    }

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    this.canScrollLeft.set(el.scrollLeft > 4);
    this.canScrollRight.set(maxScrollLeft - el.scrollLeft > 4);
  }

  // SELEZIONE BOTANICHE
  toggleBotanical(botanical: Botanicals): void {
    this.selectedBotanicals.update(current => {
      const exists = current.some(item => item.id === botanical.id);
      if (exists) {
        return current.filter(item => item.id !== botanical.id);
      }
      if (current.length < this.maxBotanicals) {
        return [...current, botanical];
      }
      return current;
    });
  }

  isSelected(botanical: Botanicals): boolean {
    return this.selectedBotanicals().some(item => item.id === botanical.id);
  }

  removeBotanical(botanical: Botanicals): void {
    this.selectedBotanicals.update(current =>
      current.filter(item => item.id !== botanical.id)
    );
  }

  // NAVIGAZIONE STEP
  nextStep(): void {
    if (this.step() < 5) {
      this.step.update(s => s + 1);
    }
  }

  previousStep(): void {
    if (this.step() > 1) {
      this.step.update(s => s - 1);
    }
  }
}