const localized = (en, ru, uk) => ({ en, ru, uk });

const technologyIcons = {
  'TypeScript': 'devicon-typescript-plain colored',
  'JavaScript': 'devicon-javascript-plain colored',
  'React': 'devicon-react-original colored',
  'Next.js': 'devicon-nextjs-plain',
  'Node.js': 'devicon-nodejs-plain colored',
  'NestJS': 'devicon-nestjs-original colored',
  'Fastify': 'devicon-fastify-plain',
  'Express': 'devicon-express-original',
  'Vite': 'devicon-vitejs-plain colored',
  'Tailwind CSS': 'devicon-tailwindcss-original colored',
  'PostgreSQL': 'devicon-postgresql-plain colored',
  'Prisma': 'devicon-prisma-original',
  'Redis': 'devicon-redis-plain colored',
  'Docker': 'devicon-docker-plain colored',
  'Nginx': 'devicon-nginx-original colored',
  'Telegram API': { img: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/telegram.svg', alt: 'Telegram logo' },
  'Swift': 'devicon-swift-plain colored',
  'AppKit': 'devicon-apple-original',
  'Tauri': 'devicon-tauri-plain colored',
  'Svelte': 'devicon-svelte-plain colored',
  'ffmpeg': { img: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/ffmpeg.svg', alt: 'FFmpeg logo' },
  '.NET': 'devicon-dotnetcore-plain colored',
  'ASP.NET Core': 'devicon-dotnetcore-plain colored',
  'SQLite': 'devicon-sqlite-plain colored',
  'C#': { img: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/csharp.svg', alt: 'C# logo' },
  'C++': 'devicon-cplusplus-plain colored',
  '.NET 8': 'devicon-dotnetcore-plain colored',
  'Google OAuth': { img: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/google.svg', alt: 'Google logo' }
};

const projects = {
  taskhunt: {
    title: 'TaskHunt', type: 'MARKETPLACE', year: '2026', image: 'assets/taskhunt-og.jpg', visualClass: 'taskhunt',
    liveUrl: 'https://taskhunt.lol', repoUrl: 'https://github.com/aferapokitaysky/taskhuntweb', next: 'sho-events',
    summary: localized('Clients and freelancers manage orders, milestones, file handoff, chat and NOWPayments escrow in one place. The platform also includes payment tracking and tools for handling disputes.', 'Фриланс-платформа, где заказчик и фрилансер работают в одном потоке: заказы, этапы, чат и крипто-эскроу через NOWPayments.', 'Фриланс-платформа, де замовник і фрилансер працюють в одному потоці: замовлення, етапи, чат і крипто-ескроу через NOWPayments.'),
    role: localized('Full-stack: client, API, data and deployment', 'Full-stack: клиент, API, данные и деплой', 'Full-stack: клієнт, API, дані та деплой'),
    scope: localized('Web app / admin / payment flow', 'Веб-приложение / админка / платежи', 'Веб-застосунок / адмінка / платежі'),
    status: localized('Public project', 'Публичный проект', 'Публічний проєкт'),
    problemTitle: localized('Keep the work process and money state understandable for both sides.', 'Сделать процесс работы и состояние денег понятными обеим сторонам.', 'Зробити процес роботи та стан грошей зрозумілими для обох сторін.'),
    problemBody: localized('A client creates an order, a freelancer bids, and both need one place for milestones, files, chat, invoices and acceptance. The admin needs role-based access, dispute tools and a separate way to flag risky orders and users.', 'Заказчик создаёт заказ, исполнитель откликается, а дальше обоим нужен один понятный поток: этапы, файлы, чат, инвойсы и приёмка. Администратору нужны разграничение прав, инструменты для споров и отдельный механизм для выявления подозрительных заказов и пользователей.', 'Замовник створює замовлення, виконавець відгукується, а далі обом потрібен один зрозумілий потік: етапи, файли, чат, інвойси та приймання. Адміністратору потрібні розмежування прав, інструменти для спорів і окремий механізм для виявлення підозрілих замовлень і користувачів.'),
    built: [
      localized('Google, GitHub and Apple OAuth alongside email sign-up, with role selection and an onboarding questionnaire.', 'Вход через Google, GitHub и Apple вместе с регистрацией по email, выбором роли и анкетой при онбординге.', 'Вхід через Google, GitHub та Apple разом із реєстрацією по email, вибором ролі та анкетою під час онбордингу.'),
      localized('Orders, bids, milestones, work submission, reviews and disputes, plus catalog search and matching.', 'Заказы, отклики, этапы, сдача работы, отзывы и споры, а также каталог, поиск и подбор заказов.', 'Замовлення, відгуки, етапи, здача роботи, оцінки та спори, а також каталог, пошук і підбір замовлень.'),
      localized('WebSocket order chat with automatic invoice and receipt cards.', 'Чат заказа по WebSocket с автоматическими карточками инвойсов и чеков.', 'Чат замовлення через WebSocket з автоматичними картками інвойсів і чеків.'),
      localized('A double-entry wallet ledger with escrow lock, release and refund through NOWPayments.', 'Учёт баланса на основе двойной записи и сценарии блокировки, выплаты и возврата эскроу через NOWPayments.', 'Облік балансу на основі подвійного запису та сценарії блокування, виплати й повернення ескроу через NOWPayments.'),
      localized('Admin RBAC, configurable commissions, feature flags and support tickets with their own chat.', 'RBAC в админке, настраиваемые комиссии, feature flags и тикеты поддержки со своим чатом.', 'RBAC в адмінці, налаштовувані комісії, feature flags і тікети підтримки з власним чатом.')
    ],
    tech: ['TypeScript', 'React', 'Next.js', 'Node.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Docker'],
    notes: [
      { label: 'BACKEND', title: localized('Money logic stays together', 'Денежная логика собрана вместе', 'Грошова логіка зібрана разом'), body: localized('Transactions and core business rules live in the main NestJS monolith; notifications and fraud scoring run as separate event-driven workers.', 'Транзакции и основные бизнес-правила находятся в главном NestJS-монолите; уведомления и риск-скоринг выполняются отдельными событийными воркерами.', 'Транзакції та основні бізнес-правила знаходяться в головному NestJS-моноліті; сповіщення та фрод-скоринг виконуються окремими подієвими воркерами.') },
      { label: 'DATA', title: localized('Ledger before balance', 'Сначала журнал, потом баланс', 'Спочатку журнал, потім баланс'), body: localized('Balance changes are recorded as ledger entries so payment history can be checked instead of inferred from one number.', 'Изменения баланса записываются отдельными проводками, поэтому историю платежей можно проверить, а не восстанавливать по одному числу.', 'Зміни балансу записуються окремими проводками, тому історію платежів можна перевірити, а не відновлювати за одним числом.') },
      { label: 'SECURITY', title: localized('Uploads are scanned before they land', 'Загруженные файлы проверяются заранее', 'Завантажені файли перевіряються заздалегідь'), body: localized('Files go to S3-compatible storage through a ClamAV antivirus scan, and every payment route sits behind role-based access checks.', 'Файлы попадают в S3-совместимое хранилище через антивирусную проверку ClamAV, а каждый платёжный маршрут закрыт проверкой прав по ролям.', 'Файли потрапляють у S3-сумісне сховище через антивірусну перевірку ClamAV, а кожен платіжний маршрут закритий перевіркою прав за ролями.') }
    ]
  },
  'sho-events': {
    title: 'SHO Events', type: 'EVENT WEBSITE', year: '2026', image: 'assets/shoeven-og.jpg', visualClass: 'sho',
    liveUrl: 'https://shoevents.org', repoUrl: 'https://github.com/aferapokitaysky/sho-events', next: 'anonymous-creo',
    summary: localized('A three-language website for a Bratislava event agency. It has separate pages for services and event formats, plus a contact API that delivers enquiries to the team.', 'Мультиязычный сайт премиального event-агентства с собственным набором SVG-иконок и небольшим API для доставки заявок.', 'Багатомовний сайт преміального event-агентства з власним набором SVG-іконок і невеликим API для доставки заявок.'),
    role: localized('Frontend, forms API and deployment', 'Фронтенд, API форм и деплой', 'Фронтенд, API форм і деплой'),
    scope: localized('Website / lead delivery / i18n', 'Сайт / доставка заявок / локализация', 'Сайт / доставка заявок / локалізація'),
    status: localized('Live website', 'Сайт запущен', 'Сайт запущено'),
    problemTitle: localized('Present different event formats without turning the website into a generic catalogue.', 'Показать разные форматы событий и не превратить сайт в обычный каталог.', 'Показати різні формати подій і не перетворити сайт на звичайний каталог.'),
    problemBody: localized('The website needed separate pages, three languages and an editorial, custom-built visual style, while the contact flow had to stay short and reliable on mobile.', 'Сайту нужны были отдельные страницы, три языка и авторский, нешаблонный визуальный стиль, а форма заявки должна была оставаться короткой и надёжной на мобильных устройствах.', 'Сайту потрібні були окремі сторінки, три мови та авторський, нешаблонний візуальний стиль, а форма заявки мала залишатися короткою і надійною на мобільних пристроях.'),
    built: [
      localized('A React single-page app for services, formats, partners and contacts, with a custom SVG icon set and Framer Motion transitions instead of a UI kit.', 'React SPA для услуг, форматов, партнёров и контактов с собственным набором SVG-иконок и переходами на Framer Motion вместо готового UI-кита.', 'React SPA для послуг, форматів, партнерів і контактів із власним набором SVG-іконок і переходами на Framer Motion замість готового UI-кіту.'),
      localized('Typed content for Russian, English and Slovak, sharing one interface so no text can be missed for a language.', 'Типизированный контент на русском, английском и словацком в рамках одного интерфейса, из-за чего ни один текст не может быть пропущен для языка.', 'Типізований контент російською, англійською та словацькою в межах одного інтерфейсу, через що жоден текст не може бути пропущений для мови.'),
      localized('Express endpoints with validation and rate limiting (20 requests per 15 minutes) for the contact and partner forms.', 'Express-эндпоинты с валидацией и rate limit (20 запросов за 15 минут) для форм заявки и партнёрства.', 'Express-ендпоінти з валідацією та rate limit (20 запитів за 15 хвилин) для форм заявки та партнерства.'),
      localized('Structured Telegram notifications for every submission, plus a token-protected endpoint to review stored requests.', 'Структурированные Telegram-уведомления по каждой заявке и защищённый токеном эндпоинт для просмотра сохранённых заявок.', 'Структуровані Telegram-сповіщення про кожну заявку та захищений токеном ендпоінт для перегляду збережених заявок.')
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Express', 'Tailwind CSS', 'Telegram API'],
    notes: [
      { label: 'CONTENT', title: localized('Text is separated from components', 'Тексты отделены от компонентов', 'Тексти відокремлені від компонентів'), body: localized('Each language has its own typed content file that implements one shared interface, so page components hold no translation conditions.', 'Для каждого языка есть отдельный типизированный файл, реализующий общий интерфейс, поэтому в компонентах страниц нет условий для переводов.', 'Для кожної мови є окремий типізований файл, що реалізує спільний інтерфейс, тому в компонентах сторінок немає умов для перекладів.') },
      { label: 'FORMS', title: localized('The lead path stays small', 'Короткий путь заявки', 'Шлях заявки залишається коротким'), body: localized('The server validates and trims the fields, rate-limits repeated requests and sends one structured Telegram message without blocking the response.', 'Сервер проверяет и очищает поля, ограничивает повторные запросы и отправляет одно структурированное сообщение в Telegram, не блокируя ответ клиенту.', 'Сервер перевіряє й очищає поля, обмежує повторні запити та надсилає одне структуроване повідомлення в Telegram, не блокуючи відповідь клієнту.') },
      { label: 'UI', title: localized('Motion supports the content', 'Анимация поддерживает контент', 'Анімація підтримує контент'), body: localized('Framer Motion transitions and a custom icon library carry the design, while forms and navigation stay conventional and keyboard accessible.', 'Переходы на Framer Motion и собственная библиотека иконок несут дизайн, а формы и навигация остаются привычными и доступны с клавиатуры.', 'Переходи на Framer Motion і власна бібліотека іконок несуть дизайн, а форми та навігація залишаються звичними й доступні з клавіатури.') }
    ]
  },
  'anonymous-creo': {
    title: 'Anonymous Creo', type: 'TELEGRAM MINI APP', year: 'PRIVATE', image: 'assets/anoncreo-logo.png', visualClass: 'creo',
    liveUrl: 'https://t.me/anoncreo_bot', repoUrl: null, next: 'slate-capital',
    summary: localized('A Telegram Mini App for ordering advertising images and short videos. Customers place a brief, pay from their balance and follow the job; managers work from a separate order queue.', 'Telegram Mini App для продакшена рекламных креативов под арбитраж трафика — заказ, оплата и выдача материалов в одном боте.', 'Telegram Mini App, який виробляє рекламні креативи на замовлення для команд арбітражу трафіку — замовлення, оплата та видача матеріалів в одному боті.'),
    role: localized('Full-stack Mini App development', 'Full-stack разработка Mini App', 'Full-stack розробка Mini App'),
    scope: localized('Telegram / creative orders / admin', 'Telegram / заказы на креативы / админка', 'Telegram / замовлення на креативи / адмінка'),
    status: localized('Live Telegram bot', 'Работает в Telegram', 'Працює в Telegram'),
    problemTitle: localized('Turn one-off creative requests into a repeatable ordering flow inside Telegram.', 'Превратить разовые запросы на креативы в повторяемый процесс заказа внутри Telegram.', 'Перетворити разові запити на креативи на повторюваний процес замовлення всередині Telegram.'),
    problemBody: localized('Arbitrage teams need a steady stream of fresh ad images and short videos without emailing a studio back and forth. The whole flow had to live inside Telegram — place an order, pay from balance, track status and download the result — while managers needed their own view of the order queue, balances and referrals.', 'Командам арбитража нужен постоянный поток свежих рекламных картинок и коротких видео без переписки со студией по почте. Весь процесс должен был жить внутри Telegram — оформить заказ, оплатить с баланса, отследить статус и скачать результат, — а менеджерам требовался отдельный вид на очередь заказов, балансы и рефералов.', 'Командам арбітражу потрібен постійний потік свіжих рекламних картинок і коротких відео без листування зі студією поштою. Весь процес мав жити всередині Telegram — оформити замовлення, оплатити з балансу, відстежити статус і завантажити результат, — а менеджерам був потрібен окремий вигляд черги замовлень, балансів і рефералів.'),
    built: [
      localized('Telegram-native onboarding via Telegraf, with client and manager roles split from the first session.', 'Онбординг прямо в Telegram через Telegraf с разделением ролей клиента и менеджера с первой сессии.', 'Онбординг прямо в Telegram через Telegraf з розділенням ролей клієнта та менеджера з першої сесії.'),
      localized('An order flow for ad creatives — brief, format and quantity — paid from the in-app balance before work starts.', 'Оформление заказа на креативы — бриф, формат и количество — с оплатой с баланса приложения до начала работы.', 'Оформлення замовлення на креативи — бриф, формат і кількість — з оплатою з балансу застосунку до початку роботи.'),
      localized('A background ffmpeg pipeline that renders and packages the finished creatives, with live job status in the Mini App.', 'Фоновый пайплайн на ffmpeg, который собирает и упаковывает готовые креативы, со статусом задачи прямо в Mini App.', 'Фоновий пайплайн на ffmpeg, який збирає та пакує готові креативи, зі статусом задачі прямо в Mini App.'),
      localized('A referral program with attributed sign-ups and balance payouts.', 'Реферальная программа с привязкой регистраций и выплатами на баланс.', 'Реферальна програма з прив’язкою реєстрацій і виплатами на баланс.'),
      localized('A separate manager view of the order queue, balances and uploaded media.', 'Отдельный интерфейс менеджера для очереди заказов, балансов и загруженных материалов.', 'Окремий інтерфейс менеджера для черги замовлень, балансів і завантажених матеріалів.')
    ],
    tech: ['TypeScript', 'Fastify', 'PostgreSQL', 'Prisma', 'Redis', 'Telegram API', 'ffmpeg', 'Docker'],
    notes: [
      { label: 'ACCESS', title: localized('Telegram is the entry point', 'Telegram — точка входа', 'Telegram — точка входу'), body: localized('The Mini App uses Telegram identity via Telegraf for the first session and maps it to internal roles and permissions.', 'Mini App использует Telegram-профиль через Telegraf при первом входе и связывает его с внутренними ролями и правами.', 'Mini App використовує Telegram-профіль через Telegraf при першому вході та пов’язує його з внутрішніми ролями й правами.') },
      { label: 'JOBS', title: localized('Media work does not block requests', 'Медиа не блокирует запросы', 'Медіа не блокує запити'), body: localized('Long media operations run in the background while the API returns a job state to the interface.', 'Долгие операции с файлами выполняются в фоне, а API возвращает интерфейсу состояние задачи.', 'Довгі операції з файлами виконуються у фоні, а API повертає інтерфейсу стан задачі.') },
      { label: 'PRODUCT', title: localized('The bot itself is public', 'Сам бот публичный', 'Сам бот публічний'), body: localized('Anonymous Creo runs live as @anoncreo_bot on Telegram — the source and admin screens stay private, but the ordering flow described here is exactly what real users go through.', 'Anonymous Creo работает как @anoncreo_bot в Telegram — исходный код и экраны админки закрыты, а описанный здесь процесс заказа — именно то, через что проходят реальные пользователи.', 'Anonymous Creo працює як @anoncreo_bot у Telegram — вихідний код і екрани адмінки закриті, а описаний тут процес замовлення — саме те, через що проходять реальні користувачі.') }
    ]
  },
  'slate-capital': {
    title: 'Slate Capital', type: 'FINANCE WEBSITE', year: '2026', image: 'assets/slate-og.png', visualClass: 'slate',
    liveUrl: 'https://slate-capital.com', repoUrl: 'https://github.com/aferapokitaysky/slate-capital-site', next: 'player',
    summary: localized('A bilingual trading-education website with an admin for updating offer cards. Editors can preview changes before publishing, and shared links get the right title and image for each language.', 'Лендинг для обучения трейдингу с админ-панелью, live preview 1-в-1 и корректными превью ссылок для мессенджеров и поисковиков на каждом языке.', 'Лендинг для навчання трейдингу з адмін-панеллю, live preview 1-в-1 і коректними прев’ю посилань для месенджерів і пошукових систем на кожній мові.'),
    role: localized('Website, admin panel, API and deployment', 'Сайт, админка, API и деплой', 'Сайт, адмінка, API і деплой'),
    scope: localized('Content / SEO / admin', 'Контент / SEO / админка', 'Контент / SEO / адмінка'),
    status: localized('Live website', 'Сайт запущен', 'Сайт запущено'),
    problemTitle: localized('Let the owner update offers without breaking layout or messenger previews.', 'Дать владельцу менять предложения, не ломая вёрстку и превью в мессенджерах.', 'Дати власнику змінювати пропозиції, не ламаючи верстку чи прев’ю в месенджерах.'),
    problemBody: localized('The public pages had to stay fast, dependency-free and bilingual. At the same time, the admin needed full control over the offer cards while seeing the exact on-site result before saving, and every shared link needed a correct preview in the right language.', 'Публичные страницы должны были оставаться быстрыми, без лишних зависимостей и двуязычными. При этом в админке требовался полный контроль над карточками предложений с точным превью результата до сохранения, а каждая расшаренная ссылка должна была получать корректное превью на нужном языке.', 'Публічні сторінки мали залишатися швидкими, без зайвих залежностей і двомовними. При цьому в адмінці потрібен був повний контроль над картками пропозицій із точним прев’ю результату до збереження, а кожне розшарене посилання мало отримувати коректне прев’ю потрібною мовою.'),
    built: [
      localized('A vanilla HTML/CSS/JS frontend with instant EN/RU switching and no framework overhead.', 'Фронтенд на чистых HTML/CSS/JS с мгновенным переключением EN/RU без накладных расходов фреймворка.', 'Фронтенд на чистих HTML/CSS/JS з миттєвим перемиканням EN/RU без накладних витрат фреймворку.'),
      localized('An admin control room with full CRUD, ordering and visibility toggles for offer cards.', 'Админ-панель с полным CRUD, сортировкой и переключателями видимости карточек предложений.', 'Адмін-панель з повним CRUD, сортуванням і перемикачами видимості карток пропозицій.'),
      localized('A split-screen live preview that renders the exact public card 1:1 while editing, in either language.', 'Live preview со сплит-экраном, который отрисовывает карточку 1-в-1 как на сайте прямо во время редактирования, на любом языке.', 'Live preview зі спліт-екраном, який відображає картку 1-в-1 як на сайті прямо під час редагування, будь-якою мовою.'),
      localized('Express middleware that rewrites Open Graph, Twitter and language meta tags per locale before HTML is sent, so Telegram, Discord and Facebook previews and Google/Yandex indexing stay correct.', 'Express-мидлвар, который подменяет Open Graph, Twitter и языковые метатеги под локаль до отдачи HTML — превью в Telegram, Discord и Facebook и индексация в Google/Яндекс остаются корректными.', 'Express-мідлвар, який підміняє Open Graph, Twitter і мовні метатеги під локаль до відправки HTML — прев’ю в Telegram, Discord і Facebook та індексація в Google/Яндекс залишаються коректними.'),
      localized('JWT + bcrypt admin auth over httpOnly cookies, with PostgreSQL storage that falls back to an in-memory store when the database is unreachable.', 'JWT + bcrypt аутентификация админки через httpOnly cookies и хранение в PostgreSQL с автоматическим переходом на in-memory режим, если база недоступна.', 'JWT + bcrypt автентифікація адмінки через httpOnly cookies і зберігання в PostgreSQL з автоматичним переходом на in-memory режим, якщо база недоступна.')
    ],
    tech: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Nginx'],
    notes: [
      { label: 'EDITOR', title: localized('Preview matches the public card 1:1', 'Превью совпадает с карточкой 1-в-1', 'Прев’ю збігається з карткою 1-в-1'), body: localized('The split-screen editor renders the same card component the site uses and lets the owner switch preview language before saving.', 'Редактор со сплит-экраном использует тот же компонент карточки, что и сайт, и позволяет переключить язык превью до сохранения.', 'Редактор зі спліт-екраном використовує той самий компонент картки, що і сайт, і дозволяє перемкнути мову прев’ю до збереження.') },
      { label: 'SHARING', title: localized('Metadata is set before HTML is sent', 'Метаданные готовы до отдачи HTML', 'Метадані готові до відправки HTML'), body: localized('Server middleware injects locale-specific Open Graph and Twitter tags so messenger crawlers and search engines receive the correct preview per language.', 'Серверный мидлвар подставляет метатеги Open Graph и Twitter под нужную локаль, поэтому краулеры мессенджеров и поисковики получают корректное превью на каждом языке.', 'Серверний мідлвар підставляє метатеги Open Graph і Twitter під потрібну локаль, тому краулери месенджерів і пошукові системи отримують коректне прев’ю кожною мовою.') },
      { label: 'RESILIENCE', title: localized('The admin still works without a database', 'Админка работает и без базы данных', 'Адмінка працює і без бази даних'), body: localized('If PostgreSQL is unreachable, the server falls back to a secure in-memory store seeded from .env, so local development and demos never hard-fail.', 'Если PostgreSQL недоступен, сервер переключается на защищённое in-memory хранилище на основе .env, поэтому локальная разработка и демо не падают.', 'Якщо PostgreSQL недоступний, сервер перемикається на захищене in-memory сховище на основі .env, тому локальна розробка та демо ніколи не падають.') }
    ]
  },
  player: {
    title: 'Aferapokitaysky Player', type: 'DESKTOP APPLICATION', year: '2026', image: 'assets/logo.png', visualClass: 'player',
    liveUrl: 'https://aferapokitaysky.app', repoUrl: 'https://github.com/aferapokitaysky/music-player', next: 'loupe',
    summary: localized('A native music player for macOS with a compact notch mini-player, media keys and terminal controls. The Windows interface is a separate Tauri prototype.', 'Нативный медиаплеер для macOS в стиле glassmorphism с мини-плеером под вырезом экрана и терминальным режимом, плюс экспериментальный Windows-интерфейс на Tauri.', 'Нативний медіаплеєр для macOS у стилі glassmorphism з міні-плеєром під вирізом екрана і терміналним режимом, плюс експериментальний Windows-інтерфейс на Tauri.'),
    role: localized('Desktop UI, native integration and builds', 'Desktop UI, нативная интеграция и сборка', 'Desktop UI, нативна інтеграція та збірка'),
    scope: localized('macOS / Windows prototype', 'macOS / прототип Windows', 'macOS / прототип Windows'),
    status: localized('macOS app / Windows in progress', 'macOS-приложение / Windows в работе', 'macOS-застосунок / Windows у роботі'),
    problemTitle: localized('Build a desktop player that behaves like part of the operating system.', 'Сделать плеер, который ощущается частью операционной системы.', 'Зробити плеєр, який відчувається частиною операційної системи.'),
    problemBody: localized('On macOS the app needed native windows, media keys and a compact notch player, plus a way to control it without touching the UI at all. The Windows branch explores the same interface in a Tauri shell and is clearly kept as a work in progress.', 'На macOS приложению нужны были нативные окна, медиаклавиши, компактный плеер под вырезом экрана и способ управлять им вообще без интерфейса. Windows-ветка повторяет этот интерфейс в Tauri и остаётся прототипом в разработке.', 'На macOS застосунку потрібні були нативні вікна, медіаклавіші та компактний плеєр під вирізом екрана, а також спосіб керувати ним взагалі без інтерфейсу. Windows-гілка повторює цей інтерфейс у Tauri і залишається прототипом у розробці.'),
    built: [
      localized('A fully transparent, glassmorphic main window built with AppKit and SwiftUI, using native macOS materials instead of a web wrapper.', 'Полностью прозрачное главное окно в стиле glassmorphism на AppKit и SwiftUI, с нативными материалами macOS вместо web-обёртки.', 'Повністю прозоре головне вікно в стилі glassmorphism на AppKit і SwiftUI, з нативними матеріалами macOS замість web-обгортки.'),
      localized('A notch mini-player with ambient glow and a particle backdrop, plus a real-time audio visualizer with four render modes.', 'Мини-плеер под вырезом экрана с окружающей подсветкой и фоном из частиц, а также аудио-визуализатор реального времени с четырьмя режимами отображения.', 'Міні-плеєр під вирізом екрана з навколишнім підсвічуванням і фоном із часток, а також аудіо-візуалізатор реального часу з чотирма режимами відображення.'),
      localized('Spotify and SoundCloud web login with tokens stored in Keychain, and in-app track search.', 'Web-вход в Spotify и SoundCloud с хранением токенов в Keychain и поиском треков прямо в приложении.', 'Web-вхід у Spotify та SoundCloud зі зберіганням токенів у Keychain і пошуком треків прямо в застосунку.'),
      localized('A terminal UI mode (--cli) that drives playback, search and library navigation entirely from the command line.', 'Терминальный режим (--cli), из которого можно полностью управлять воспроизведением, поиском и библиотекой.', 'Терміналний режим (--cli), з якого можна повністю керувати відтворенням, пошуком і бібліотекою.'),
      localized('An experimental Tauri and Svelte Windows shell that mirrors the interface; playback and visualizer data are still simulated.', 'Экспериментальная Windows-оболочка на Tauri и Svelte, повторяющая интерфейс; воспроизведение и данные визуализатора пока симулируются.', 'Експериментальна Windows-оболонка на Tauri і Svelte, що повторює інтерфейс; відтворення та дані візуалізатора поки що симулюються.')
    ],
    tech: ['Swift', 'AppKit', 'Tauri', 'Svelte', 'TypeScript'],
    notes: [
      { label: 'MACOS', title: localized('Native where system behavior matters', 'Нативно там, где важно поведение системы', 'Нативно там, де важлива поведінка системи'), body: localized('Window materials, media keys, Keychain, the notch mini-player and the terminal UI all use platform APIs instead of a web wrapper.', 'Материалы окон, медиаклавиши, Keychain, мини-плеер под вырезом и терминальный режим используют системные API, а не web-обёртку.', 'Матеріали вікон, медіаклавіші, Keychain, міні-плеєр під вирізом і терміналний режим використовують системні API, а не web-обгортку.') },
      { label: 'BUILD', title: localized('The macOS build can run without Xcode', 'Сборка macOS не требует Xcode', 'Збірка macOS не потребує Xcode'), body: localized('A shell script discovers Swift sources and compiles the application with the command-line Swift toolchain.', 'Shell-скрипт находит Swift-файлы и собирает приложение через консольный Swift toolchain.', 'Shell-скрипт знаходить Swift-файли та збирає застосунок через консольний Swift toolchain.') },
      { label: 'WINDOWS', title: localized('Prototype status is explicit', 'Статус прототипа указан прямо', 'Статус прототипу вказано прямо'), body: localized('The Tauri branch mirrors the interface, but audio decoding and real frequency data are not presented as finished.', 'Ветка на Tauri повторяет интерфейс, но декодирование аудио и реальные данные частот не выдаются за готовую функцию.', 'Гілка на Tauri повторює інтерфейс, але декодування аудіо та реальні дані частот не видаються за готову функцію.') }
    ]
  },
  loupe: {
    title: 'Loupe', type: localized('WINDOWS NETWORK INSPECTOR', 'СЕТЕВОЙ АНАЛИЗАТОР ДЛЯ WINDOWS', 'МЕРЕЖЕВИЙ АНАЛІЗАТОР ДЛЯ WINDOWS'), year: '2026', image: 'assets/loupe/proxy.png', visualClass: 'loupe', logo: 'assets/loupe/icon.png',
    liveUrl: null, repoUrl: 'https://github.com/aferapokitaysky/Loupe', next: 'kpk-alert',
    summary: localized('A Windows network inspector that links captured traffic to domains and local processes, with a separate HTTP(S) debugging proxy.', 'Сетевой анализатор для Windows, который связывает трафик с доменами и локальными процессами. Для HTTP(S)-отладки предусмотрен отдельный прокси.', 'Мережевий аналізатор для Windows, що пов’язує трафік із доменами й локальними процесами. Для HTTP(S)-налагодження передбачено окремий проксі.'),
    role: localized('C# application and C++ packet-capture layer', 'Приложение на C# и слой захвата пакетов на C++', 'Застосунок на C# і рівень захоплення пакетів на C++'),
    scope: localized('Windows desktop / packet capture / HTTP(S) proxy', 'Windows-приложение / захват пакетов / HTTP(S)-прокси', 'Windows-застосунок / захоплення пакетів / HTTP(S)-проксі'),
    status: localized('Open-source project', 'Открытый исходный код', 'Відкритий вихідний код'),
    problemTitle: localized('Make a packet capture useful without losing the context around it.', 'Показать, кто стоит за сетевым соединением, а не только его адрес.', 'Показати, яка програма стоїть за мережевим з’єднанням, а не лише його адресу.'),
    problemBody: localized('A packet list gives you addresses and ports, but not always the site or the program that opened the connection. Loupe combines packet capture with domain naming and Windows process attribution. A separate local proxy provides request and response details for traffic deliberately routed through it.', 'В списке пакетов видны адреса и порты, но не всегда понятно, какой это сайт и какая программа открыла соединение. Loupe связывает захват пакетов с доменами и процессами Windows. Отдельный локальный прокси показывает запросы и ответы только для трафика, который пользователь сам направил через него.', 'У списку пакетів видно адреси й порти, але не завжди зрозуміло, який це сайт і яка програма відкрила з’єднання. Loupe поєднує захоплення пакетів із доменами та процесами Windows. Окремий локальний проксі показує запити й відповіді лише для трафіку, який користувач сам скерував через нього.'),
    built: [
      localized('A C++ capture layer backed by Npcap, connected to the .NET app through a small native interface.', 'Слой захвата на C++ и Npcap, связанный с .NET-приложением через компактный native-интерфейс.', 'Рівень захоплення на C++ і Npcap, з’єднаний із .NET-застосунком через компактний native-інтерфейс.'),
      localized('Packet decoding and TCP stream reassembly, with domain names learned from DNS, TLS SNI and HTTP Host data instead of reverse-DNS lookups.', 'Разбор пакетов и сборка TCP-потоков. Домены определяются по DNS, TLS SNI и HTTP Host, без обратных DNS-запросов.', 'Розбір пакетів і збирання TCP-потоків. Домени визначаються за DNS, TLS SNI та HTTP Host, без зворотних DNS-запитів.'),
      localized('Windows TCP/UDP socket tables map local ports to processes, so captured traffic can be tied to the application that opened the connection.', 'Таблицы TCP/UDP-сокетов Windows связывают локальные порты с процессами, чтобы сопоставить трафик с приложением-источником.', 'Таблиці TCP/UDP-сокетів Windows пов’язують локальні порти з процесами, щоб зіставити трафік із програмою-джерелом.'),
      localized('A local HTTP(S) proxy shows request and response details, supports replay and exports HAR. HTTPS inspection requires the user to install Loupe’s local certificate and route their own traffic through the proxy.', 'Локальный HTTP(S)-прокси показывает запросы и ответы, умеет повторять запросы и экспортировать HAR. Для анализа HTTPS пользователь сам устанавливает локальный сертификат Loupe и направляет через прокси собственный трафик.', 'Локальний HTTP(S)-проксі показує запити й відповіді, уміє повторювати запити та експортувати HAR. Для аналізу HTTPS користувач сам встановлює локальний сертифікат Loupe і скеровує через проксі власний трафік.'),
      localized('Named sessions keep packet captures as standard PCAP files and proxy requests with their bodies, so the capture can also be opened in Wireshark or tcpdump.', 'Именованные сессии сохраняют захват в обычном PCAP и запросы прокси с телами. PCAP можно открыть в Wireshark или tcpdump.', 'Іменовані сесії зберігають захоплення у звичайному PCAP і запити проксі з тілами. PCAP можна відкрити у Wireshark або tcpdump.')
    ],
    tech: ['C#', '.NET 8', 'C++', 'WPF', 'Npcap'],
    notes: [
      { label: 'CAPTURE', title: localized('Names come from the capture itself', 'Домен определяется по самому трафику', 'Домен визначається із самого трафіку'), body: localized('Loupe reads DNS answers, TLS SNI and HTTP Host fields. It does not issue a reverse lookup for every address, which could expose the capture to an external resolver.', 'Loupe использует DNS-ответы, TLS SNI и HTTP Host. Обратные запросы для каждого адреса не выполняются: они могли бы раскрыть данные захвата внешнему DNS-серверу.', 'Loupe використовує DNS-відповіді, TLS SNI та HTTP Host. Зворотні запити для кожної адреси не виконуються: вони могли б розкрити дані захоплення зовнішньому DNS-серверу.') },
      { label: 'HTTPS', title: localized('Inspection is explicit, not passive', 'HTTPS-анализ запускается явно', 'Аналіз HTTPS запускається явно'), body: localized('The proxy only inspects traffic a user deliberately routes through it after choosing to trust its local certificate. Pinned apps can be excluded from decryption and continue through an opaque TLS tunnel.', 'Прокси анализирует только трафик, который пользователь сам направил через него после установки локального сертификата. Для приложений с certificate pinning можно отключить расшифровку и оставить TLS-туннель без просмотра содержимого.', 'Проксі аналізує лише трафік, який користувач сам скерував через нього після встановлення локального сертифіката. Для програм із certificate pinning можна вимкнути розшифрування й залишити TLS-тунель без перегляду вмісту.') },
      { label: 'EXPORT', title: localized('Captures stay portable', 'Дамп остаётся переносимым', 'Дамп залишається переносним'), body: localized('Packet sessions use the classic PCAP format; proxy requests can be exported as HAR 1.2. Both formats can be opened by established network and browser-debugging tools.', 'Сетевые сессии сохраняются в классическом PCAP, а запросы прокси можно экспортировать в HAR 1.2. Оба формата открываются в привычных инструментах анализа сети и браузерной отладки.', 'Мережеві сесії зберігаються у класичному PCAP, а запити проксі можна експортувати у HAR 1.2. Обидва формати відкриваються у звичних інструментах аналізу мережі та браузерного налагодження.') }
    ]
  },
  'kpk-alert': {
    title: 'KGTA Alert', type: localized('CAMPUS ALERT SYSTEM', 'СИСТЕМА ОПОВЕЩЕНИЯ', 'СИСТЕМА ОПОВІЩЕННЯ'), year: '2026', image: 'assets/kpk-logo-512.png', visualClass: 'alert', logo: 'assets/kpk-logo-512.png',
    liveUrl: null, repoUrl: 'https://github.com/aferapokitaysky/kpk-alert', next: 'taskhunt', internal: true,
    summary: localized('An announcement system for Kremenchuk College. Operators send messages to each building; Windows services beside the audio equipment report when a command arrives and playback starts.', 'Система оповещения для Кременчугского колледжа. Оператор отправляет объявление в нужный корпус, а Windows-служба рядом с аудиооборудованием подтверждает получение команды и начало воспроизведения.', 'Система оповіщення для Кременчуцького коледжу. Оператор надсилає оголошення до потрібного корпусу, а Windows-служба біля аудіообладнання підтверджує отримання команди й початок відтворення.'),
    role: localized('Full-stack system development', 'Разработка системы целиком', 'Розробка системи повного циклу'),
    scope: localized('Operator PWA / API / Windows service', 'Пульт оператора / API / Windows-служба', 'Пульт оператора / API / Windows-служба'),
    status: localized('Internal campus system', 'Внутренняя система колледжа', 'Внутрішня система коледжу'),
    problemTitle: localized('Send each announcement to the right building and confirm it played.', 'Доставить объявление в нужный корпус и убедиться, что оно прозвучало.', 'Доставити оголошення до потрібного корпусу й переконатися, що воно пролунало.'),
    problemBody: localized('A server accepting a command does not mean that a speaker played it. The system keeps those steps separate: the operator can see when a command is accepted, delivered to a building and acknowledged by its audio node.', 'Принятие команды сервером ещё не означает, что она прозвучала. Система показывает каждый этап отдельно: команда принята, доставлена в корпус, аудиоузел подтвердил воспроизведение.', 'Прийняття команди сервером ще не означає, що вона пролунала. Система показує кожен етап окремо: команду прийнято, доставлено до корпусу, аудіовузол підтвердив відтворення.'),
    built: [
      localized('An operator PWA for choosing a building, starting an approved scenario and reviewing delivery history.', 'Операторская PWA для выбора корпуса, запуска разрешённого сценария и просмотра истории доставки.', 'Операторська PWA для вибору корпусу, запуску дозволеного сценарію та перегляду історії доставки.'),
      localized('An ASP.NET Core API for user sessions, roles, locations, scenarios, commands and audit events.', 'API на ASP.NET Core для сессий пользователей, ролей, корпусов, сценариев, команд и аудита.', 'API на ASP.NET Core для сесій користувачів, ролей, корпусів, сценаріїв, команд і аудиту.'),
      localized('A Windows service at each audio node, connected to the local speakers and storing its operational state in SQLite.', 'Windows-служба на каждом аудиоузле, подключённая к местным колонкам и хранящая состояние в SQLite.', 'Windows-служба на кожному аудіовузлі, підключена до місцевих гучномовців і зберігає стан у SQLite.'),
      localized('A delivery flow that distinguishes server acceptance, receipt by the device and playback acknowledgement.', 'Статусы отдельно показывают принятие команды сервером, получение устройством и подтверждение воспроизведения.', 'Статуси окремо показують прийняття команди сервером, отримання пристроєм і підтвердження відтворення.'),
      localized('PostgreSQL for shared system data, plus an audit log for operator and device activity.', 'PostgreSQL для общих данных системы и журнал действий операторов и устройств.', 'PostgreSQL для спільних даних системи та журнал дій операторів і пристроїв.')
    ],
    tech: ['C#', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL', 'SQLite', 'Docker', 'Google OAuth'],
    notes: [
      { label: localized('DELIVERY', 'ДОСТАВКА', 'ДОСТАВКА'), title: localized('A sent command is not a played announcement', 'Отправленная команда — ещё не объявление', 'Надіслана команда — це ще не оголошення'), body: localized('The operator sees separate server, device and playback states. If the audio node does not acknowledge playback, the command remains unconfirmed.', 'Пульт отдельно показывает статус сервера, устройства и воспроизведения. Без подтверждения аудиоузла команда остаётся неподтверждённой.', 'Пульт окремо показує статус сервера, пристрою та відтворення. Без підтвердження аудіовузла команда залишається непідтвердженою.') },
      { label: localized('OFFLINE', 'БЕЗ СВЯЗИ', 'БЕЗ ЗВ’ЯЗКУ'), title: localized('The audio service runs beside the speakers', 'Служба работает рядом с аудиооборудованием', 'Служба працює поруч з аудіообладнанням'), body: localized('The Windows service stores processed commands and pending receipts locally. It can continue its local playback work while the server is unreachable, then send queued receipts when connectivity returns. The operator PWA still requires a connection to the server.', 'Windows-служба хранит обработанные команды и квитанции на узле. Она продолжает локальную работу при недоступности сервера и отправляет накопленные квитанции после восстановления связи. Для операторской PWA соединение с сервером по-прежнему необходимо.', 'Windows-служба зберігає оброблені команди та квитанції на вузлі. Вона продовжує локальну роботу за недоступності сервера й надсилає накопичені квитанції після відновлення зв’язку. Для операторської PWA з’єднання із сервером залишається необхідним.') },
      { label: localized('SAFETY', 'БЕЗОПАСНОСТЬ', 'БЕЗПЕКА'), title: localized('Automatic alert dispatch is off by default', 'Автоматическая отправка тревог выключена', 'Автоматичне надсилання тривог вимкнене'), body: localized('The project documentation requires the college to approve alert sources and scenarios, name responsible operators and check the audio equipment before automatic dispatch is enabled.', 'По документации колледж должен утвердить источники и сценарии тревог, назначить ответственных операторов и проверить аудиооборудование до включения автоматической отправки.', 'За документацією коледж має затвердити джерела й сценарії тривог, призначити відповідальних операторів і перевірити аудіообладнання до ввімкнення автоматичного надсилання.') }
    ]
  },

};

const copy = {
  back: localized('Projects', 'Проекты', 'Проєкти'), open: localized('Open site', 'Открыть сайт', 'Відкрити сайт'), projectFile: localized('Project file', 'Карточка проекта', 'Картка проєкту'),
  role: localized('Role', 'Роль', 'Роль'), scope: localized('Scope', 'Объём', 'Обсяг'), status: localized('Status', 'Статус', 'Статус'), inside: localized('Inside the project', 'О проекте', 'Про проєкт'),
  task: localized('The task', 'Задача', 'Задача'), built: localized('What I built', 'Что сделано', 'Що зроблено'), technology: localized('Technology', 'Технологии', 'Технології'),
  stackHeading: localized('Tools used in this project.', 'Инструменты, использованные в проекте.', 'Інструменти, використані в проєкті.'), stackBody: localized('Only the technologies that had a clear job in the product.', 'Только технологии, у которых была конкретная задача в продукте.', 'Лише технології, які мали конкретне завдання в продукті.'),
  notes: localized('Implementation notes', 'Детали реализации', 'Деталі реалізації'), next: localized('Next project', 'Следующий проект', 'Наступний проєкт'), contact: localized('Contact', 'Связаться', 'Зв’язатися'),
  github: localized('Source on GitHub', 'Код на GitHub', 'Код на GitHub'), detailsUnavailable: localized('Private project', 'Закрытый проект', 'Закритий проєкт'), projectTool: localized('PROJECT TOOL', 'ТЕХНОЛОГИЯ ПРОЕКТА', 'ТЕХНОЛОГІЯ ПРОЄКТУ')
};

document.addEventListener('DOMContentLoaded', () => {
  const key = new URLSearchParams(window.location.search).get('project') || 'taskhunt';
  const project = projects[key] || projects.taskhunt;
  let language = localStorage.getItem('portfolio-language') || 'en';
  const pick = (value) => typeof value === 'string' ? value : (value[language] || value.en);
  const byId = (id) => document.getElementById(id);

  const render = () => {
    document.documentElement.lang = language;
    const pageTitle = `${project.title} — ptrkxlord`;
    const pageUrl = `https://portfolio.aferapokitaysky.app/project.html?project=${key}`;
    const pageImage = `https://portfolio.aferapokitaysky.app/${project.image}`;
    document.title = pageTitle;
    document.querySelector('meta[name="description"]').content = pick(project.summary);
    byId('canonical-link').href = pageUrl;
    byId('og-title').content = pageTitle;
    byId('og-description').content = pick(project.summary);
    byId('og-image').content = pageImage;
    byId('og-url').content = pageUrl;
    byId('twitter-title').content = pageTitle;
    byId('twitter-description').content = pick(project.summary);
    byId('twitter-image').content = pageImage;
    byId('project-jsonld').textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.title, description: pick(project.summary),
      url: pageUrl, image: pageImage, author: { '@type': 'Person', name: 'ptrkxlord', url: 'https://portfolio.aferapokitaysky.app/' }
    });
    document.querySelectorAll('[data-copy]').forEach((element) => { element.textContent = pick(copy[element.dataset.copy]); });
    langButtons.forEach((button) => button.classList.toggle('active', button.dataset.lang === language));
    byId('case-title').textContent = project.title;
    byId('case-type').textContent = pick(project.type);
    byId('case-year').textContent = project.year;
    byId('case-summary').textContent = pick(project.summary);
    byId('case-role').textContent = pick(project.role);
    byId('case-scope').textContent = pick(project.scope);
    byId('case-status').textContent = pick(project.status);
    byId('case-problem-title').textContent = pick(project.problemTitle);
    byId('case-problem-body').textContent = pick(project.problemBody);
    byId('case-image').src = project.image;
    byId('case-image').alt = `${project.title} preview`;
    byId('case-visual').className = `case-visual ${project.visualClass}`;
    const mark = byId('case-mark');
    mark.replaceChildren();
    if (project.logo) {
      const logo = document.createElement('img');
      logo.src = project.logo;
      logo.alt = `${project.title} logo`;
      mark.appendChild(logo);
    } else {
      mark.textContent = project.title.slice(0, 2).toUpperCase();
    }

    const liveLink = byId('case-live');
    liveLink.hidden = !project.liveUrl;
    if (project.liveUrl) liveLink.href = project.liveUrl;

    const actions = byId('case-actions');
    actions.replaceChildren();
    if (project.liveUrl) actions.appendChild(createLink(project.liveUrl, `${pick(copy.open)} ↗`, 'case-action case-action-primary', 'Open'));
    if (project.repoUrl) actions.appendChild(createLink(project.repoUrl, `${pick(copy.github)} ↗`, 'case-action', 'GitHub'));
    if (!project.liveUrl && !project.repoUrl) {
      const privateLabel = document.createElement('span');
      privateLabel.className = 'case-private';
      privateLabel.textContent = pick(copy.detailsUnavailable);
      actions.appendChild(privateLabel);
    }

    const builtList = byId('case-built-list');
    builtList.replaceChildren();
    project.built.forEach((item, index) => {
      const row = document.createElement('li');
      row.innerHTML = `<p>${pick(item)}</p>`;
      builtList.appendChild(row);
    });

    const techGrid = byId('case-tech-grid');
    techGrid.replaceChildren();
    project.tech.forEach((technology) => {
      const card = document.createElement('article');
      card.className = 'case-tech-card';
      card.tabIndex = 0;
      const icon = technologyIcons[technology] || 'devicon-devicon-plain';
      const iconMarkup = typeof icon === 'string'
        ? `<i class="${icon}" aria-hidden="true"></i>`
        : `<img src="${icon.img}" alt="${icon.alt}">`;
      card.innerHTML = `<div class="case-tech-logo">${iconMarkup}</div><b>${technology}</b><small>${pick(copy.projectTool)}</small>`;
      techGrid.appendChild(card);
    });

    const noteGrid = byId('case-note-grid');
    noteGrid.replaceChildren();
    project.notes.forEach((note) => {
      const article = document.createElement('article');
      article.innerHTML = `<span>${pick(note.label)}</span><h3>${pick(note.title)}</h3><p>${pick(note.body)}</p>`;
      noteGrid.appendChild(article);
    });

    const nextProject = projects[project.next];
    byId('case-next-title').textContent = nextProject.title;
    byId('case-next-link').href = `project.html?project=${project.next}`;
    const projectKeys = Object.keys(projects);
    byId('case-next-count').textContent = '';
    const nextImage = byId('case-next-image');
    nextImage.src = nextProject.image;
    nextImage.alt = `${nextProject.title} preview`;
    nextImage.closest('.case-next-thumb').className = `case-next-thumb ${nextProject.visualClass}`;
  };

  const createLink = (href, label, className, cursorLabel) => {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.className = className;
    link.textContent = label;
    if (cursorLabel) link.dataset.cursor = cursorLabel;
    return link;
  };

  const langButtons = [...document.querySelectorAll('#case-lang-switch button')];
  langButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.lang === language) return;
      language = button.dataset.lang;
      localStorage.setItem('portfolio-language', language);
      render();
      registerReveals();
    });
  });

  const progress = byId('case-progress');
  window.addEventListener('scroll', () => {
    const scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollLimit > 0 ? window.scrollY / scrollLimit : 0})`;
  }, { passive: true });

  const cursor = byId('case-cursor');
  const magnetSelector = '.case-action, .case-live, .case-next a, .case-back, .case-wordmark';
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cursorLabel = cursor.querySelector('.case-cursor-label');
    window.addEventListener('pointermove', (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add('visible');
    });
    document.documentElement.addEventListener('mouseleave', () => cursor.classList.remove('visible'));
    document.addEventListener('pointerdown', () => cursor.classList.add('click'));
    document.addEventListener('pointerup', () => cursor.classList.remove('click'));
    document.addEventListener('pointerover', (event) => {
      const techCard = event.target.closest('.case-tech-card');
      const interactive = event.target.closest('a, button, [data-cursor]');
      cursor.classList.toggle('tech', Boolean(techCard));
      if (techCard) { cursorLabel.textContent = ''; return; }
      cursor.classList.toggle('hot', Boolean(interactive));
      cursorLabel.textContent = interactive ? (interactive.dataset.cursor || (interactive.tagName === 'A' ? 'Open' : 'Select')) : '';
    });
    document.addEventListener('pointerout', (event) => {
      if (event.target.closest('.case-tech-card')) cursor.classList.remove('tech');
      if (event.target.closest('a, button, [data-cursor]')) {
        cursor.classList.remove('hot');
        cursorLabel.textContent = '';
      }
    });
    document.addEventListener('pointermove', (event) => {
      const magnet = event.target.closest(magnetSelector);
      if (!magnet) return;
      const rect = magnet.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * .08;
      const y = (event.clientY - rect.top - rect.height / 2) * .08;
      magnet.style.transform = `translate(${x}px, ${y}px)`;
    });
    document.addEventListener('pointerout', (event) => {
      const magnet = event.target.closest(magnetSelector);
      if (magnet) magnet.style.transform = '';
    });
  }

  byId('case-year-current').textContent = new Date().getFullYear();
  render();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealObserver = reducedMotion ? null : new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -7%' });

  const registerReveals = () => {
    document.querySelectorAll('.case-story-copy, .case-built, .case-tech-heading, .case-tech-card, .case-note-grid article').forEach((element) => {
      if (element.classList.contains('case-reveal')) return;
      element.classList.add('case-reveal');
      if (revealObserver) revealObserver.observe(element);
      else element.classList.add('in-view');
    });
  };

  registerReveals();
  window.requestAnimationFrame(() => document.body.classList.add('case-loaded'));
});
