import {renderToString} from 'react-dom/server';
import {Root} from './Root';

/** Usado só no build (scripts/prerender.mjs) para gerar o HTML estático. */
export function render(): string {
  return renderToString(<Root />);
}
