import {StrictMode} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug, themeModes} from './astryx-themes';
import App from './App';

/** Raiz compartilhada pelo navegador (main.tsx) e pela pré-renderização (entry-server.tsx). */
export function Root() {
  return (
    <StrictMode>
      <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'light'}>
        <App />
      </Theme>
    </StrictMode>
  );
}
