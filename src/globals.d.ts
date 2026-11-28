/** Definido em vite.config.ts. */
declare const __BUILD_YEAR__: number;

interface ImportMetaEnv {
  /** Endereço público do site, definido em .env. */
  readonly VITE_SITE_URL: string;
}
