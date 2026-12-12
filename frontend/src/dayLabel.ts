import { i18n, dateLocale } from './i18n'

// Jours au format YYYY-MM-DD, en heure locale

export const dayKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export const parseDayKey = (key: string) => {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year!, month! - 1, day!)
}

export const todayKey = () => dayKey(new Date())

const yesterdayKey = () => {
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return dayKey(yesterday)
}

// « Aujourd'hui », « Hier », sinon le jour de la semaine (« Mercredi »)
export const dayName = (key: string) => {
  if (key === todayKey()) return i18n.global.t('calendar.today')
  if (key === yesterdayKey()) return i18n.global.t('journal.yesterday')

  const weekday = new Intl.DateTimeFormat(dateLocale(), { weekday: 'long' }).format(parseDayKey(key))
  return weekday.charAt(0).toUpperCase() + weekday.slice(1)
}

// « 9 décembre »
export const dayDate = (key: string) =>
  new Intl.DateTimeFormat(dateLocale(), { day: 'numeric', month: 'long' }).format(parseDayKey(key))

// Libellé court pour un champ : « Aujourd'hui », « Hier », « mer. 9 déc. »
export const dayShort = (key: string) => {
  if (key === todayKey() || key === yesterdayKey()) return dayName(key)

  return new Intl.DateTimeFormat(dateLocale(), { weekday: 'short', day: 'numeric', month: 'short' }).format(parseDayKey(key))
}
