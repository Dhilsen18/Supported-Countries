import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * @summary Displays legal and developer information in the footer.
 * @author Dilsen
 */
@Component({
  selector: 'app-public-footer',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './public-footer.component.html',
  styleUrl: './public-footer.component.css'
})
export class PublicFooterComponent {
  protected readonly developer = 'Code: 00000000 | Dilsen Student';
}
