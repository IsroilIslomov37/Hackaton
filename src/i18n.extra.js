/**
 * Translations for the sleep / rewards / billing / statistics surfaces.
 * Split from i18n.js purely to keep either file readable; both are merged
 * into one dictionary at import time.
 */
export const extra = {
  uz: {
    nav: { today: 'Bugun', sleep: 'Uyqu', shop: "Do'kon", stats: 'Statistika', care: "G'amxo'rlik", plus: 'Plus', why: 'Nega biz', settings: 'Sozlamalar' },

    natural: {
      title: "Tabiiy yordamchilar",
      items: [
        { t: "Moychechak choyi", d: "Tinchlantiruvchi ta'sirga ega, asablarni bo'shashtiradi." },
        { t: "Iliq sut", d: "Tarkibidagi triptofan melatonin ishlab chiqarishga yordam beradi." },
        { t: "Bodom", d: "Mushaklarni bo'shashtiruvchi magniy manbai." },
        { t: "Banan", d: "Kaliy va magniyga boy, uyquga ketishni osonlashtiradi." }
      ]
    },


    settings: {
      title: 'Sozlamalar',
      themeTitle: 'Ko‘rinish',
      themeNote: 'Tizim bo‘yicha yoki qo‘lda tanlang.',
      themes: { system: 'Tizim bo‘yicha', light: 'Yorug‘', dark: 'Qorong‘i' },
      langTitle: 'Til',
      dataTitle: "Ma'lumotlaringiz",
      dataNote:
        "Hammasi shu brauzerda saqlanadi. Server yo'q, hisob yo'q — ma'lumot hech qayerga yuborilmaydi.",
      export: 'Yuklab olish (JSON)',
      reset: 'Demo ma’lumotni tiklash',
      clear: "Hammasini o'chirish",
      clearConfirm: "Hamma yozuvlar o'chiriladi. Davom etamizmi?",
      cleared: "O'chirildi",
      restored: 'Tiklandi',
    },

    water: {
      title: 'Suv',
      goal: 'Maqsad {goal} ml',
      progress: '{total} / {goal} ml',
      remaining: 'Yana {n} ml',
      done: 'Bugungi maqsad bajarildi',
      custom: 'Boshqa miqdor',
      undo: 'oxirgisini olib tashlash',
    },

    sleep: {
      title: 'Uyqu rejimi',
      lede:
        "Uyqu — eng ko'p buziladigan va eng kam kuzatiladigan odat. Har kuni ikkita raqam kiriting, qolganini o'zimiz hisoblaymiz.",
      logTitle: 'Bugungi tunni belgilang',
      bedtime: 'Yotdim',
      wakeTime: 'Turdim',
      save: 'Saqlash',
      duration: 'Davomiylik',
      avg: "O'rtacha",
      onTarget: 'Me\'yorda',
      streak: 'Ketma-ket',
      streakDays: '{n} kun',
      typicalBedtime: 'Odatdagi yotish vaqti',
      target: "Me'yor 7–9 soat",
      nights: 'Oxirgi 7 tun',
      noData: 'Hali yozuv yo\'q. Birinchi tunni belgilang.',
      earned: '+{n} tanga',
      awards: {
        logged: 'tun belgilandi',
        onTarget: "me'yorda uxladingiz",
        consistent: 'vaqtida yotdingiz',
        streak7: '7 kunlik seriya',
        streak30: '30 kunlik seriya',
        streak365: '1 yillik seriya',
        purchase: 'xarid',
      },
      shortNight: 'qisqa',
      longNight: "uzoq",
    },

    habits: {
      title: 'Dorisiz odatlar',
      lede:
        "Uyquni yaxshilashning dorisiz yo'llari bor va ular ko'pincha birinchi navbatda sinaladi. Quyidagilar — turmush tarzi bo'yicha keng tarqalgan tavsiyalar, davolash usuli emas.",
      items: [
        { t: 'Har kuni bir xil vaqtda yoting', d: "Dam olish kunlari ham. Organizm vaqtga o'rganadi, uxlab qolish osonlashadi." },
        { t: 'Kofeinni tushdan keyin cheklang', d: "Kofein ta'siri bir necha soat saqlanadi. Kechki qahva uyquni sezdirmay siljitadi." },
        { t: 'Yotishdan oldin yorug\'likni kamaytiring', d: "Yorqin ekran va chiroq organizmga «hali kunduz» degan signal beradi." },
        { t: 'Xona salqin va qorong\'i bo\'lsin', d: "Issiq va yorug' xonada uyqu yuzaki bo'ladi." },
        { t: 'Kechqurun og\'ir ovqat va alkogoldan saqlaning', d: "Alkogol uxlatadi, lekin tunning ikkinchi yarmida uyquni buzadi." },
        { t: 'Kunduzi harakat qiling', d: "Jismoniy faollik uyquga yordam beradi — lekin yotishdan bir necha soat oldin tugating." },
      ],
      disclaimer:
        "Bu umumiy turmush tarzi tavsiyalari. Uyqu muammosi uzoq davom etsa yoki kasallik bilan bog'liq bo'lsa — shifokorga murojaat qiling. Vaqtida tashxis qo'ymaydi va dorini bekor qilishni taklif qilmaydi.",
    },

    shop: {
      title: "Do'kon",
      lede:
        "Tangalar rejimga amal qilganingiz uchun beriladi: tunni belgilasangiz, me'yorda uxlasangiz, vaqtida yotsangiz. Ularni shu yerda sarflaysiz.",
      balance: 'Hisobingiz',
      coins: 'tanga',
      buy: 'Olish',
      owned: 'Olingan',
      notEnough: 'Yetarli emas',
      need: 'yana {n} tanga',
      ledgerTitle: "Oxirgi harakatlar",
      empty: "Hali harakat yo'q",
      items: {
        '1-month-sub': { t: '1 oylik obuna', d: 'Vaqtida Plus uchun 1 oylik bepul obuna' },
        '3-month-sub': { t: '3 oylik obuna', d: 'Vaqtida Plus uchun 3 oylik bepul obuna' },
        '12-month-sub': { t: '1 yillik obuna', d: 'Vaqtida Plus uchun 1 yillik bepul obuna' },
        'fitness-watch': { t: 'Aqlli soat (Fitness Watch)', d: 'Uyqu va faollikni kuzatish uchun maxsus aqlli soat' },
      },
    },

    stats: {
      title: 'Statistika',
      publishedTitle: 'Dunyoda uyqu holati',
      publishedNote: "Quyidagi raqamlar ochiq manbalardan olingan va har birida manba ko'rsatilgan. Bular Vaqtida foydalanuvchilari o'lchovi emas.",
      source: 'Manba',
      scope: 'Qamrov',
      projectionTitle: "Platformadan foydalanish nima beradi",
      projectionNote: 'Bu — o\'lchangan natija emas, model.',
      projectionDisclaimer:
        "Bu tasvir — model, o'lchangan natija emas. Vaqtida'da hali foydalanuvchilar guruhi yo'q; egri chiziqlar biz tekshirmoqchi bo'lgan farazni ko'rsatadi, kuzatilgan natijani emas.",
      projectionAssumption:
        "Faraz: har kuni tunni belgilash va yotish vaqtini barqarorlashtirishga undash sakkiz hafta ichida o'rtacha foydalanuvchini haftasiga 4 tadan 6 ta me'yordagi tunga olib chiqadi.",
      unit: "haftasiga me'yordagi tunlar",
      withApp: 'Vaqtida bilan',
      without: 'Vaqtidasiz',
      week: '{n}-hafta',
      yourTitle: 'Sizning ma\'lumotingiz',
      yourNights: 'Belgilangan tunlar',
      yourOnTarget: "Me'yordagi tunlar",
      yourAvg: "O'rtacha uyqu",
      notEnough: "Xulosa chiqarish uchun ma'lumot kam. Yana bir necha tunni belgilang.",
      figures: {
        'adults-short-sleep': {
          note: "kattalarning taxminan uchdan biri 7 soatdan kam uxlaydi",
          scope: 'AQSh kattalari',
        },
        'recommended-hours': {
          note: 'bir kechada tavsiya etiladigan uyqu davomiyligi',
          scope: '18–60 yosh',
        },
        'teen-short-sleep': {
          note: "o'quv kunlari tavsiya etilgandan kam uxlaydi",
          scope: "AQSh o'rta maktab o'quvchilari",
        },
      },
    },

    care: {
      doctorTitle: 'Shifokor maslahati',
      doctorLede:
        "Rejani o'zgartirish yoki uyqu muammosi uzoq davom etsa — buni odam hal qilishi kerak, ilova emas.",
      doctorSoon: 'Ishlab chiqilmoqda',
      doctorBody:
        "Rejalashtirilgan imkoniyat: birinchi qabul bepul — hamkor klinikalarimizning shifokorlari bilan maslahat va dastlabki tekshiruv. Hozircha bu funksiya ulanmagan: bizda hali shifokorlar tarmog'i yo'q, shuning uchun buni haqiqiy xizmat sifatida taqdim etmaymiz.",
      doctorCta: "Ishga tushganda xabar bering",
      doctorNote:
        "Shoshilinch holatda ilovani kutmang — tez yordamga murojaat qiling.",
    },

    plus: {
      title: 'Vaqtida Plus',
      trialActive: 'Sinov davri: yana {n} kun',
      trialOver: 'Sinov davri tugadi',
      lede: "Birinchi hafta to'liq bepul, karta so'ralmaydi.",
      monthly: 'Oylik',
      yearly: 'Yillik',
      perMonth: '${n} / oy',
      perYear: '${n} / yil',
      insteadOf: '${n} o\'rniga',
      save: '${n} tejaysiz',
      choose: 'Tanlash',
      selected: 'Tanlandi',
      freeTitle: 'Bepul',
      plusTitle: 'Plus',
      free: ['Uyqu kuzatuvi', '7 kunlik tarix', 'Asosiy eslatmalar', 'Tangalar va do\'kon'],
      paid: ['Cheksiz tarix', 'Kengaytirilgan tahlil', 'Oylik hisobot', 'Oila uchun qo\'shimcha joylar', 'Barcha mavzular'],
      note:
        "To'lov tizimi hali ulanmagan — bu yerda karta ma'lumotlari so'ralmaydi. Tanlov faqat qaysi reja kerakligini eslab qoladi.",
    },
  },

  ru: {
    nav: { today: 'Сегодня', sleep: 'Сон', shop: 'Магазин', stats: 'Статистика', care: 'Забота', plus: 'Plus', why: 'Почему мы', settings: 'Настройки' },

    natural: {
      title: "Природные помощники",
      items: [
        { t: "Ромашковый чай", d: "Обладает успокаивающим эффектом, расслабляет нервы." },
        { t: "Тёплое молоко", d: "Содержит триптофан, помогающий вырабатывать мелатонин." },
        { t: "Миндаль", d: "Источник магния, расслабляющего мышцы." },
        { t: "Бананы", d: "Богаты калием и магнием, облегчают засыпание." }
      ]
    },

    settings: {
      title: 'Настройки',
      themeTitle: 'Оформление',
      themeNote: 'По системе или вручную.',
      themes: { system: 'Как в системе', light: 'Светлое', dark: 'Тёмное' },
      langTitle: 'Язык',
      dataTitle: 'Ваши данные',
      dataNote:
        'Всё хранится в этом браузере. Сервера нет, аккаунта нет — данные никуда не уходят.',
      export: 'Скачать (JSON)',
      reset: 'Восстановить демо-данные',
      clear: 'Удалить всё',
      clearConfirm: 'Все записи будут удалены. Продолжить?',
      cleared: 'Удалено',
      restored: 'Восстановлено',
    },

    water: {
      title: 'Вода',
      goal: 'Цель {goal} мл',
      progress: '{total} / {goal} мл',
      remaining: 'Ещё {n} мл',
      done: 'Цель на сегодня выполнена',
      custom: 'Другое количество',
      undo: 'убрать последнее',
    },

    sleep: {
      title: 'Режим сна',
      lede:
        'Сон — самая нарушаемая и меньше всего отслеживаемая привычка. Вводите два числа в день, остальное посчитаем сами.',
      logTitle: 'Отметьте сегодняшнюю ночь',
      bedtime: 'Лёг',
      wakeTime: 'Встал',
      save: 'Сохранить',
      duration: 'Длительность',
      avg: 'В среднем',
      onTarget: 'В норме',
      streak: 'Подряд',
      streakDays: '{n} дней',
      typicalBedtime: 'Обычное время отбоя',
      target: 'Норма 7–9 часов',
      nights: 'Последние 7 ночей',
      noData: 'Записей пока нет. Отметьте первую ночь.',
      earned: '+{n} монет',
      awards: {
        logged: 'ночь отмечена',
        onTarget: 'выспались',
        consistent: 'легли вовремя',
        streak7: 'серия 7 дней',
        streak30: 'серия 30 дней',
        streak365: 'серия 1 год',
        purchase: 'покупка',
      },
      shortNight: 'мало',
      longNight: 'много',
    },

    habits: {
      title: 'Привычки без лекарств',
      lede:
        'Сон можно наладить без таблеток, и обычно начинают именно с этого. Ниже — распространённые рекомендации по образу жизни, а не метод лечения.',
      items: [
        { t: 'Ложитесь в одно и то же время', d: 'И в выходные тоже. Организм привыкает к ритму, засыпать становится легче.' },
        { t: 'Ограничьте кофеин после обеда', d: 'Действие кофеина держится несколько часов. Вечерний кофе незаметно сдвигает сон.' },
        { t: 'Приглушайте свет перед сном', d: 'Яркий экран и лампы сообщают организму, что сейчас день.' },
        { t: 'Прохладная и тёмная комната', d: 'В душном и светлом помещении сон становится поверхностным.' },
        { t: 'Не есть тяжёлое и не пить алкоголь на ночь', d: 'Алкоголь усыпляет, но разрушает вторую половину ночи.' },
        { t: 'Двигайтесь днём', d: 'Физическая активность помогает сну — но закончите за несколько часов до отбоя.' },
      ],
      disclaimer:
        'Это общие рекомендации по образу жизни. Если проблемы со сном длятся долго или связаны с болезнью — обратитесь к врачу. Vaqtida не ставит диагнозов и не предлагает отменять назначенные лекарства.',
    },

    shop: {
      title: 'Магазин',
      lede:
        'Монеты начисляются за соблюдение режима: отметили ночь, выспались, легли вовремя. Здесь их можно потратить.',
      balance: 'На счету',
      coins: 'монет',
      buy: 'Взять',
      owned: 'Куплено',
      notEnough: 'Не хватает',
      need: 'ещё {n} монет',
      ledgerTitle: 'Последние начисления',
      empty: 'Пока пусто',
      items: {
        '1-month-sub': { t: '1 месяц подписки', d: 'Бесплатная подписка на 1 месяц на Vaqtida Plus' },
        '3-month-sub': { t: '3 месяца подписки', d: 'Бесплатная подписка на 3 месяца на Vaqtida Plus' },
        '12-month-sub': { t: '1 год подписки', d: 'Бесплатная подписка на 1 год на Vaqtida Plus' },
        'fitness-watch': { t: 'Умные часы (Fitness Watch)', d: 'Специальные умные часы для отслеживания сна и активности' },
      },
    },

    stats: {
      title: 'Статистика',
      publishedTitle: 'Как обстоят дела со сном',
      publishedNote: 'Цифры ниже взяты из открытых источников, у каждой указан источник. Это не замеры пользователей Vaqtida.',
      source: 'Источник',
      scope: 'Охват',
      projectionTitle: 'Что даёт использование платформы',
      projectionNote: 'Это модель, а не измеренный результат.',
      projectionDisclaimer:
        'Это модельная иллюстрация, а не измеренный результат. У Vaqtida пока нет когорты пользователей; кривые показывают гипотезу, которую мы собираемся проверить, а не наблюдаемый факт.',
      projectionAssumption:
        'Допущение: ежедневная отметка ночи и подсказка о стабильном отбое за восемь недель переводят среднего пользователя с 4 на 6 ночей в норме в неделю.',
      unit: 'ночей в норме за неделю',
      withApp: 'С Vaqtida',
      without: 'Без Vaqtida',
      week: '{n}-я неделя',
      yourTitle: 'Ваши данные',
      yourNights: 'Отмечено ночей',
      yourOnTarget: 'Ночей в норме',
      yourAvg: 'Средний сон',
      notEnough: 'Данных мало для выводов. Отметьте ещё несколько ночей.',
      figures: {
        'adults-short-sleep': {
          note: 'примерно каждый третий взрослый спит меньше 7 часов',
          scope: 'взрослые США',
        },
        'recommended-hours': {
          note: 'рекомендуемая продолжительность сна за ночь',
          scope: '18–60 лет',
        },
        'teen-short-sleep': {
          note: 'спят меньше рекомендованного в учебные дни',
          scope: 'старшеклассники США',
        },
      },
    },

    care: {
      doctorTitle: 'Консультация врача',
      doctorLede:
        'Менять схему приёма или разбираться с затяжной бессонницей должен человек, а не приложение.',
      doctorSoon: 'В разработке',
      doctorBody:
        'Запланированная возможность: первый приём бесплатно — консультация и первичный осмотр у врачей клиник-партнёров. Сейчас функция не подключена: сети врачей у нас пока нет, поэтому мы не выдаём это за работающую услугу.',
      doctorCta: 'Сообщить о запуске',
      doctorNote: 'В неотложной ситуации не ждите приложение — вызывайте скорую.',
    },

    plus: {
      title: 'Vaqtida Plus',
      trialActive: 'Пробный период: ещё {n} дней',
      trialOver: 'Пробный период закончился',
      lede: 'Первая неделя полностью бесплатно, карта не запрашивается.',
      monthly: 'Помесячно',
      yearly: 'На год',
      perMonth: '${n} / мес',
      perYear: '${n} / год',
      insteadOf: 'вместо ${n}',
      save: 'экономия ${n}',
      choose: 'Выбрать',
      selected: 'Выбрано',
      freeTitle: 'Бесплатно',
      plusTitle: 'Plus',
      free: ['Трекер сна', 'История за 7 дней', 'Базовые напоминания', 'Монеты и магазин'],
      paid: ['История без ограничений', 'Расширенный анализ', 'Месячный отчёт', 'Дополнительные места для семьи', 'Все темы'],
      note:
        'Платёжная система пока не подключена — данные карты здесь не запрашиваются. Выбор только запоминает, какой план нужен.',
    },
  },

  en: {
    nav: { today: 'Today', sleep: 'Sleep', shop: 'Shop', stats: 'Statistics', care: 'Care', plus: 'Plus', why: 'Why us', settings: 'Settings' },

    natural: {
      title: "Natural helpers",
      items: [
        { t: "Chamomile tea", d: "Has a calming effect, relaxes nerves." },
        { t: "Warm milk", d: "Contains tryptophan, which helps produce melatonin." },
        { t: "Almonds", d: "Source of magnesium, which relaxes muscles." },
        { t: "Bananas", d: "Rich in potassium and magnesium, makes falling asleep easier." }
      ]
    },

    settings: {
      title: 'Settings',
      themeTitle: 'Appearance',
      themeNote: 'Follow the system, or pick one.',
      themes: { system: 'System', light: 'Light', dark: 'Dark' },
      langTitle: 'Language',
      dataTitle: 'Your data',
      dataNote:
        'Everything is stored in this browser. No server, no account — nothing is sent anywhere.',
      export: 'Download (JSON)',
      reset: 'Restore demo data',
      clear: 'Delete everything',
      clearConfirm: 'All entries will be deleted. Continue?',
      cleared: 'Deleted',
      restored: 'Restored',
    },

    water: {
      title: 'Water',
      goal: 'Goal {goal} ml',
      progress: '{total} / {goal} ml',
      remaining: '{n} ml to go',
      done: "Today's goal reached",
      custom: 'Custom amount',
      undo: 'remove last',
    },

    sleep: {
      title: 'Sleep schedule',
      lede:
        'Sleep is the most broken and least tracked habit. Enter two numbers a day; we work out the rest.',
      logTitle: "Log tonight",
      bedtime: 'Went to bed',
      wakeTime: 'Woke up',
      save: 'Save',
      duration: 'Duration',
      avg: 'Average',
      onTarget: 'On target',
      streak: 'Streak',
      streakDays: '{n} days',
      typicalBedtime: 'Usual bedtime',
      target: 'Target 7–9 hours',
      nights: 'Last 7 nights',
      noData: 'No entries yet. Log your first night.',
      earned: '+{n} coins',
      awards: {
        logged: 'night logged',
        onTarget: 'slept on target',
        consistent: 'went to bed on time',
        streak7: '7-day streak',
        streak30: '30-day streak',
        streak365: '1-year streak',
        purchase: 'purchase',
      },
      shortNight: 'short',
      longNight: 'long',
    },

    habits: {
      title: 'Habits, not pills',
      lede:
        'Sleep often improves without medication, and that is usually where people start. These are widely published lifestyle suggestions, not a treatment.',
      items: [
        { t: 'Go to bed at the same time', d: 'Weekends included. The body learns the rhythm and falling asleep gets easier.' },
        { t: 'Limit caffeine after midday', d: 'Caffeine lingers for hours. An evening coffee quietly pushes sleep later.' },
        { t: 'Dim the light before bed', d: 'Bright screens and lamps tell the body it is still daytime.' },
        { t: 'Keep the room cool and dark', d: 'A warm, bright room makes sleep shallow.' },
        { t: 'Avoid heavy food and alcohol late', d: 'Alcohol brings sleep on, then breaks the second half of the night.' },
        { t: 'Move during the day', d: 'Activity helps sleep — but finish a few hours before bed.' },
      ],
      disclaimer:
        'These are general lifestyle suggestions. If sleep problems persist or relate to a medical condition, see a doctor. Vaqtida does not diagnose and never suggests stopping prescribed medication.',
    },

    shop: {
      title: 'Shop',
      lede:
        'Coins come from keeping the schedule: logging the night, sleeping on target, going to bed on time. Spend them here.',
      balance: 'Balance',
      coins: 'coins',
      buy: 'Get',
      owned: 'Owned',
      notEnough: 'Not enough',
      need: '{n} coins short',
      ledgerTitle: 'Recent activity',
      empty: 'Nothing yet',
      items: {
        '1-month-sub': { t: '1-month subscription', d: '1 month of free Vaqtida Plus subscription' },
        '3-month-sub': { t: '3-month subscription', d: '3 months of free Vaqtida Plus subscription' },
        '12-month-sub': { t: '1-year subscription', d: '1 year of free Vaqtida Plus subscription' },
        'fitness-watch': { t: 'Fitness Watch', d: 'Special smart watch to track sleep and activity' },
      },
    },

    stats: {
      title: 'Statistics',
      publishedTitle: 'How sleep looks in general',
      publishedNote: 'The figures below come from public sources, each cited. They are not measurements of Vaqtida users.',
      source: 'Source',
      scope: 'Scope',
      projectionTitle: 'What using the platform is meant to do',
      projectionNote: 'This is a model, not a measured result.',
      projectionDisclaimer:
        'Modelled illustration, not measured outcomes. Vaqtida has no user cohort yet; these curves show the assumption we intend to test, not a result we have observed.',
      projectionAssumption:
        'Assumes daily logging plus a nudge toward a consistent bedtime moves an average user from 4 to 6 on-target nights per week over eight weeks.',
      unit: 'on-target nights per week',
      withApp: 'With Vaqtida',
      without: 'Without Vaqtida',
      week: 'Week {n}',
      yourTitle: 'Your own data',
      yourNights: 'Nights logged',
      yourOnTarget: 'Nights on target',
      yourAvg: 'Average sleep',
      notEnough: 'Not enough data to draw conclusions. Log a few more nights.',
      figures: {
        'adults-short-sleep': {
          note: 'roughly one in three adults sleep less than 7 hours',
          scope: 'US adults',
        },
        'recommended-hours': {
          note: 'recommended nightly sleep duration',
          scope: 'ages 18–60',
        },
        'teen-short-sleep': {
          note: 'sleep less than recommended on school nights',
          scope: 'US high-school students',
        },
      },
    },

    care: {
      doctorTitle: 'Doctor consultation',
      doctorLede:
        'Changing a regimen or dealing with long-running insomnia is a job for a person, not an app.',
      doctorSoon: 'In development',
      doctorBody:
        'Planned capability: a free first appointment — consultation and initial check-up with doctors at partner clinics. It is not connected yet: we have no clinician network, so we do not present this as a working service.',
      doctorCta: 'Tell me when it launches',
      doctorNote: 'In an emergency do not wait for an app — call emergency services.',
    },

    plus: {
      title: 'Vaqtida Plus',
      trialActive: 'Trial: {n} days left',
      trialOver: 'Trial has ended',
      lede: 'The first week is entirely free, no card asked for.',
      monthly: 'Monthly',
      yearly: 'Yearly',
      perMonth: '${n} / mo',
      perYear: '${n} / yr',
      insteadOf: 'instead of ${n}',
      save: 'save ${n}',
      choose: 'Choose',
      selected: 'Selected',
      freeTitle: 'Free',
      plusTitle: 'Plus',
      free: ['Sleep tracking', '7-day history', 'Basic reminders', 'Coins and shop'],
      paid: ['Unlimited history', 'Deeper insights', 'Monthly report', 'Extra family seats', 'All themes'],
      note:
        'No payment provider is wired up — no card details are collected here. Choosing a plan only records which one you want.',
    },
  },
}
