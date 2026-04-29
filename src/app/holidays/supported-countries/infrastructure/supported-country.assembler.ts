import { Injectable } from '@angular/core';
import { SupportedCountry } from '../domain/model/supported-country.entity';
import { CountryApiRecord } from './country-api.response';

/**
 * @summary Maps infrastructure DTOs into domain entities.
 * @author Dilsen
 */
@Injectable({ providedIn: 'root' })
export class SupportedCountryAssembler {
  toDomain(record: CountryApiRecord): SupportedCountry {
    return {
      countryName: record.country_name,
      iso3166: record['iso-3166'],
      totalHolidays: record.total_holidays,
      supportedLanguages: record.supported_languages,
      uuid: record.uuid,
      flagUnicode: record.flag_unicode
    };
  }
}
