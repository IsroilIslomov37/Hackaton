import { createContext, useContext } from 'react'
import { extra } from './i18n.extra'

export const LANGUAGES = [
  { code: 'uz', label: "O'zbekcha", short: 'UZ' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
]

export const DEFAULT_LANG = 'uz'

const base = {
  uz: {
    appName: 'Uyquchi',
    tagline: 'Sog‘lom uyqu rejimini shakllantiring',

    nav: { today: 'Bugun', week: 'Hafta', family: 'Oila', why: 'Nega biz', data: "Ma'lumotlar" },

    hero: {
      badge: 'Uyquni kuzatish',
      title: 'Dori-darmonsiz,\ntabiiy uyqu',
      body: 'Dunyodagi kattalarning taxminan 33 foizi to‘yib uxlamaydi. Uyqu muammosining eng yaxshi yechimi — dorilar emas, balki to‘g‘ri rejim. Uyquchi sizning uyqu jadvalingizni barqarorlashtirishga yordam beradi.',
      cta: 'Uyquni qayd etish',
      ctaSecondary: 'Nega biz',
      stat1: 'Dorisiz yechim',
      stat2: 'Yoshga mos me’yorlar',
      stat3: 'Foydali statistikalar',
    },

    today: {
      title: 'Bugun',
      progress: 'Kunlik uyqu holati',
      empty: "Bugungi uyqu hali qayd etilmagan.",
      take: 'Qayd etildi',
      undo: 'bekor qilish',
      takenAt: 'Uyqu qayd etildi',
      streak: 'Ketma-ket {n} kun me’yorda',
      streakNone: 'Me’yorni saqlashga harakat qiling',
      allDone: 'Bugun to‘yib uxladingiz',
      yourMeds: 'Uyqu tarixi',
      remove: 'olib tashlash',
    },

    add: {
      title: 'Uyquni qayd etish',
      name: 'Yoshingiz',
      namePlaceholder: 'Masalan: 25',
      time: 'Uxlash vaqti',
      note: 'Uyg‘onish vaqti',
      notePlaceholder: '07:00',
      submit: 'Saqlash',
      hint: 'Yoshga qarab kerakli uyqu miqdori hisoblanadi.',
    },

    week: {
      title: 'Haftalik rejim',
      empty: 'Hali ma’lumot yo‘q.',
      suggestTitle: 'Tavsiya',
      suggestBody: 'Siz uchun tavsiya etilgan uyqu me’yori: {n} soat atrofida.',
      suggestAction: 'Rejimga amal qilish',
      suggestNote: 'Doimiy bir vaqtda uxlashga odatlaning.',
      caption: 'Har bir nuqta — bir kun.',
      plan: 'reja',
      suggested: 'tavsiya',
      med: 'Uyqu',
      total: 'Natija',
      legend: { taken: 'me’yorda', missed: 'me’yordan kam/ko‘p', pending: 'bugun' },
      tableCaption: 'Oxirgi 7 kun',
    },

    family: {
      title: 'Oila',
      lede: 'Yaqinlaringizni xavotirga qo‘ymang. Agar kechgacha uxlamasangiz, ularga xabar boradi.',
      enable: 'Yaqin kishiga xabar berish',
      nameLabel: 'Kim xabardor bo‘ladi',
      namePlaceholder: 'Onam',
      delayLabel: 'Qachon xabar berilsin',
      minutes: 'Me’yordan {n} daqiqa o‘tsa',
      previewTitle: 'Xabar ko‘rinishi',
      previewTo: 'Kimga: {name}',
      previewBody: 'Hali uxlashga yotmadi. Rejim buzilmoqda.',
      previewNote: 'Faqat siz uxlashga yotmaganingiz haqida ketadi.',
      save: 'Saqlash',
      saved: 'Saqlandi',
      off: 'Hozir o‘chirilgan.',
    },

    why: {
      title: 'Nega biz',
      lede: 'Uyqu muammosiga dorilar bilan yechim izlamang. Rejim — eng yaxshi shifo.',
      points: [
        {
          title: 'Ilmiy yondashuv',
          body: 'Yoshga mos ravishda (Masalan: kattalar 7-9 soat, o‘smirlar 8-10 soat) uyqu tavsiyalari.',
        },
        {
          title: 'Dorisiz yechim',
          body: 'Magniy yoki uyqu dorilari o‘rniga, rejimni to‘g‘rilashga yordam beramiz.',
        },
        {
          title: 'Haqiqiy statistikalar',
          body: 'Global miqyosda qancha odam uyqusizlikdan aziyat chekishini va siz ulardan qanday farq qilishingizni ko‘rasiz.',
        },
      ],
      tableTitle: 'Bizning farqimiz',
      colUs: 'Uyquchi',
      colThem: 'Boshqa trekerlar',
      rows: [
        ['Asosiy yondashuv', 'Tabiiy rejim', 'Dorilar/meditatsiya'],
        ['Ma’lumot', 'Yoshga mos ilmga asoslangan', 'Umumiy'],
      ],
      honest: 'Sog‘lom uyqu uchun dori emas, iroda kerak.',
    },

    data: {
      title: 'Nimani saqlaymiz',
      lede: 'Ma’lumotlaringiz faqat o‘zingiz uchun.',
      items: [
        {
          t: 'Yoshingiz va uyqu vaqti',
          d: 'Faqatgina normani hisoblash uchun.',
        },
      ],
      dontTitle: 'Nima qilmaymiz',
      dont: [
        'Shaxsiy ma’lumotlar yig‘ilmaydi',
        'Dorilar tavsiya qilinmaydi',
      ],
      hint: 'Uyquchi mutlaqo xavfsiz va maxfiy.',
    },

    common: { loading: 'Yuklanmoqda…', close: 'Yopish' },
    weekdays: ['yak', 'dush', 'sesh', 'chor', 'pay', 'jum', 'shan'],
  },

  ru: {
    appName: 'Uyquchi',
    tagline: 'Здоровый режим сна без таблеток',
    nav: { today: 'Сегодня', week: 'Неделя', family: 'Семья', why: 'Почему мы', data: 'Данные' },
    hero: {
      badge: 'Трекер сна',
      title: 'Здоровый сон\nбез медикаментов',
      body: 'Около 33% взрослых в мире недосыпают. Лучшее решение — не таблетки, а режим. Uyquchi поможет.',
      cta: 'Отметить сон',
      ctaSecondary: 'Почему мы',
      stat1: 'Без таблеток',
      stat2: 'Нормы по возрасту',
      stat3: 'Глобальная статистика',
    },
    today: {
      title: 'Сегодня', progress: 'Статус сна', empty: 'Сон еще не отмечен.', take: 'Сохранено',
      undo: 'отменить', takenAt: 'Отмечено', streak: '{n} дней в норме', streakNone: 'Начните сегодня',
      allDone: 'Отличный сон', yourMeds: 'История сна', remove: 'удалить',
    },
    add: {
      title: 'Отметить сон', name: 'Возраст', namePlaceholder: 'Например: 25', time: 'Время сна',
      note: 'Пробуждение', notePlaceholder: '07:00', submit: 'Сохранить', hint: 'Считаем норму по возрасту.',
    },
    week: {
      title: 'Неделя', empty: 'Нет данных.', suggestTitle: 'Совет', suggestBody: 'Ваша норма сна: {n} часов.',
      suggestAction: 'Соблюдать режим', suggestNote: 'Старайтесь спать в одно время.', caption: 'Точка — один день.',
      plan: 'план', suggested: 'совет', med: 'Сон', total: 'Итог',
      legend: { taken: 'норма', missed: 'недостаток', pending: 'сегодня' }, tableCaption: 'Последние 7 дней',
    },
    family: {
      title: 'Семья', lede: 'Не заставляйте близких волноваться. Если вы не спите, мы им сообщим.',
      enable: 'Сообщать близкому', nameLabel: 'Кто следит', namePlaceholder: 'Мама',
      delayLabel: 'Когда сообщать', minutes: 'Отклонение {n} мин', previewTitle: 'Они получат это',
      previewTo: 'Кому: {name}', previewBody: 'Еще не спит. Режим нарушается.', previewNote: 'Только факт бодрствования.',
      save: 'Сохранить', saved: 'Сохранено', off: 'Выключено.',
    },
    why: {
      title: 'Почему мы', lede: 'Режим лучше снотворных.',
      points: [
        { title: 'Научный подход', body: 'Рекомендации сна в зависимости от возраста.' },
        { title: 'Без таблеток', body: 'Никакого магния, только режим.' },
        { title: 'Статистика', body: 'Узнайте, как спит остальной мир.' },
      ],
      tableTitle: 'Разница', colUs: 'Uyquchi', colThem: 'Другие трекеры',
      rows: [['Подход', 'Естественный режим', 'Таблетки/Медитации']], honest: 'Здоровый сон требует воли, а не лекарств.',
    },
    data: {
      title: 'Что храним', lede: 'Всё локально.', items: [{ t: 'Возраст и сон', d: 'Для расчета нормы.' }],
      dontTitle: 'Чего не делаем', dont: ['Не собираем личные данные', 'Не советуем лекарства'], hint: 'Приложение безопасно.',
    },
    common: { loading: 'Загрузка…', close: 'Закрыть' },
    weekdays: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  },

  en: {
    appName: 'Uyquchi',
    tagline: 'Healthy sleep without pills',
    nav: { today: 'Today', week: 'Week', family: 'Family', why: 'Why us', data: 'Data' },
    hero: {
      badge: 'Sleep Tracker',
      title: 'Natural sleep\nno medication',
      body: 'About 33% of adults globally are sleep deprived. The best solution is a healthy routine, not pills. Uyquchi helps you fix your schedule naturally.',
      cta: 'Log Sleep',
      ctaSecondary: 'Why us',
      stat1: 'Pill-free',
      stat2: 'Age-based targets',
      stat3: 'Real global stats',
    },
    today: {
      title: 'Today', progress: 'Daily Status', empty: 'No sleep logged yet.', take: 'Logged',
      undo: 'undo', takenAt: 'Logged at', streak: '{n} days on target', streakNone: 'Start today',
      allDone: 'Well rested', yourMeds: 'Sleep history', remove: 'remove',
    },
    add: {
      title: 'Log Sleep', name: 'Age', namePlaceholder: 'E.g. 25', time: 'Bedtime',
      note: 'Wake time', notePlaceholder: '07:00', submit: 'Save', hint: 'We use age to calculate targets.',
    },
    week: {
      title: 'Week', empty: 'No data yet.', suggestTitle: 'Suggestion', suggestBody: 'Your recommended sleep: {n} hours.',
      suggestAction: 'Keep routine', suggestNote: 'Try to sleep at the same time.', caption: 'Each dot is a day.',
      plan: 'plan', suggested: 'suggestion', med: 'Sleep', total: 'Total',
      legend: { taken: 'on target', missed: 'missed', pending: 'today' }, tableCaption: 'Last 7 days',
    },
    family: {
      title: 'Family', lede: 'Let loved ones know if you are staying up too late.',
      enable: 'Notify relative', nameLabel: 'Who to notify', namePlaceholder: 'Mom',
      delayLabel: 'When to notify', minutes: 'After {n} mins late', previewTitle: 'They will see this',
      previewTo: 'To: {name}', previewBody: 'Still awake. Routine disrupted.', previewNote: 'Only notifies if you are awake late.',
      save: 'Save', saved: 'Saved', off: 'Currently off.',
    },
    why: {
      title: 'Why us', lede: 'A good routine is better than medication.',
      points: [
        { title: 'Science based', body: 'Age-specific CDC recommendations.' },
        { title: 'Pill-free', body: 'No magnesium, just habit building.' },
        { title: 'Global stats', body: 'See how the rest of the world sleeps.' },
      ],
      tableTitle: 'Differences', colUs: 'Uyquchi', colThem: 'Other trackers',
      rows: [['Approach', 'Natural routine', 'Pills/Meditation']], honest: 'Sleep requires discipline, not drugs.',
    },
    data: {
      title: 'What we store', lede: 'Local only.', items: [{ t: 'Age and sleep times', d: 'To calculate your target.' }],
      dontTitle: 'What we don’t do', dont: ['No personal data', 'No drug recommendations'], hint: 'Fully private.',
    },
    common: { loading: 'Loading…', close: 'Close' },
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
}

/**
 * Two levels deep is exactly what the shape needs: `nav` and friends are
 * plain objects that both files contribute keys to, while anything below
 * that (arrays of cards, nested label groups) belongs to one file alone.
 */
function mergeSections(a = {}, b = {}) {
  const out = { ...a }
  for (const [key, value] of Object.entries(b)) {
    const isPlain = (v) => v && typeof v === 'object' && !Array.isArray(v)
    out[key] = isPlain(value) && isPlain(a[key]) ? { ...a[key], ...value } : value
  }
  return out
}

export const dict = Object.fromEntries(
  Object.keys(base).map((code) => [code, mergeSections(base[code], extra[code])]),
)

export const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} })

/** Resolves a dotted key and fills {placeholders}. Falls back to Uzbek. */
export function useT() {
  const { lang } = useContext(LangContext)

  return function t(path, vars) {
    const read = (source) =>
      path.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), source)

    let value = read(dict[lang])
    if (value === undefined) value = read(dict[DEFAULT_LANG])
    if (typeof value !== 'string') return value

    return vars
      ? value.replace(/\{(\w+)\}/g, (m, key) => (vars[key] === undefined ? m : String(vars[key])))
      : value
  }
}

export function useLang() {
  return useContext(LangContext)
}
