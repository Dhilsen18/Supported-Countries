import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { MatButtonToggleChange, MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

/**
 * @summary Switches UI language (ngx-translate), aligned with layered public subdomain.
 * @author Dilsen
 */
@Component({
  selector: 'app-public-language-switcher',
  standalone: true,
  imports: [MatButtonToggleModule, MatTooltipModule, TranslatePipe],
  templateUrl: './public-language-switcher.component.html',
  styleUrl: './public-language-switcher.component.css'
})
export class PublicLanguageSwitcherComponent implements OnInit, OnDestroy {
  private readonly translate = inject(TranslateService);
  private langSub?: Subscription;

  protected readonly currentLang = signal<string>('en');

  ngOnInit(): void {
    this.currentLang.set(this.translate.getCurrentLang() ?? 'en');
    this.langSub = this.translate.onLangChange.subscribe((event) => {
      this.currentLang.set(event.lang);
    });
  }

  ngOnDestroy(): void {
    this.langSub?.unsubscribe();
  }

  protected onLanguageChange(event: MatButtonToggleChange): void {
    const lang = event.value;
    if (lang) {
      this.translate.use(lang).subscribe();
    }
  }
}
