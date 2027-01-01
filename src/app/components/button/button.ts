import { Component, inject } from '@angular/core';
import { TranslateService } from '../../shared/services/translate-service';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  private transloco = inject(TranslateService);

  t(text: string) {
    this.transloco.getTranslation(text);
  }
  calculate() {
    console.log('calculating...')
  }
}
