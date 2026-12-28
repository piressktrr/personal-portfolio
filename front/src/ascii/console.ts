import i18n from '@/i18n'

/** Para quem abre o console do navegador: uma carinha e uma frase, só isso. */
export function saudarNoConsole() {
  console.log(`%c(^_^)%c  ${i18n.t('ascii.console')}`, 'color:#E8A33D;font:16px monospace', 'font:13px monospace')
}
