import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { SupportedCountry } from '../domain/model/supported-country.entity';
import { CountriesApiResponse } from './country-api.response';
import { SupportedCountryAssembler } from './supported-country.assembler';

/**
 * @summary Fetches supported countries from Calendarific REST API.
 * @author Dilsen
 */
@Injectable({ providedIn: 'root' })
export class CalendarificSupportedCountriesApi {
  private readonly endpoint = `${environment.calendarificBaseUrl}/countries`;

  constructor(
    private readonly httpClient: HttpClient,
    private readonly supportedCountryAssembler: SupportedCountryAssembler
  ) {}

  fetchSupportedCountries(): Observable<SupportedCountry[]> {
    const params = new HttpParams().set('api_key', environment.calendarificApiKey);
    return this.httpClient.get<CountriesApiResponse>(this.endpoint, { params }).pipe(
      map((result) =>
        result.response.countries.map((country) => this.supportedCountryAssembler.toDomain(country))
      )
    );
  }
}
