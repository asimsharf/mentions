import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type AppLang = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  constructor(private translate: TranslateService) {}

  init(): void {
    this.translate.onLangChange.subscribe((event) => this.applyDirAndLang(event.lang as AppLang));
    const current = (this.translate.currentLang || this.translate.defaultLang || 'en') as AppLang;
    if (!this.translate.currentLang) {
      this.translate.use('en').subscribe();
    }
    this.applyDirAndLang(current);
  }

  setLanguage(lang: AppLang): void {
    this.translate.use(lang);
  }

  get currentLang(): AppLang {
    return (this.translate.currentLang || this.translate.defaultLang) as AppLang;
  }

  get isRtl(): boolean {
    return this.currentLang === 'ar';
  }

  private applyDirAndLang(lang: AppLang): void {
    const doc = typeof document !== 'undefined' ? document.documentElement : null;
    if (doc) {
      doc.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      doc.setAttribute('lang', lang === 'ar' ? 'ar' : 'en');
    }
  }
}
