/**
 * @summary Represents a supported country returned by Calendarific.
 * @author Dilsen
 */
export interface SupportedCountry {
  countryName: string;
  iso3166: string;
  totalHolidays: number;
  supportedLanguages: number;
  uuid: string;
  flagUnicode: string;
}
