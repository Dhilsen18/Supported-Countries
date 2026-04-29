import { BreakpointObserver } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { GetSupportedCountriesUseCase } from '../../../application/get-supported-countries.use-case';
import { SupportedCountry } from '../../../domain/model/supported-country.entity';

/**
 * @summary Renders countries in cards with loading and error states.
 * @author Dilsen
 */
@Component({
  selector: 'app-supported-countries-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatGridListModule, MatProgressSpinnerModule, TranslatePipe],
  templateUrl: './supported-countries-list.component.html',
  styleUrl: './supported-countries-list.component.css'
})
export class SupportedCountriesListComponent implements OnInit {
  private readonly getSupportedCountriesUseCase = inject(GetSupportedCountriesUseCase);
  private readonly breakpointObserver = inject(BreakpointObserver);

  protected readonly countries = signal<SupportedCountry[]>([]);
  protected readonly isLoading = signal<boolean>(true);
  protected readonly hasError = signal<boolean>(false);
  /** Distinguishes translated error copy (401 vs generic). */
  protected readonly errorKind = signal<'unauthorized' | 'generic' | null>(null);
  protected readonly gridColumns = signal<number>(4);

  ngOnInit(): void {
    this.configureColumns();
    this.loadCountries();
  }

  private configureColumns(): void {
    this.breakpointObserver.observe(['(max-width: 599px)', '(max-width: 959px)']).subscribe((state) => {
      if (state.breakpoints['(max-width: 599px)']) {
        this.gridColumns.set(1);
        return;
      }

      if (state.breakpoints['(max-width: 959px)']) {
        this.gridColumns.set(2);
        return;
      }

      this.gridColumns.set(4);
    });
  }

  private loadCountries(): void {
    this.isLoading.set(true);
    this.hasError.set(false);
    this.errorKind.set(null);
    this.getSupportedCountriesUseCase.execute().subscribe({
      next: (countries) => {
        this.countries.set(countries);
        this.isLoading.set(false);
      },
      error: (err: unknown) => {
        this.hasError.set(true);
        this.isLoading.set(false);
        if (err instanceof HttpErrorResponse && err.status === 401) {
          this.errorKind.set('unauthorized');
          return;
        }
        this.errorKind.set('generic');
      }
    });
  }
}
