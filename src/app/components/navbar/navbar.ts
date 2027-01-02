import {
  Component,
  inject,
  signal,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser, NgClass } from '@angular/common';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { RouterLink, RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  imports: [
    NgClass,
    RouterLinkActive,
    TranslocoDirective,
  ]
})
export class Navbar {

  private platformId = inject(PLATFORM_ID);
  private transloco = inject(TranslocoService);

  isShrunk = false;

  currentLanguage = signal(this.transloco.getActiveLang());
  
  async setLanguage(lang: string) {
  await this.transloco.load(lang).toPromise();

  this.transloco.setActiveLang(lang);

  localStorage.setItem('lang', lang);

  this.currentLanguage.set(lang);
}

/*   constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const savedLanguage = localStorage.getItem('lang');

      if (savedLanguage) {
        this.transloco.setActiveLang(savedLanguage);
        this.currentLanguage.set(savedLanguage);
      }
    }
  } */

  setLang(lang: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', lang);
    }

    this.transloco.setActiveLang(lang);
    this.currentLanguage.set(lang);
  }
}
