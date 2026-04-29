import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SupportedCountry } from '../domain/model/supported-country.entity';
import { CalendarificSupportedCountriesApi } from '../infrastructure/calendarific-supported-countries.api';

/**
 * @summary Coordinates the retrieval of supported countries for presentation.
 * @author Dilsen
 */
@Injectable({ providedIn: 'root' })
export class GetSupportedCountriesUseCase {
  constructor(private readonly calendarificSupportedCountriesApi: CalendarificSupportedCountriesApi) {}

  execute(): Observable<SupportedCountry[]> {
    return this.calendarificSupportedCountriesApi.fetchSupportedCountries();
  }
}
