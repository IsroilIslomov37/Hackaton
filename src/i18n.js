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
    appName: 'Vaqtida',
    tagline: "Sizga moslashadigan dori eslatmasi",

    nav: { today: 'Bugun', week: 'Hafta', family: 'Oila', why: 'Nega biz', data: "Ma'lumotlar" },

    hero: {
      badge: 'Dori qabulini kuzatish',
      title: 'Eslatma sizga moslashadi,\nsiz eslatmaga emas',
      body:
        "Ko'pchilik dori eslatmalari ikkinchi kuni tashlab yuboriladi: ular bir marta kiritilgan vaqtda jiringlayveradi, hayot esa allaqachon boshqa ritmda. Vaqtida siz dorini aslida qachon ichayotganingizni ko'radi va eslatmani o'zi surishni taklif qiladi.",
      cta: 'Bugungi ro‘yxat',
      ctaSecondary: 'Nega biz',
      stat1: 'Ro‘yxatdan o‘tish shart emas',
      stat2: 'Uch til',
      stat3: 'Oila uchun bepul',
    },

    today: {
      title: 'Bugun',
      progress: '{done} / {total} qabul qilindi',
      empty: "Hozircha bo'sh. Birinchi dorini qo'shing — boshlash uchun shu yetarli.",
      take: 'Qabul qildim',
      undo: 'bekor qilish',
      takenAt: '{time} da qabul qilindi',
      streak: 'Ketma-ket {n} kun',
      streakNone: 'Bugundan boshlaymiz',
      allDone: 'Bugungi hammasi bajarildi',
      yourMeds: 'Sizning dorilaringiz',
      remove: 'olib tashlash',
    },

    add: {
      title: "Dori qo'shish",
      name: 'Nomi',
      namePlaceholder: 'Magniy B6',
      time: 'Vaqti',
      note: 'Izoh — ixtiyoriy',
      notePlaceholder: 'ovqatdan keyin',
      submit: "Qo'shish",
      hint: "Nomni o'zingiz o'ylab topasiz. «Ertalabki» deb yozsangiz ham bo'ladi — ilovaga shu yetarli.",
    },

    week: {
      title: 'Hafta',
      empty: "Dori qo'shing — bir necha kundan keyin bu yerda manzara paydo bo'ladi.",
      suggestTitle: 'Eslatmani surib qo‘yaymizmi?',
      suggestBody:
        "«{name}» ni siz taxminan {suggested} da ichasiz, eslatma esa {current} da keladi. Bu {n} ta qabul bo'yicha ko'rinib turibdi.",
      suggestAction: '{time} ga ko‘chirish',
      suggestNote: "Qaror sizniki — ilova faqat ko'rsatadi.",
      caption: 'Har bir nuqta — bir kun. Oxirgi 7 kundan {n} tasi.',
      plan: 'reja {time}',
      suggested: 'taklif {time}',
      med: 'Dori',
      total: 'Natija',
      legend: { taken: 'qabul qilindi', missed: "o'tkazib yuborildi", pending: 'bugun' },
      tableCaption: "Oxirgi 7 kun ichidagi dori qabuli",
    },

    family: {
      title: 'Oila',
      lede:
        "Eng ko'p uchraydigan holat — «men unutdim» emas, «onam uzoqda, dorisini ichdimikan». Yaqin kishingiz ortiqcha qo'ng'iroqsiz xabardor bo'lib turadi.",
      enable: 'Yaqin kishiga xabar berish',
      nameLabel: 'Kim kuzatib boradi',
      namePlaceholder: 'Dilnoza (qizim)',
      delayLabel: 'Qancha vaqtdan keyin xabar berilsin',
      minutes: '{n} daqiqa',
      previewTitle: 'U shunday xabar oladi',
      previewTo: 'Kimga: {name}',
      previewBody:
        "Bugun {time} dagi dori hali belgilanmadi. Ehtimol, shunchaki unutilgandir.",
      previewNote:
        "Xabarda dori nomi ko'rsatilmaydi — faqat belgilanmagani aytiladi. Nimani ichayotganingiz sizning ishingiz.",
      save: 'Saqlash',
      saved: 'Saqlandi',
      off: "Hozir o'chirilgan. Yoqsangiz, yuqoridagi xabar yuboriladi.",
    },

    why: {
      title: 'Nega biz',
      lede:
        "Dunyoda dori eslatmalari ko'p. Biz ular yaxshi bajarmaydigan uchta ishni qilamiz.",
      points: [
        {
          title: "Eslatma o'zi moslashadi",
          body:
            "Odatdagi trekerlar siz kiritgan vaqtda jiringlaydi va shu vaqtda qolaveradi. Biz haqiqiy qabul vaqtini ko'ramiz va rejani surishni taklif qilamiz.",
        },
        {
          title: "O'zbek tilida",
          body:
            "Yirik ilovalarda o'zbek tili yo'q. Dori haqidagi ilova ona tilida bo'lishi kerak — ayniqsa uni keksa odam ishlatsa.",
        },
        {
          title: 'Oila bepul',
          body:
            "Yaqin kishini ulash — asosiy imkoniyat, qo'shimcha to'lov emas. Ko'p oilalar aynan shuning uchun ilovadan foydalanadi.",
        },
      ],
      tableTitle: 'Farqi qisqacha',
      colUs: 'Vaqtida',
      colThem: 'Odatdagi treker',
      rows: [
        ['Eslatma vaqti', "Haqiqiy qabulga qarab suriladi", 'Bir marta kiritiladi'],
        ["O'zbek tili", 'Asosiy til', "Yo'q"],
        ['Oilaviy kuzatuv', 'Bepul', "Ko'pincha pullik"],
        ["Ro'yxatdan o'tish", 'Shart emas', 'Talab qilinadi'],
        ["Saqlanadigan ma'lumot", 'Nomi va vaqti', 'Profil, tashxis, statistika'],
      ],
      honest:
        "Halol bo'lamiz: yirik ilovalarda bizda yo'q narsalar ko'p — dorilar bazasi, retsept skaneri, shifokor bilan integratsiya. Biz bitta odatni oxirigacha olib borishni tanladik.",
    },

    data: {
      title: 'Nimani saqlaymiz',
      lede: "Sog'liq ma'lumoti nozik narsa, shuning uchun ro'yxat qisqa va to'liq.",
      items: [
        {
          t: 'Siz kiritgan nom',
          d: "Aynan siz yozgan satr. Biz uni ma'lumotnomalar bilan solishtirmaymiz va bu qanday dori ekanini aniqlamaymiz.",
        },
        {
          t: "Eslatma vaqti va «Qabul qildim» bosilgan vaqt",
          d: "Faqat shu narsa reja hayotdan ajralib ketganini payqashga imkon beradi.",
        },
      ],
      dontTitle: 'Nimani saqlamaymiz va qilmaymiz',
      dont: [
        "Tashxis, alomat, yosh va jinsni so'ramaymiz",
        'Tashxis qo‘ymaymiz va doza maslahat bermaymiz — bu shifokorning ishi',
        "Analitika ulamaymiz va ma'lumotni uchinchi shaxsga bermaymiz",
        "Ro'yxatdan o'tish talab qilmaymiz: pochta ham, telefon ham kerak emas",
      ],
      hint:
        "Dori nomining o'zi odam haqida u aytishga tayyor bo'lgandan ko'ra ko'proq narsani aytib beradi. Shuning uchun maydon erkin: «ertalabki» ham ishlaydi.",
    },

    common: { loading: 'Yuklanmoqda…', close: 'Yopish' },
    weekdays: ['yak', 'dush', 'sesh', 'chor', 'pay', 'jum', 'shan'],
  },

  ru: {
    appName: 'Vaqtida',
    tagline: 'Напоминание о лекарствах, которое подстраивается под вас',

    nav: { today: 'Сегодня', week: 'Неделя', family: 'Семья', why: 'Почему мы', data: 'Данные' },

    hero: {
      badge: 'Контроль приёма лекарств',
      title: 'Напоминание подстраивается\nпод вас, а не наоборот',
      body:
        'Большинство трекеров бросают на второй день: они звонят в то время, которое человек вписал однажды, а жизнь давно идёт иначе. Vaqtida смотрит, когда вы принимаете лекарство на самом деле, и сам предлагает сдвинуть напоминание.',
      cta: 'Список на сегодня',
      ctaSecondary: 'Почему мы',
      stat1: 'Без регистрации',
      stat2: 'Три языка',
      stat3: 'Семья бесплатно',
    },

    today: {
      title: 'Сегодня',
      progress: '{done} из {total} принято',
      empty: 'Пока пусто. Добавьте первый препарат — этого хватит, чтобы начать.',
      take: 'Принял',
      undo: 'отменить',
      takenAt: 'принято в {time}',
      streak: '{n} дней подряд',
      streakNone: 'Начинаем сегодня',
      allDone: 'На сегодня всё',
      yourMeds: 'Ваши препараты',
      remove: 'убрать',
    },

    add: {
      title: 'Добавить препарат',
      name: 'Название',
      namePlaceholder: 'Магний B6',
      time: 'Время',
      note: 'Заметка — необязательно',
      notePlaceholder: 'после еды',
      submit: 'Добавить',
      hint: 'Название придумываете вы. Можно написать «утренние» — приложению этого достаточно.',
    },

    week: {
      title: 'Неделя',
      empty: 'Добавьте препарат — через несколько дней здесь появится картина.',
      suggestTitle: 'Сдвинуть напоминание?',
      suggestBody:
        '«{name}» вы принимаете примерно в {suggested}, а напоминание приходит в {current}. Это видно по {n} приёмам.',
      suggestAction: 'Перенести на {time}',
      suggestNote: 'Решаете вы — приложение только показывает.',
      caption: 'Каждая точка — один день. {n} из последних 7.',
      plan: 'план {time}',
      suggested: 'предлагаем {time}',
      med: 'Препарат',
      total: 'Итог',
      legend: { taken: 'принято', missed: 'пропущено', pending: 'сегодня' },
      tableCaption: 'Приём препаратов за последние 7 дней',
    },

    family: {
      title: 'Семья',
      lede:
        'Самый частый сценарий — не «я забыл», а «мама далеко, приняла ли она лекарство». Близкий человек остаётся в курсе без лишних звонков.',
      enable: 'Сообщать близкому',
      nameLabel: 'Кто присматривает',
      namePlaceholder: 'Дильноза (дочь)',
      delayLabel: 'Через сколько сообщать',
      minutes: '{n} минут',
      previewTitle: 'Вот что он получит',
      previewTo: 'Кому: {name}',
      previewBody:
        'Приём лекарства на {time} сегодня пока не отмечен. Возможно, просто забыли.',
      previewNote:
        'В сообщении нет названия препарата — только факт, что приём не отмечен. Что именно вы принимаете, остаётся вашим делом.',
      save: 'Сохранить',
      saved: 'Сохранено',
      off: 'Сейчас выключено. Если включить, уйдёт сообщение выше.',
    },

    why: {
      title: 'Почему мы',
      lede: 'Трекеров лекарств в мире много. Мы делаем три вещи, которые они делают плохо.',
      points: [
        {
          title: 'Напоминание подстраивается само',
          body:
            'Обычные трекеры звонят в заданное время и продолжают звонить в него же. Мы видим реальное время приёма и предлагаем сдвинуть план.',
        },
        {
          title: 'На узбекском языке',
          body:
            'У крупных приложений узбекского нет. Приложение про лекарства должно быть на родном языке — особенно если им пользуется пожилой человек.',
        },
        {
          title: 'Семья бесплатно',
          body:
            'Подключить близкого — основная возможность, а не платная надстройка. Многие семьи приходят именно за этим.',
        },
      ],
      tableTitle: 'Разница коротко',
      colUs: 'Vaqtida',
      colThem: 'Обычный трекер',
      rows: [
        ['Время напоминания', 'Сдвигается по реальному приёму', 'Задаётся один раз'],
        ['Узбекский язык', 'Основной', 'Нет'],
        ['Семейный присмотр', 'Бесплатно', 'Чаще платно'],
        ['Регистрация', 'Не нужна', 'Требуется'],
        ['Что хранится', 'Название и время', 'Профиль, диагноз, статистика'],
      ],
      honest:
        'Будем честны: у крупных приложений есть многое, чего нет у нас — база препаратов, сканер рецептов, интеграция с врачом. Мы выбрали довести до конца одну привычку.',
    },

    data: {
      title: 'Что мы храним',
      lede: 'Данные о здоровье — вещь деликатная, поэтому список короткий и полный.',
      items: [
        {
          t: 'Название, которое вы ввели',
          d: 'Ровно та строка, что вы написали. Мы не сверяем её со справочниками и не выясняем, от чего это лекарство.',
        },
        {
          t: 'Время напоминания и время нажатия «Принял»',
          d: 'Только это и позволяет заметить, что план разошёлся с жизнью.',
        },
      ],
      dontTitle: 'Чего мы не храним и не делаем',
      dont: [
        'Не спрашиваем диагноз, симптомы, возраст и пол',
        'Не ставим диагнозов и не советуем дозировки — это к врачу',
        'Не подключаем аналитику и не передаём данные третьим лицам',
        'Не требуем регистрации: нет почты, нет телефона',
      ],
      hint:
        'Название препарата само по себе способно рассказать о человеке больше, чем он готов сообщить. Поэтому поле свободное: «утренние» работает не хуже.',
    },

    common: { loading: 'Загружаем…', close: 'Закрыть' },
    weekdays: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  },

  en: {
    appName: 'Vaqtida',
    tagline: 'A medication reminder that adapts to you',

    nav: { today: 'Today', week: 'Week', family: 'Family', why: 'Why us', data: 'Data' },

    hero: {
      badge: 'Medication adherence',
      title: 'The reminder adapts to you,\nnot the other way around',
      body:
        'Most trackers are abandoned by day two: they fire at the time you typed in once, long after real life moved on. Vaqtida watches when you actually take the dose and offers to move the reminder itself.',
      cta: "Today's list",
      ctaSecondary: 'Why us',
      stat1: 'No sign-up',
      stat2: 'Three languages',
      stat3: 'Family included',
    },

    today: {
      title: 'Today',
      progress: '{done} of {total} taken',
      empty: 'Nothing here yet. Add your first medication — that is enough to start.',
      take: 'Taken',
      undo: 'undo',
      takenAt: 'taken at {time}',
      streak: '{n} days in a row',
      streakNone: 'Starting today',
      allDone: 'All done for today',
      yourMeds: 'Your medications',
      remove: 'remove',
    },

    add: {
      title: 'Add a medication',
      name: 'Name',
      namePlaceholder: 'Magnesium B6',
      time: 'Time',
      note: 'Note — optional',
      notePlaceholder: 'after a meal',
      submit: 'Add',
      hint: 'You choose the name. "Morning ones" works fine — that is all the app needs.',
    },

    week: {
      title: 'Week',
      empty: 'Add a medication — a picture will appear here in a few days.',
      suggestTitle: 'Move the reminder?',
      suggestBody:
        'You take "{name}" at around {suggested}, but the reminder arrives at {current}. This is based on {n} doses.',
      suggestAction: 'Move to {time}',
      suggestNote: 'Your call — the app only shows.',
      caption: 'Each dot is one day. {n} of the last 7.',
      plan: 'plan {time}',
      suggested: 'suggested {time}',
      med: 'Medication',
      total: 'Total',
      legend: { taken: 'taken', missed: 'missed', pending: 'today' },
      tableCaption: 'Doses over the last 7 days',
    },

    family: {
      title: 'Family',
      lede:
        'The common case is not "I forgot" but "mum lives far away — did she take it?". A relative stays informed without extra phone calls.',
      enable: 'Notify a relative',
      nameLabel: 'Who keeps an eye out',
      namePlaceholder: 'Dilnoza (daughter)',
      delayLabel: 'Notify after',
      minutes: '{n} minutes',
      previewTitle: 'This is what they receive',
      previewTo: 'To: {name}',
      previewBody: "Today's {time} dose has not been marked yet. Probably just forgotten.",
      previewNote:
        'The message carries no medication name — only that a dose is unmarked. What you take stays your business.',
      save: 'Save',
      saved: 'Saved',
      off: 'Currently off. Turn it on and the message above goes out.',
    },

    why: {
      title: 'Why us',
      lede: 'There are many medication reminders. We do three things they do poorly.',
      points: [
        {
          title: 'The reminder adapts itself',
          body:
            'Ordinary trackers fire at a fixed time and keep firing there. We see the real time of each dose and offer to move the plan.',
        },
        {
          title: 'In Uzbek',
          body:
            'Major apps have no Uzbek. An app about medication should speak the native language — especially when an older person uses it.',
        },
        {
          title: 'Family included',
          body:
            'Connecting a relative is a core feature, not a paid add-on. For many families that is the whole reason to install it.',
        },
      ],
      tableTitle: 'The difference, briefly',
      colUs: 'Vaqtida',
      colThem: 'A typical tracker',
      rows: [
        ['Reminder time', 'Shifts with real behaviour', 'Set once'],
        ['Uzbek language', 'Primary', 'None'],
        ['Family oversight', 'Free', 'Usually paid'],
        ['Sign-up', 'Not required', 'Required'],
        ['What is stored', 'Name and time', 'Profile, diagnosis, analytics'],
      ],
      honest:
        'To be fair: the big apps have plenty we do not — drug databases, prescription scanning, clinician integration. We chose to carry one habit all the way through.',
    },

    data: {
      title: 'What we store',
      lede: 'Health data is delicate, so the list is short and complete.',
      items: [
        {
          t: 'The name you typed',
          d: 'Exactly the string you wrote. We do not match it against any drug reference or work out what it treats.',
        },
        {
          t: 'The reminder time and when you pressed "Taken"',
          d: 'That alone is what makes it possible to notice the plan drifting from life.',
        },
      ],
      dontTitle: 'What we do not store or do',
      dont: [
        'We do not ask for diagnosis, symptoms, age or gender',
        'We do not diagnose or advise on dosage — that is for a doctor',
        'No analytics, no sharing with third parties',
        'No account required: no email, no phone number',
      ],
      hint:
        'A medication name alone can say more about a person than they agreed to share. So the field is free text: "morning ones" works just as well.',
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
