import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { CHAVE_IDIOMA, gravar, ler } from '@/preferencias/armazenamento'
import { en } from './en'
import { pt, type Recursos } from './pt'

export const IDIOMAS = ['pt', 'en'] as const
export type Idioma = (typeof IDIOMAS)[number]

/** Valor do atributo lang de cada idioma. Posts continuam com lang="pt-BR" no próprio elemento. */
export const LANG_HTML: Record<Idioma, string> = { pt: 'pt-BR', en: 'en' }

function idiomaInicial(): Idioma {
  const salvo = ler(CHAVE_IDIOMA)
  if (salvo === 'pt' || salvo === 'en') return salvo
  return 'pt'
}

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'traducao'
    resources: { traducao: Recursos }
  }
}

void i18n.use(initReactI18next).init({
  resources: { pt: { traducao: pt }, en: { traducao: en } },
  lng: idiomaInicial(),
  fallbackLng: 'pt',
  defaultNS: 'traducao',
  interpolation: { escapeValue: false }, // o React já escapa
  returnNull: false,
})

function aplicarIdioma(idioma: string) {
  const lng = (IDIOMAS as readonly string[]).includes(idioma) ? (idioma as Idioma) : 'pt'
  document.documentElement.setAttribute('lang', LANG_HTML[lng])
  document.title = i18n.t('meta.titulo')
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('meta.descricao'))
}

aplicarIdioma(i18n.language)
i18n.on('languageChanged', (idioma) => {
  gravar(CHAVE_IDIOMA, idioma)
  aplicarIdioma(idioma)
})

export default i18n
