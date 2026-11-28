// Liga as fontes hospedadas no site (src/fonts/atelie-fonts.css) ao CSS de fontes do tema.
// O editor de temas do Astryx reescreve src/themes/atelie/atelie.fonts.css a cada mudança
// e só conhece fontes de pacotes @fontsource (que trazem todos os pesos e alfabetos).
// Este script roda antes do build e garante o @import, para que o `astryx doctor`
// consiga comprovar que Inter e Fraunces são carregadas.
import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arquivo = path.join(raiz, 'src', 'themes', 'atelie', 'atelie.fonts.css');
const linha = '@import "../../fonts/atelie-fonts.css";';

const atual = await readFile(arquivo, 'utf8');
if (!atual.includes(linha)) {
  const cabecalho = atual.split('\n')[0];
  await writeFile(arquivo, `${cabecalho}\n${linha}\n`);
  console.log('Fontes do tema religadas: src/themes/atelie/atelie.fonts.css');
}
