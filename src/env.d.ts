declare namespace App {
  /** Loaded once per request in `src/middleware.ts`. */
  interface Locals {
    site: import('./lib/site').Site;
    services: import('./lib/site').Service[];
  }
}
