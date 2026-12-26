declare namespace App {
  /** Loaded once per request in `src/middleware.ts`. */
  interface Locals {
    site: import('./lib/site').Site;
    /** The main services. */
    services: import('./lib/site').Service[];
    /** The pages for one kind of work inside a main service. */
    subservices: import('./lib/site').Service[];
  }
}
