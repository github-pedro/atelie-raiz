import {createRoot, hydrateRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './fonts/atelie-fonts.css';
import {Root} from './Root';

const container = document.getElementById('root')!;

// No build, o HTML já vem pré-renderizado: o React só "hidrata".
// No `npm run dev`, a página começa vazia e o React renderiza do zero.
if (container.hasChildNodes()) {
  hydrateRoot(container, <Root />);
} else {
  createRoot(container).render(<Root />);
}
