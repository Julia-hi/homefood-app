import { NgClass } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-navbar',
  imports: [NgClass],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  savedLanguage = localStorage.getItem('selectedLanguage');
  isShrunk = false;
  private transloco = inject(TranslocoService);
  currentLanguage = signal(this.transloco.getActiveLang());

  constructor() {
    // const authData = this.authStore.authData();
    if (this.savedLanguage) {
      this.transloco.setActiveLang(this.savedLanguage);
      this.currentLanguage.set(this.savedLanguage);
    }
  }

  async setLang(lang: string) {
    localStorage.setItem('lang', lang);
    this.transloco.setActiveLang(lang);
    this.currentLanguage.set(lang);
  }
}
