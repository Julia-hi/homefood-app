import { inject, Injectable} from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TranslateService {
  translocoService = inject(TranslocoService);

  async getTranslation(key: string) {
    return await firstValueFrom(this.translocoService.selectTranslate(key))
  }
}