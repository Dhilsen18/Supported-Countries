import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app';
import { appConfig } from './app.config';

/** Minimal English bundle so tests do not depend on serving `/assets/i18n`. */
const MOCK_EN_I18N = {
  TOOLBAR: {
    TITLE: 'Supported Countries',
    ARIA: 'Application toolbar',
    LANGUAGE: 'Language'
  },
  LANGUAGE: {
    EN: 'English',
    ES: 'Spanish'
  },
  FOOTER: {
    ARIA: 'Application footer',
    COPYRIGHT: 'Copyright © 2024 HATCHSQUARE Technologies LLC, All rights reserved.',
    DEVELOPED: 'Developed by {{developer}}'
  },
  APP: {
    SHELL_ARIA: 'Supported countries application',
    MAIN_ARIA: 'Supported countries content'
  },
  SUPPORTED_COUNTRIES: {
    SECTION_ARIA: 'Supported countries list',
    GRID_ARIA: 'Supported countries cards',
    CARD_ARIA: 'Country card',
    LOADING_STATUS: 'Loading supported countries',
    LOADING: 'Loading supported countries...',
    ERROR_401: 'Unauthorized (401).',
    ERROR_GENERIC: 'Unable to load countries.',
    LABEL_ISO: 'ISO-3166',
    LABEL_TOTAL_HOLIDAYS: 'Total Holidays',
    LABEL_SUPPORTED_LANGUAGES: 'Supported Languages',
    LABEL_UUID: 'UUID',
    LABEL_FLAG_UNICODE: 'Flag Unicode'
  }
};

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [...appConfig.providers, provideHttpClientTesting()]
    }).compileComponents();
  });

  function flushHttpForDefaultView(fixture: ComponentFixture<AppComponent>): void {
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne('/assets/i18n/en.json').flush(MOCK_EN_I18N);
    fixture.detectChanges();
    http
      .expectOne((req) => req.url.includes('calendarific.com') && req.url.includes('/countries'))
      .flush({ response: { countries: [] } });
  }

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render toolbar title', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    flushHttpForDefaultView(fixture);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Supported Countries');
    TestBed.inject(HttpTestingController).verify();
  });
});
