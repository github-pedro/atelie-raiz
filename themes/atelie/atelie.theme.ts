// The atelie theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in atelie.settings.json and the generated atelie.settings.ts;
// change them with `astryx experimental theme editor set atelie ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {atelieSettings} from './atelie.settings';

export const atelieTheme = defineTheme({
  extends: atelieSettings,
  name: 'atelie',
});
