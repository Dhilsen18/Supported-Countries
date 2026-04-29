/**
 * @summary Declares Calendarific API response types for countries endpoint.
 * @author Dilsen
 */
export interface CountriesApiResponse {
  response: {
    countries: CountryApiRecord[];
  };
}

export interface CountryApiRecord {
  country_name: string;
  'iso-3166': string;
  total_holidays: number;
  supported_languages: number;
  uuid: string;
  flag_unicode: string;
}
