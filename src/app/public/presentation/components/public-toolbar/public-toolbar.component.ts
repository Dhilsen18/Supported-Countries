import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TranslatePipe } from '@ngx-translate/core';
import { PublicLanguageSwitcherComponent } from '../public-language-switcher/public-language-switcher.component';

/**
 * @summary Shows the page title in the top toolbar.
 * @author Dilsen
 */
@Component({
  selector: 'app-public-toolbar',
  standalone: true,
  imports: [MatToolbarModule, TranslatePipe, PublicLanguageSwitcherComponent],
  templateUrl: './public-toolbar.component.html',
  styleUrl: './public-toolbar.component.css'
})
export class PublicToolbarComponent {}
