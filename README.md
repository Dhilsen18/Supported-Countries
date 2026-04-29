# Supported Countries - Calendarific Viewer

Angular web application built with TypeScript and Angular Material to display supported countries from the Calendarific API.

## Features

- Top toolbar with title: `Supported Countries`.
- Country cards showing:
  - Country name
  - ISO-3166
  - Total holidays
  - Supported languages
  - UUID
  - Flag unicode
- Footer with legal information and developer data.
- **i18n** with `@ngx-translate/core` + `@ngx-translate/http-loader`: JSON bundles in `public/assets/i18n/` (`en`, `es`) and a language toggle in the toolbar (default **English**, matching the assignment UI language).
- Accessibility support with ARIA attributes and semantic roles.
- Layered architecture with domain-driven organization:
  - `public` subdomain for generic UI elements.
  - `holidays` subdomain for supported countries use case.

## Tech Stack

- Angular 21
- TypeScript
- Angular Material
- HttpClient for REST API communication
- ngx-translate for UI strings

## Environment Configuration

Configure your API key in:

- `src/environments/environment.ts`
- `src/environments/environment.development.ts`

Required values:

- `calendarificBaseUrl`: `https://calendarific.com/api/v2`
- `calendarificApiKey`: your Calendarific API key

## Run

```bash
npm install
npm run start
```

## Build

```bash
npm run build
```

## Author

- Code: 00000000
- Name: Dilsen
- Last Name: Student
