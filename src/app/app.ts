import { Component, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { PublicFooterComponent } from './public/presentation/components/public-footer/public-footer.component';
import { PublicToolbarComponent } from './public/presentation/components/public-toolbar/public-toolbar.component';
import { SupportedCountriesListComponent } from './holidays/supported-countries/presentation/components/supported-countries-list/supported-countries-list.component';

/**
 * @summary Composes the main shell for supported countries page.
 * @author Dilsen
 */
@Component({
  selector: 'app-root',
  imports: [TranslatePipe, PublicToolbarComponent, SupportedCountriesListComponent, PublicFooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  private readonly translate = inject(TranslateService);

  constructor() {
    this.translate.addLangs(['en', 'es']);
    this.translate.setDefaultLang('en');
    const browser = this.translate.getBrowserLang();
    const initial = browser?.toLowerCase().startsWith('es') ? 'es' : 'en';
    this.translate.use(initial).subscribe();
  }
}
