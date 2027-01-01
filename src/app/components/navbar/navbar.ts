import {
  Component,
  inject,
  signal,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser, NgClass} from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  imports: [NgClass]
})
export class Navbar {

  private platformId = inject(PLATFORM_ID);
  private transloco = inject(TranslocoService);

  isShrunk = false;

  currentLanguage = signal(this.transloco.getActiveLang());

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const savedLanguage = localStorage.getItem('lang');

      if (savedLanguage) {
        this.transloco.setActiveLang(savedLanguage);
        this.currentLanguage.set(savedLanguage);
      }
    }
  }

  setLang(lang: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', lang);
    }

    this.transloco.setActiveLang(lang);
    this.currentLanguage.set(lang);
  }
}
