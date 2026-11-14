import { LANGS, type Lang } from '@/i18n'
import { useI18n } from '@/i18n/context'

const CODE: Record<Lang, string> = { es: 'ES', en: 'EN', qu: 'QU' }

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t('lang.label')} className="inline-flex overflow-hidden rounded-r-2 border-2 border-ink">
      {LANGS.map((l, i) => (
        <button key={l} type="button" aria-pressed={lang === l} aria-label={t(`lang.${l}`)} onClick={() => setLang(l)}
          className={`min-h-tap min-w-tap cursor-pointer font-bold ${i > 0 ? 'border-l-2 border-ink' : ''} ${lang === l ? 'bg-brand text-white' : 'bg-surface text-ink'}`}>
          {CODE[l]}
        </button>
      ))}
    </div>
  )
}
