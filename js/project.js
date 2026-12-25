const localized = (en, ru, uk) => ({ en, ru, uk });

const technologyIcons = {
  'TypeScript': 'typescript', 'JavaScript': 'javascript', 'React': 'react',
  'Next.js': 'nextdotjs', 'Node.js': 'nodedotjs', 'NestJS': 'nestjs',
  'Fastify': 'fastify', 'Express': 'express', 'Vite': 'vite',
  'Tailwind CSS': 'tailwindcss', 'PostgreSQL': 'postgresql', 'Prisma': 'prisma',
  'Redis': 'redis', 'Docker': 'docker', 'Nginx': 'nginx',
  'Telegram API': 'telegram', 'Swift': 'swift', 'AppKit': 'apple',
  'Tauri': 'tauri', 'Svelte': 'svelte', 'ffmpeg': 'ffmpeg',
  '.NET': 'dotnet', 'ASP.NET Core': 'dotnet', 'SQLite': 'sqlite',
  'C#': 'csharp', 'C++': 'cplusplus', '.NET 8': 'dotnet',
  'Google OAuth': 'google'
};

const projects = {
  '0xdash': {
  "title": "0xDash",
  "type": {
    "en": "OSINT WORKSPACE",
    "ru": "OSINT-платформа",
    "uk": "OSINT-платформа"
  },
  "year": "2026",
  "image": "assets/0xdash/banner.jpg",
  "logo": "assets/0xdash/logo.png",
  "visualClass": "xdash",
  "liveUrl": null,
  "repoUrl": "https://github.com/aferapokitaysky/0xDash-OSINT-tool",
  "next": "poruch",
  "summary": {
    "en": "An OSINT workspace for collecting public information, connecting entities on a whiteboard and exporting investigation results.",
    "ru": "OSINT-платформа для сбора данных из открытых источников, связи сущностей на доске и экспорта результатов расследования.",
    "uk": "OSINT-платформа для збору даних із відкритих джерел, зв’язування сутностей на дошці та експорту результатів розслідування."
  },
  "role": {
    "en": "Full-stack development",
    "ru": "Full-stack разработка",
    "uk": "Full-stack розробка"
  },
  "scope": {
    "en": "Investigation workspace / API / background jobs",
    "ru": "Доска расследований / API / фоновые задачи",
    "uk": "Дошка розслідувань / API / фонові завдання"
  },
  "status": {
    "en": "Public repository",
    "ru": "Публичный репозиторий",
    "uk": "Публічний репозиторій"
  },
  "problemTitle": {
    "en": "Keep evidence and relationships in one workspace.",
    "ru": "Собрать данные и связи в одном рабочем пространстве.",
    "uk": "Зібрати дані та зв’язки в одному робочому просторі."
  },
  "problemBody": {
    "en": "An investigation can start with a domain, IP address or file. 0xDash lets an analyst place indicators on a board, choose which public sources to query, inspect the results and follow related entities. Checks run on request.",
    "ru": "Расследование может начаться с домена, IP-адреса или файла. Аналитик добавляет индикаторы на доску, выбирает открытые источники, изучает результаты и переходит к связанным сущностям. Проверки запускаются вручную.",
    "uk": "Розслідування може початися з домену, IP-адреси чи файлу. Аналітик додає індикатори на дошку, обирає відкриті джерела, вивчає результати й переходить до пов’язаних сутностей. Перевірки запускаються вручну."
  },
  "built": [
    {
      "en": "An infinite board with notes, drawing, grouped movement, linked cards, undo and redo, a minimap and command search.",
      "ru": "Бесконечная доска с заметками, рисованием, групповым перемещением, связями, отменой действий, мини-картой и поиском команд.",
      "uk": "Нескінченна дошка з нотатками, малюванням, груповим переміщенням, зв’язками, скасуванням дій, мінікартою та пошуком команд."
    },
    {
      "en": "Provider integrations for DNS, registration records, certificates, web headers, archives, IP location and public threat intelligence. Optional sources require API keys.",
      "ru": "Интеграции для DNS, регистрационных записей, сертификатов, веб-заголовков, архивов, геолокации IP и открытых данных об угрозах. Для части источников нужны API-ключи.",
      "uk": "Інтеграції для DNS, реєстраційних записів, сертифікатів, вебзаголовків, архівів, геолокації IP та відкритих даних про загрози. Для частини джерел потрібні API-ключі."
    },
    {
      "en": "Lookups for usernames, email infrastructure, public profiles, companies and blockchain addresses; related results become linked entities.",
      "ru": "Поиск по именам пользователей, почтовой инфраструктуре, публичным профилям, компаниям и блокчейн-адресам. Связанные результаты добавляются как сущности.",
      "uk": "Пошук за іменами користувачів, поштовою інфраструктурою, публічними профілями, компаніями та блокчейн-адресами. Пов’язані результати додаються як сутності."
    },
    {
      "en": "File analysis for images, PDF and Office documents, including hashes and metadata. GPS coordinates can create map cards.",
      "ru": "Анализ изображений, PDF и Office-файлов: хеши и метаданные. Координаты GPS позволяют создать карточку карты.",
      "uk": "Аналіз зображень, PDF та Office-файлів: хеші й метадані. Координати GPS дають змогу створити картку мапи."
    },
    {
      "en": "2D and 3D views of relationships and locations, shortest paths, central nodes and correlations across accessible cases.",
      "ru": "2D- и 3D-представления связей и местоположений, кратчайшие пути, центральные узлы и совпадения между доступными расследованиями.",
      "uk": "2D- і 3D-подання зв’язків і місць, найкоротші шляхи, центральні вузли та збіги між доступними розслідуваннями."
    },
    {
      "en": "Text extraction of indicators, board snapshots and exports to Markdown, printable HTML, STIX 2.1, SVG and JSON.",
      "ru": "Извлечение индикаторов из текста, снимки доски и экспорт в Markdown, HTML для печати, STIX 2.1, SVG и JSON.",
      "uk": "Виділення індикаторів із тексту, знімки дошки та експорт у Markdown, HTML для друку, STIX 2.1, SVG і JSON."
    },
    {
      "en": "The provider catalog includes RDAP, crt.sh, Wayback Machine, RIPEstat, Shodan InternetDB, URLhaus and urlscan.io. Blockchain lookups cover Bitcoin, Ethereum, TRON and Solana.",
      "ru": "В каталоге есть RDAP, crt.sh, Wayback Machine, RIPEstat, Shodan InternetDB, URLhaus и urlscan.io. Поиск по блокчейну охватывает Bitcoin, Ethereum, TRON и Solana.",
      "uk": "У каталозі є RDAP, crt.sh, Wayback Machine, RIPEstat, Shodan InternetDB, URLhaus і urlscan.io. Пошук у блокчейні охоплює Bitcoin, Ethereum, TRON і Solana."
    },
    {
      "en": "A reverse image search launcher opens Google Lens, TinEye, Bing Visual Search or Yandex Images. A shared map connects locations and calculates distances between points.",
      "ru": "Для обратного поиска изображений можно открыть Google Lens, TinEye, Bing Visual Search или Яндекс Картинки. Общая карта связывает точки и считает расстояния между ними.",
      "uk": "Для зворотного пошуку зображень можна відкрити Google Lens, TinEye, Bing Visual Search або Яндекс Картинки. Спільна мапа зв’язує точки й обчислює відстані між ними."
    },
    {
      "en": "Accounts, roles, session management, optional TOTP and an activity log for investigation work.",
      "ru": "Аккаунты, роли, управление сессиями, дополнительная проверка TOTP и журнал действий.",
      "uk": "Облікові записи, ролі, керування сесіями, додаткова перевірка TOTP і журнал дій."
    }
  ],
  "architecture": {
    diagram: [{"en": "Analyst", "ru": "Аналитик", "uk": "Аналітик"}, {"en": "Next.js board", "ru": "Доска Next.js", "uk": "Дошка Next.js"}, {"en": "NestJS API", "ru": "NestJS API", "uk": "NestJS API"}, {"en": "BullMQ / Redis", "ru": "BullMQ / Redis", "uk": "BullMQ / Redis"}, {"en": "Providers + PostgreSQL", "ru": "Источники + PostgreSQL", "uk": "Джерела + PostgreSQL"}],
    "intro": {
      "en": "A modular NestJS backend and a separate Next.js frontend share a TypeScript monorepo. Background processors run inside the API deployment.",
      "ru": "Модульный backend на NestJS и отдельный frontend на Next.js находятся в TypeScript-монорепозитории. Фоновые обработчики работают в составе API.",
      "uk": "Модульний backend на NestJS та окремий frontend на Next.js розміщені в TypeScript-монорепозиторії. Фонові обробники працюють у складі API."
    },
    "cards": [
      {
        "title": {
          "en": "Web workspace",
          "ru": "Веб-интерфейс",
          "uk": "Вебінтерфейс"
        },
        "body": {
          "en": "Next.js and React render the investigation board, graph and maps. The client calls the versioned REST API to save changes and request enrichment.",
          "ru": "Next.js и React показывают доску расследования, граф и карты. Клиент сохраняет изменения и запускает проверки через версионированный REST API.",
          "uk": "Next.js і React показують дошку розслідування, граф і мапи. Клієнт зберігає зміни та запускає перевірки через версійований REST API."
        }
      },
      {
        "title": {
          "en": "API modules",
          "ru": "Модули API",
          "uk": "Модулі API"
        },
        "body": {
          "en": "NestJS separates authentication, investigations, entities, providers, evidence and activity into modules. Shared DTOs and Zod schemas live in a workspace package.",
          "ru": "NestJS разделяет авторизацию, расследования, сущности, провайдеров, материалы и журнал действий на модули. Общие DTO и схемы Zod находятся в пакете монорепозитория.",
          "uk": "NestJS розділяє авторизацію, розслідування, сутності, провайдерів, матеріали й журнал дій на модулі. Спільні DTO та схеми Zod містяться в пакеті монорепозиторію."
        }
      },
      {
        "title": {
          "en": "BullMQ and Redis",
          "ru": "BullMQ и Redis",
          "uk": "BullMQ і Redis"
        },
        "body": {
          "en": "The API enqueues enrichment and file-analysis jobs in BullMQ backed by Redis. Processors select providers, run checks and persist results. Redis holds queue state and is not the primary case database.",
          "ru": "API ставит задачи обогащения и анализа файлов в BullMQ поверх Redis. Обработчики выбирают провайдеров, выполняют проверки и сохраняют результаты. Redis хранит состояние очереди, основная база расследований находится в PostgreSQL.",
          "uk": "API ставить завдання збагачення й аналізу файлів у BullMQ поверх Redis. Обробники обирають провайдерів, виконують перевірки та зберігають результати. Redis зберігає стан черги, основна база розслідувань міститься в PostgreSQL."
        }
      },
      {
        "title": {
          "en": "Data and search",
          "ru": "Данные и поиск",
          "uk": "Дані й пошук"
        },
        "body": {
          "en": "Prisma maps PostgreSQL records for cases, entities, relations and provider results. The Compose stack also includes OpenSearch for search infrastructure and a volume for uploaded evidence.",
          "ru": "Prisma связывает PostgreSQL с записями расследований, сущностей, связей и результатов проверок. В Compose также предусмотрены OpenSearch для поиска и том для загруженных материалов.",
          "uk": "Prisma пов’язує PostgreSQL із записами розслідувань, сутностей, зв’язків і результатів перевірок. У Compose також передбачено OpenSearch для пошуку й том для завантажених матеріалів."
        }
      },
      {
        "title": {
          "en": "Provider SDK",
          "ru": "SDK провайдеров",
          "uk": "SDK провайдерів"
        },
        "body": {
          "en": "The shared BaseProvider SDK defines a common result format and helpers for rate limits and retries. The registry selects providers by entity type; checks start only on an analyst request.",
          "ru": "Общий SDK BaseProvider задаёт формат результата и средства для ограничения частоты и повторных попыток. Реестр выбирает провайдеров по типу сущности. Проверки запускает аналитик.",
          "uk": "Спільний SDK BaseProvider задає формат результату й засоби обмеження частоти та повторних спроб. Реєстр обирає провайдерів за типом сутності. Перевірки запускає аналітик."
        }
      },
      {
        "title": {
          "en": "Deployment and access",
          "ru": "Развёртывание и доступ",
          "uk": "Розгортання й доступ"
        },
        "body": {
          "en": "Nginx routes web and API traffic in Docker Compose. API guards check case access before graph and enrichment requests; JWT sessions, roles and an activity log support access control.",
          "ru": "Nginx направляет трафик к веб-клиенту и API в Docker Compose. Перед запросами графа и проверок API контролирует доступ к делу. JWT-сессии, роли и журнал действий помогают управлять доступом.",
          "uk": "Nginx спрямовує трафік до вебклієнта й API в Docker Compose. Перед запитами графа та перевірок API контролює доступ до справи. JWT-сесії, ролі й журнал дій допомагають керувати доступом."
        }
      }
    ],
    "flow": {
      "en": "The analyst requests a check. NestJS verifies access and enqueues a BullMQ job. The processor queries the selected sources, saves results and related entities in PostgreSQL, and the board reads the updated graph through the API.",
      "ru": "Аналитик запускает проверку. NestJS проверяет доступ и ставит задачу в BullMQ. Обработчик обращается к выбранным источникам, сохраняет результаты и связанные сущности в PostgreSQL. Доска получает обновлённый граф через API.",
      "uk": "Аналітик запускає перевірку. NestJS перевіряє доступ і ставить завдання в BullMQ. Обробник звертається до обраних джерел, зберігає результати та пов’язані сутності в PostgreSQL. Дошка отримує оновлений граф через API."
    },
    "source": "https://github.com/aferapokitaysky/0xDash-OSINT-tool/blob/d4557c53e0363cf3b8da5bdb05df6aedab7791dd/docs/architecture.md"
  },
  "tech": [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "BullMQ",
    "Nginx",
    "Docker"
  ],
  "notes": [
    {
      "label": "QUEUES",
      "title": {
        "en": "Enrichment runs in background jobs",
        "ru": "Обогащение выполняется в фоне",
        "uk": "Збагачення виконується у фоні"
      },
      "body": {
        "en": "NestJS schedules provider and file work through BullMQ and Redis. Results and related entities are stored in PostgreSQL through Prisma.",
        "ru": "NestJS ставит задачи провайдеров и анализа файлов в BullMQ и Redis. Результаты и связанные сущности сохраняются в PostgreSQL через Prisma.",
        "uk": "NestJS ставить завдання провайдерів і аналізу файлів у BullMQ та Redis. Результати й пов’язані сутності зберігаються в PostgreSQL через Prisma."
      }
    },
    {
      "label": "BOARD",
      "title": {
        "en": "Results connect to the board",
        "ru": "Результаты связаны с доской",
        "uk": "Результати пов’язані з дошкою"
      },
      "body": {
        "en": "The graph API combines stored provider results and entity relations. The Next.js workspace displays these as cards and links.",
        "ru": "API графа объединяет сохранённые результаты провайдеров и связи сущностей. Интерфейс Next.js показывает их в виде карточек и связей.",
        "uk": "API графа об’єднує збережені результати провайдерів і зв’язки сутностей. Інтерфейс Next.js показує їх як картки та зв’язки."
      }
    },
    {
      "label": "ACCESS",
      "title": {
        "en": "Access is checked on the API",
        "ru": "Доступ проверяется в API",
        "uk": "Доступ перевіряється в API"
      },
      "body": {
        "en": "Investigation access is checked before enrichment and graph requests. The API also exposes an activity log and health checks.",
        "ru": "Доступ к расследованию проверяется перед обогащением и запросами графа. API также предоставляет журнал действий и проверки состояния сервисов.",
        "uk": "Доступ до розслідування перевіряється перед збагаченням і запитами графа. API також надає журнал дій і перевірки стану сервісів."
      }
    }
  ]
},
  poruch: {
  "title": "Poruch",
  "type": {
    "en": "LOCAL EVENTS PLATFORM",
    "ru": "Платформа локальных событий",
    "uk": "Платформа локальних подій"
  },
  "year": "2026",
  "image": "assets/poruch/cover.png",
  "logo": "assets/poruch/logo.png",
  "visualClass": "poruch",
  "liveUrl": null,
  "repoUrl": "https://github.com/aferapokitaysky/poruch",
  "next": "sho-events",
  "summary": {
    "en": "A social platform for finding nearby events, organizing meetups and talking with participants. The repository contains a working MVP with some features still in development.",
    "ru": "Социальная платформа для поиска событий поблизости, организации встреч и общения участников. В репозитории реализована часть MVP.",
    "uk": "Соціальна платформа для пошуку подій поблизу, організації зустрічей і спілкування учасників. У репозиторії реалізовано частину MVP."
  },
  "role": {
    "en": "Full-stack development",
    "ru": "Full-stack разработка",
    "uk": "Full-stack розробка"
  },
  "scope": {
    "en": "Web / Core API / realtime / recommendations",
    "ru": "Веб / Core API / чат / рекомендации",
    "uk": "Веб / Core API / чат / рекомендації"
  },
  "status": {
    "en": "Partially implemented MVP",
    "ru": "Частично реализованный MVP",
    "uk": "Частково реалізований MVP"
  },
  "problemTitle": {
    "en": "Help people find and join local events.",
    "ru": "Помочь людям находить местные события и участвовать в них.",
    "uk": "Допомогти людям знаходити місцеві події та долучатися до них."
  },
  "problemBody": {
    "en": "People need to discover events on a map, decide what to attend and coordinate with organizers. The platform brings event listings, participation requests, profiles and chat into one web client.",
    "ru": "Пользователям нужно находить события на карте, выбирать встречи и связываться с организаторами. Веб-клиент объединяет каталог, заявки на участие, профили и чат.",
    "uk": "Користувачам потрібно знаходити події на мапі, обирати зустрічі й зв’язуватися з організаторами. Вебклієнт об’єднує каталог, заявки на участь, профілі та чат."
  },
  "built": [
    {
      "en": "An event catalog and map with filters, event creation and editing, saved events and participation requests.",
      "ru": "Каталог и карта событий с фильтрами, создание и редактирование событий, сохранённые события и заявки на участие.",
      "uk": "Каталог і мапа подій із фільтрами, створення та редагування подій, збережені події й заявки на участь."
    },
    {
      "en": "Profiles with interests and privacy settings, follows, friend requests and invitations to events.",
      "ru": "Профили с интересами и настройками приватности, подписки, заявки в друзья и приглашения на события.",
      "uk": "Профілі з інтересами й налаштуваннями приватності, підписки, заявки в друзі та запрошення на події."
    },
    {
      "en": "Organizers can review participation requests. SignalR delivers chat messages and live decisions to connected users.",
      "ru": "Организаторы рассматривают заявки. SignalR доставляет сообщения чата и решения по заявкам подключённым пользователям.",
      "uk": "Організатори розглядають заявки. SignalR доставляє повідомлення чату й рішення щодо заявок підключеним користувачам."
    },
    {
      "en": "A FastAPI service ranks public event candidates for recommendations and semantic search. Core applies access rules and can fall back to local search.",
      "ru": "Сервис FastAPI ранжирует публичные события для рекомендаций и семантического поиска. Core проверяет права доступа и может перейти к локальному поиску.",
      "uk": "Сервіс FastAPI ранжує публічні події для рекомендацій і семантичного пошуку. Core перевіряє права доступу й може перейти до локального пошуку."
    },
    {
      "en": "Participation decisions are delivered to connected recipients through SignalR. Offline notification history is still unavailable, and some outbox event types remain unimplemented.",
      "ru": "Решения по заявкам приходят подключённым пользователям через SignalR. Истории офлайн-уведомлений пока нет, часть типов событий outbox ещё не реализована.",
      "uk": "Рішення щодо заявок надходять підключеним користувачам через SignalR. Історії офлайн-сповіщень поки немає, частину типів подій outbox ще не реалізовано."
    },
    {
      "en": "Registration, login, configurable Google OAuth, avatar storage and a moderation queue for reports.",
      "ru": "Регистрация, вход, настраиваемый Google OAuth, хранение аватаров и очередь жалоб для модерации.",
      "uk": "Реєстрація, вхід, налаштовуваний Google OAuth, зберігання аватарів і черга скарг для модерації."
    }
  ],
  "architecture": {
    diagram: [{"en": "Participant", "ru": "Участник", "uk": "Учасник"}, {"en": "Next.js", "ru": "Next.js", "uk": "Next.js"}, {"en": "Core API + outbox", "ru": "Core API + outbox", "uk": "Core API + outbox"}, {"en": "RabbitMQ", "ru": "RabbitMQ", "uk": "RabbitMQ"}, {"en": "Realtime / SignalR", "ru": "Realtime / SignalR", "uk": "Realtime / SignalR"}],
    "intro": {
      "en": "Poruch separates a modular Core API from Realtime and AI services. Core owns business data; the other services communicate through HTTP or broker events.",
      "ru": "В Poruch модульный Core API отделён от сервисов Realtime и AI. Core владеет бизнес-данными, остальные сервисы взаимодействуют по HTTP или через события брокера.",
      "uk": "У Poruch модульний Core API відокремлено від сервісів Realtime та AI. Core володіє бізнес-даними, решта сервісів взаємодіють через HTTP або події брокера."
    },
    "cards": [
      {
        "title": {
          "en": "Core API",
          "ru": "Core API",
          "uk": "Core API"
        },
        "body": {
          "en": "ASP.NET Core handles identity, profiles, events, participation and moderation as modules in one process. Domain models and EF Core persistence are separate projects; controllers still contain some application logic.",
          "ru": "ASP.NET Core объединяет модули аккаунтов, профилей, событий, участия и модерации в одном процессе. Доменная модель и EF Core вынесены в отдельные проекты, часть прикладной логики остаётся в контроллерах.",
          "uk": "ASP.NET Core об’єднує модулі облікових записів, профілів, подій, участі й модерації в одному процесі. Доменна модель та EF Core винесені в окремі проєкти, частина прикладної логіки залишається в контролерах."
        }
      },
      {
        "title": {
          "en": "RabbitMQ and outbox",
          "ru": "RabbitMQ и outbox",
          "uk": "RabbitMQ й outbox"
        },
        "body": {
          "en": "Core writes participation decisions, revocations and event cancellations to a transactional outbox alongside the data change. A publisher sends them to RabbitMQ with confirms and retries. Delivery is at least once.",
          "ru": "Core записывает решения по заявкам, отзыв участия и отмену события в transactional outbox вместе с изменением данных. Фоновый publisher отправляет события в RabbitMQ с подтверждениями и повторами. Доставка выполняется как минимум один раз.",
          "uk": "Core записує рішення щодо заявок, відкликання участі та скасування події в transactional outbox разом зі зміною даних. Фоновий publisher надсилає події в RabbitMQ із підтвердженнями й повторами. Доставка відбувається щонайменше один раз."
        }
      },
      {
        "title": {
          "en": "Realtime and SignalR",
          "ru": "Realtime и SignalR",
          "uk": "Realtime і SignalR"
        },
        "body": {
          "en": "A separate service checks membership with Core before chat access and sends messages to event groups. Chat history lives in its own PostgreSQL database. Redis acts as the SignalR backplane across instances and supports distributed rate limits.",
          "ru": "Отдельный сервис проверяет участие через Core перед доступом к чату и рассылает сообщения группам события. История хранится в отдельной базе PostgreSQL. Redis связывает экземпляры SignalR через backplane и поддерживает распределённые ограничения запросов.",
          "uk": "Окремий сервіс перевіряє участь через Core перед доступом до чату й розсилає повідомлення групам події. Історія зберігається в окремій базі PostgreSQL. Redis зв’язує екземпляри SignalR через backplane і підтримує розподілені обмеження запитів."
        }
      },
      {
        "title": {
          "en": "Recommendations",
          "ru": "Рекомендации",
          "uk": "Рекомендації"
        },
        "body": {
          "en": "Core selects visible candidates and calls the Python FastAPI service with a service token. The service ranks candidates for recommendations and search. Core validates returned IDs and visibility and falls back to local ranking when needed.",
          "ru": "Core выбирает доступные события и вызывает Python/FastAPI с сервисным токеном. Сервис ранжирует кандидатов для рекомендаций и поиска. Core проверяет ID и видимость результатов, при сбое использует локальное ранжирование.",
          "uk": "Core обирає доступні події та викликає Python/FastAPI із сервісним токеном. Сервіс ранжує кандидатів для рекомендацій і пошуку. Core перевіряє ID та видимість результатів, у разі збою використовує локальне ранжування."
        }
      },
      {
        "title": {
          "en": "Storage and gateway",
          "ru": "Хранилище и шлюз",
          "uk": "Сховище й шлюз"
        },
        "body": {
          "en": "PostgreSQL stores Core data and a separate Realtime database with separate credentials. Garage provides private S3-compatible avatar storage. Nginx routes requests to the web, Core and Realtime services.",
          "ru": "PostgreSQL хранит данные Core и отдельную базу Realtime с собственными учётными данными. Garage предоставляет закрытое S3-совместимое хранилище аватаров. Nginx направляет запросы к веб-клиенту, Core и Realtime.",
          "uk": "PostgreSQL зберігає дані Core та окрему базу Realtime із власними обліковими даними. Garage надає приватне S3-сумісне сховище аватарів. Nginx спрямовує запити до вебклієнта, Core і Realtime."
        }
      },
      {
        "title": {
          "en": "Web and operations",
          "ru": "Веб и инфраструктура",
          "uk": "Веб та інфраструктура"
        },
        "body": {
          "en": "The Next.js client uses REST for events and profiles and SignalR for chat. MapLibre renders the map in the browser. Docker Compose runs the services and their dependencies with health checks.",
          "ru": "Клиент Next.js использует REST для событий и профилей, SignalR для чата. MapLibre рисует карту в браузере. Docker Compose запускает сервисы и зависимости с проверками состояния.",
          "uk": "Клієнт Next.js використовує REST для подій і профілів, SignalR для чату. MapLibre малює мапу в браузері. Docker Compose запускає сервіси й залежності з перевірками стану."
        }
      }
    ],
    "flow": {
      "en": "An organizer decides on a request. Core commits the new status and outbox record together. RabbitMQ delivers the event to Realtime, which notifies the connected recipient through SignalR. Offline notification history is not yet available.",
      "ru": "Организатор решает по заявке. Core одной транзакцией сохраняет статус и запись outbox. RabbitMQ доставляет событие в Realtime, который уведомляет подключённого адресата через SignalR. Истории офлайн-уведомлений пока нет.",
      "uk": "Організатор ухвалює рішення щодо заявки. Core однією транзакцією зберігає статус і запис outbox. RabbitMQ доставляє подію в Realtime, який сповіщає підключеного адресата через SignalR. Історії офлайн-сповіщень поки немає."
    },
    "source": "https://github.com/aferapokitaysky/poruch/blob/04e2ba01299867c8a6853e8cdf733adf138b5a09/docs/architecture.md"
  },
  "tech": [
    "TypeScript",
    "React",
    "Next.js",
    "C#",
    "ASP.NET Core",
    "PostgreSQL",
    "Redis",
    "RabbitMQ",
    "SignalR",
    "FastAPI",
    "Nginx",
    "Docker"
  ],
  "notes": [
    {
      "label": "EVENTS",
      "title": {
        "en": "Core owns event and membership data",
        "ru": "Core хранит данные событий и участников",
        "uk": "Core зберігає дані подій та учасників"
      },
      "body": {
        "en": "ASP.NET Core uses EF Core and PostgreSQL for profiles, events and participation. A transactional outbox publishes decisions and cancellations through RabbitMQ.",
        "ru": "ASP.NET Core использует EF Core и PostgreSQL для профилей, событий и участия. Транзакционный outbox передаёт решения и отмены через RabbitMQ.",
        "uk": "ASP.NET Core використовує EF Core і PostgreSQL для профілів, подій та участі. Транзакційний outbox передає рішення й скасування через RabbitMQ."
      }
    },
    {
      "label": "REALTIME",
      "title": {
        "en": "Chat runs in a separate service",
        "ru": "Чат работает в отдельном сервисе",
        "uk": "Чат працює в окремому сервісі"
      },
      "body": {
        "en": "The SignalR service checks event membership through Core and stores chat history separately. Decision notifications reach connected recipients in real time.",
        "ru": "Сервис SignalR проверяет участие через Core и отдельно хранит историю чата. Уведомления о решениях получают подключённые пользователи в реальном времени.",
        "uk": "Сервіс SignalR перевіряє участь через Core й окремо зберігає історію чату. Сповіщення про рішення отримують підключені користувачі в реальному часі."
      }
    },
    {
      "label": "SEARCH",
      "title": {
        "en": "Recommendations respect visibility",
        "ru": "Рекомендации учитывают видимость",
        "uk": "Рекомендації враховують видимість"
      },
      "body": {
        "en": "Core filters candidates before calling the Python service. Public event embeddings support semantic search; local ranking remains available when AI is unavailable.",
        "ru": "Core фильтрует кандидатов перед вызовом Python-сервиса. Эмбеддинги публичных событий поддерживают семантический поиск, при недоступности AI остаётся локальное ранжирование.",
        "uk": "Core фільтрує кандидатів перед викликом Python-сервісу. Ембеддинги публічних подій підтримують семантичний пошук, за недоступності AI залишається локальне ранжування."
      }
    }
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
    architecture: {
    diagram: [{"en": "Visitor", "ru": "Посетитель", "uk": "Відвідувач"}, {"en": "React form", "ru": "Форма React", "uk": "Форма React"}, {"en": "Express API", "ru": "Express API", "uk": "Express API"}, {"en": "JSON storage", "ru": "JSON-хранилище", "uk": "JSON-сховище"}, {"en": "Telegram notification", "ru": "Уведомление Telegram", "uk": "Сповіщення Telegram"}],
      "intro": {
        "en": "A React client and an Express API share a TypeScript repository. The API serves both enquiry forms and the content editor.",
        "ru": "Клиент React и API Express находятся в одном TypeScript-репозитории. API принимает заявки и обслуживает редактор контента.",
        "uk": "Клієнт React та API Express містяться в одному TypeScript-репозиторії. API приймає заявки й обслуговує редактор контенту."
      },
      "cards": [
        {
          "title": {
            "en": "Web client",
            "ru": "Веб-клиент",
            "uk": "Вебклієнт"
          },
          "body": {
            "en": "React, Vite and Framer Motion handle pages and transitions. Typed content files provide Russian, English and Slovak copy.",
            "ru": "React, Vite и Framer Motion отвечают за страницы и переходы. Типизированные файлы содержат тексты на русском, английском и словацком.",
            "uk": "React, Vite та Framer Motion відповідають за сторінки й переходи. Типізовані файли містять тексти російською, англійською та словацькою."
          }
        },
        {
          "title": {
            "en": "Express API",
            "ru": "API Express",
            "uk": "API Express"
          },
          "body": {
            "en": "Routes handle contact and partner forms, public content and admin editing. Form endpoints validate required fields and limit repeated requests.",
            "ru": "Маршруты обрабатывают формы контактов и партнёрства, публичный контент и редактирование. Формы проверяют обязательные поля и ограничивают частые запросы.",
            "uk": "Маршрути обробляють контактні й партнерські форми, публічний контент і редагування. Форми перевіряють обов’язкові поля та обмежують часті запити."
          }
        },
        {
          "title": {
            "en": "Storage",
            "ru": "Хранение данных",
            "uk": "Зберігання даних"
          },
          "body": {
            "en": "SQLite stores services, formats, portfolio content and contact settings. The submission handler writes enquiries to a separate JSON file.",
            "ru": "SQLite хранит услуги, форматы, портфолио и контактные настройки. Обработчик заявок записывает обращения в отдельный JSON-файл.",
            "uk": "SQLite зберігає послуги, формати, портфоліо й контактні налаштування. Обробник заявок записує звернення в окремий JSON-файл."
          }
        },
        {
          "title": {
            "en": "Telegram delivery",
            "ru": "Доставка в Telegram",
            "uk": "Доставка в Telegram"
          },
          "body": {
            "en": "After saving a submission, the server sends a Telegram notification when configured. A notification failure is logged; the saved enquiry remains available.",
            "ru": "После сохранения заявки сервер отправляет уведомление в Telegram при настроенной интеграции. Ошибка уведомления записывается в лог, заявка остаётся сохранённой.",
            "uk": "Після збереження заявки сервер надсилає сповіщення в Telegram за налаштованої інтеграції. Помилка сповіщення потрапляє до журналу, заявка залишається збереженою."
          }
        },
        {
          "title": {
            "en": "Content administration",
            "ru": "Управление контентом",
            "uk": "Керування контентом"
          },
          "body": {
            "en": "Admin routes manage services, formats, images and contact details. The client uses the same public endpoints to display published content.",
            "ru": "Административные маршруты управляют услугами, форматами, изображениями и контактами. Клиент получает опубликованный контент через публичные маршруты.",
            "uk": "Адміністративні маршрути керують послугами, форматами, зображеннями й контактами. Клієнт отримує опублікований контент через публічні маршрути."
          }
        }
      ],
      "flow": {
        "en": "A visitor submits a form. Express validates and saves the enquiry, then starts the Telegram notification. The response confirms the saved submission.",
        "ru": "Посетитель отправляет форму. Express проверяет и сохраняет заявку, затем запускает уведомление в Telegram. Ответ подтверждает сохранение заявки.",
        "uk": "Відвідувач надсилає форму. Express перевіряє та зберігає заявку, потім запускає сповіщення в Telegram. Відповідь підтверджує збереження заявки."
      },
      "source": "https://github.com/aferapokitaysky/sho-events/blob/094c9e9a0ef4c0ade1b068945381e64290f5df98/README.md"
    },
    tech: ['TypeScript', 'React', 'Vite', 'Express', 'Tailwind CSS', 'Telegram API'],
    notes: [
      { label: 'CONTENT', title: localized('Text is separated from components', 'Тексты отделены от компонентов', 'Тексти відокремлені від компонентів'), body: localized('Each language has its own typed content file that implements one shared interface, so page components hold no translation conditions.', 'Для каждого языка есть отдельный типизированный файл, реализующий общий интерфейс, поэтому в компонентах страниц нет условий для переводов.', 'Для кожної мови є окремий типізований файл, що реалізує спільний інтерфейс, тому в компонентах сторінок немає умов для перекладів.') },
      { label: 'FORMS', title: localized('The lead path stays small', 'Короткий путь заявки', 'Шлях заявки залишається коротким'), body: localized('The server validates and trims the fields, rate-limits repeated requests and sends one structured Telegram message without blocking the response.', 'Сервер проверяет и очищает поля, ограничивает повторные запросы и отправляет одно структурированное сообщение в Telegram, не блокируя ответ клиенту.', 'Сервер перевіряє й очищає поля, обмежує повторні запити та надсилає одне структуроване повідомлення в Telegram, не блокуючи відповідь клієнту.') },
      { label: 'UI', title: localized('Motion supports the content', 'Анимация поддерживает контент', 'Анімація підтримує контент'), body: localized('Framer Motion transitions and a custom icon library carry the design, while forms and navigation stay conventional and keyboard accessible.', 'Переходы на Framer Motion и собственная библиотека иконок несут дизайн, а формы и навигация остаются привычными и доступны с клавиатуры.', 'Переходи на Framer Motion і власна бібліотека іконок несуть дизайн, а форми та навігація залишаються звичними й доступні з клавіатури.') }
    ]
  },
  'anonymous-creo': {
    title: 'Anonymous Creo', type: 'TELEGRAM MINI APP', year: 'PRIVATE', image: 'assets/anoncreo-logo.png', visualClass: 'creo', logo: 'assets/anoncreo-logo.png',
    liveUrl: 'https://t.me/anoncreo_bot', botUsername: 'anoncreo_bot', repoUrl: null, next: 'slate-capital',
    summary: localized('A Telegram Mini App for ordering advertising images and short videos. Customers place a brief, pay from their balance and follow the job; managers work from a separate order queue.', 'Telegram Mini App для продакшена рекламных креативов под арбитраж трафика — заказ, оплата и выдача материалов в одном боте.', 'Telegram Mini App, який виробляє рекламні креативи на замовлення для команд арбітражу трафіку — замовлення, оплата та видача матеріалів в одному боті.'),
    role: localized('Full-stack Mini App development', 'Full-stack разработка Mini App', 'Full-stack розробка Mini App'),
    scope: localized('Telegram / creative orders / admin', 'Telegram / заказы на креативы / админка', 'Telegram / замовлення на креативи / адмінка'),
    status: localized('Live Telegram bot', 'Работает в Telegram', 'Працює в Telegram'),
    problemTitle: localized('Turn one-off creative requests into a repeatable ordering flow inside Telegram.', 'Превратить разовые запросы на креативы в повторяемый процесс заказа внутри Telegram.', 'Перетворити разові запити на креативи на повторюваний процес замовлення всередині Telegram.'),
    problemBody: localized('Arbitrage teams need a steady stream of fresh ad images and short videos without emailing a studio back and forth. The whole flow had to live inside Telegram — place an order, pay from balance, track status and download the result — while managers needed their own view of the order queue, balances and referrals.', 'Командам арбитража нужен постоянный поток свежих рекламных картинок и коротких видео без переписки со студией по почте. Весь процесс должен был жить внутри Telegram — оформить заказ, оплатить с баланса, отследить статус и скачать результат, — а менеджерам требовался отдельный вид на очередь заказов, балансы и рефералов.', 'Командам арбітражу потрібен постійний потік свіжих рекламних картинок і коротких відео без листування зі студією поштою. Весь процес мав жити всередині Telegram — оформити замовлення, оплатити з балансу, відстежити статус і завантажити результат, — а менеджерам був потрібен окремий вигляд черги замовлень, балансів і рефералів.'),
    built: [
      localized('Telegram-native onboarding via Telegraf, with client and manager roles split from the first session.', 'Онбординг прямо в Telegram через Telegraf с разделением ролей клиента и менеджера с первой сессии.', 'Онбординг прямо в Telegram через Telegraf з розділенням ролей клієнта та менеджера з першої сесії.'),
      localized('An order flow for ad creatives — brief, format and quantity — paid from the in-app balance before work starts.', 'Оформление заказа на креативы — бриф, формат и количество — с оплатой с баланса приложения до начала работы.', 'Оформлення замовлення на креативи — бриф, формат і кількість — з оплатою з балансу застосунку до початку роботи.'),
      localized('Media uploads use ffmpeg to extract video posters and attempt web compression.', 'При загрузке медиа ffmpeg извлекает постеры видео и пытается сжать файлы для веба.', 'Під час завантаження медіа ffmpeg витягує постери відео й намагається стиснути файли для вебу.'),
      localized('A referral program with attributed sign-ups and balance payouts.', 'Реферальная программа с привязкой регистраций и выплатами на баланс.', 'Реферальна програма з прив’язкою реєстрацій і виплатами на баланс.'),
      localized('A separate manager view of the order queue, balances and uploaded media.', 'Отдельный интерфейс менеджера для очереди заказов, балансов и загруженных материалов.', 'Окремий інтерфейс менеджера для черги замовлень, балансів і завантажених матеріалів.')
    ],
    architecture: {
    diagram: [{"en": "Customer", "ru": "Клиент", "uk": "Клієнт"}, {"en": "Telegram Mini App", "ru": "Telegram Mini App", "uk": "Telegram Mini App"}, {"en": "Fastify API", "ru": "Fastify API", "uk": "Fastify API"}, {"en": "PostgreSQL", "ru": "PostgreSQL", "uk": "PostgreSQL"}, {"en": "Bot notification", "ru": "Уведомление бота", "uk": "Сповіщення бота"}],
      "intro": {
        "en": "Anonymous Creo combines a Telegram Mini App, a bot process and a modular Fastify API. PostgreSQL and Redis support the application; Nginx serves the web entry points.",
        "ru": "Anonymous Creo объединяет Telegram Mini App, процесс бота и модульный API Fastify. PostgreSQL и Redis обслуживают приложение, Nginx принимает веб-запросы.",
        "uk": "Anonymous Creo поєднує Telegram Mini App, процес бота й модульний API Fastify. PostgreSQL і Redis обслуговують застосунок, Nginx приймає вебзапити."
      },
      "cards": [
        {
          "title": {
            "en": "Mini App and bot",
            "ru": "Mini App и бот",
            "uk": "Mini App і бот"
          },
          "body": {
            "en": "The web client runs inside Telegram. Telegraf handles bot interactions and opens the Mini App; Telegram session data identifies the customer.",
            "ru": "Веб-клиент работает внутри Telegram. Telegraf обрабатывает сообщения бота и открывает Mini App, данные сессии Telegram определяют клиента.",
            "uk": "Вебклієнт працює в Telegram. Telegraf обробляє взаємодії бота й відкриває Mini App, дані сесії Telegram визначають клієнта."
          }
        },
        {
          "title": {
            "en": "Fastify modules",
            "ru": "Модули Fastify",
            "uk": "Модулі Fastify"
          },
          "body": {
            "en": "The API separates orders, balances, payments, support, referrals and admin operations into modules. Shared plugins handle authentication and errors.",
            "ru": "API разделяет заказы, балансы, платежи, поддержку, рефералов и админку на модули. Общие плагины обрабатывают авторизацию и ошибки.",
            "uk": "API розділяє замовлення, баланси, платежі, підтримку, рефералів і адмінку на модулі. Спільні плагіни обробляють авторизацію та помилки."
          }
        },
        {
          "title": {
            "en": "Data layer",
            "ru": "Слой данных",
            "uk": "Шар даних"
          },
          "body": {
            "en": "Prisma maps PostgreSQL records for users, orders, balance transactions and support messages. Redis provides caching and distributes chat update signals.",
            "ru": "Prisma связывает PostgreSQL с записями пользователей, заказов, операций баланса и сообщений поддержки. Redis хранит кеш и распространяет сигналы об обновлении чатов.",
            "uk": "Prisma пов’язує PostgreSQL із записами користувачів, замовлень, операцій балансу й повідомлень підтримки. Redis зберігає кеш і поширює сигнали про оновлення чатів."
          }
        },
        {
          "title": {
            "en": "Live conversations",
            "ru": "Чаты в реальном времени",
            "uk": "Чати в реальному часі"
          },
          "body": {
            "en": "Server-sent events notify open clients about chat changes. Clients fetch the updated messages through the authenticated API.",
            "ru": "Server-sent events уведомляют открытые клиенты об изменениях чата. Клиенты получают новые сообщения через авторизованный API.",
            "uk": "Server-sent events сповіщають відкриті клієнти про зміни чату. Клієнти отримують нові повідомлення через авторизований API."
          }
        },
        {
          "title": {
            "en": "Media and deployment",
            "ru": "Медиа и развёртывание",
            "uk": "Медіа й розгортання"
          },
          "body": {
            "en": "Uploads use ffmpeg for video posters and best-effort web compression. Docker Compose runs the API, bot, PostgreSQL, Redis and Nginx.",
            "ru": "При загрузке ffmpeg создаёт постеры видео и пытается сжать файлы для веба. Docker Compose запускает API, бот, PostgreSQL, Redis и Nginx.",
            "uk": "Під час завантаження ffmpeg створює постери відео й намагається стиснути файли для вебу. Docker Compose запускає API, бот, PostgreSQL, Redis і Nginx."
          }
        }
      ],
      "flow": {
        "en": "The customer opens the Mini App and submits an order. The API stores it in PostgreSQL, updates the balance as applicable and notifies the team through Telegram.",
        "ru": "Клиент открывает Mini App и отправляет заказ. API сохраняет его в PostgreSQL, при необходимости обновляет баланс и уведомляет команду через Telegram.",
        "uk": "Клієнт відкриває Mini App і надсилає замовлення. API зберігає його в PostgreSQL, за потреби оновлює баланс і сповіщає команду через Telegram."
      }
    },
    tech: ['TypeScript', 'Fastify', 'PostgreSQL', 'Prisma', 'Redis', 'Telegram API', 'ffmpeg', 'Docker'],
    notes: [
      { label: 'ACCESS', title: localized('Telegram is the entry point', 'Telegram — точка входа', 'Telegram — точка входу'), body: localized('The Mini App uses Telegram identity via Telegraf for the first session and maps it to internal roles and permissions.', 'Mini App использует Telegram-профиль через Telegraf при первом входе и связывает его с внутренними ролями и правами.', 'Mini App використовує Telegram-профіль через Telegraf при першому вході та пов’язує його з внутрішніми ролями й правами.') },
      { label: 'MEDIA', title: localized('Video previews use ffmpeg', 'Превью видео создаются через ffmpeg', 'Прев’ю відео створюються через ffmpeg'), body: localized('The upload handler extracts a poster and attempts web compression. If compression fails or times out, the original file is retained.', 'При загрузке обработчик извлекает постер и пытается сжать видео для веба. При ошибке или тайм-ауте остаётся исходный файл.', 'Під час завантаження обробник витягує постер і намагається стиснути відео для вебу. У разі помилки чи тайм-ауту залишається вихідний файл.') },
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
    architecture: {
    diagram: [{"en": "Editor", "ru": "Редактор", "uk": "Редактор"}, {"en": "Admin panel", "ru": "Админка", "uk": "Адмінка"}, {"en": "Express API", "ru": "Express API", "uk": "Express API"}, {"en": "PostgreSQL", "ru": "PostgreSQL", "uk": "PostgreSQL"}, {"en": "Public site", "ru": "Публичный сайт", "uk": "Публічний сайт"}],
      "intro": {
        "en": "A single Express application serves the public site, admin pages and API. PostgreSQL stores offers and admin accounts.",
        "ru": "Одно приложение Express обслуживает сайт, админку и API. PostgreSQL хранит предложения и учётные записи администратора.",
        "uk": "Один застосунок Express обслуговує сайт, адмінку й API. PostgreSQL зберігає пропозиції та облікові записи адміністратора."
      },
      "cards": [
        {
          "title": {
            "en": "Public site",
            "ru": "Публичный сайт",
            "uk": "Публічний сайт"
          },
          "body": {
            "en": "HTML, CSS and JavaScript render the bilingual landing and offer cards. The client switches between Russian and English.",
            "ru": "HTML, CSS и JavaScript показывают двуязычный лендинг и карточки предложений. Клиент переключает русский и английский.",
            "uk": "HTML, CSS і JavaScript показують двомовний лендинг і картки пропозицій. Клієнт перемикає російську й англійську."
          }
        },
        {
          "title": {
            "en": "Admin API",
            "ru": "API админки",
            "uk": "API адмінки"
          },
          "body": {
            "en": "Express routes manage offers and authentication. JWT sessions in httpOnly cookies and bcrypt password hashes protect admin actions.",
            "ru": "Маршруты Express управляют предложениями и входом. JWT-сессии в httpOnly cookies и хеши bcrypt защищают действия администратора.",
            "uk": "Маршрути Express керують пропозиціями та входом. JWT-сесії в httpOnly cookies і хеші bcrypt захищають дії адміністратора."
          }
        },
        {
          "title": {
            "en": "Database",
            "ru": "База данных",
            "uk": "База даних"
          },
          "body": {
            "en": "The pg connection pool reads and writes PostgreSQL. If the database is unavailable at startup, the server can use an in-memory store; those changes are temporary.",
            "ru": "Пул pg читает и записывает PostgreSQL. При недоступности базы на старте сервер может использовать память процесса, где изменения временные.",
            "uk": "Пул pg читає та записує PostgreSQL. Якщо база недоступна під час запуску, сервер може використовувати пам’ять процесу, де зміни тимчасові."
          }
        },
        {
          "title": {
            "en": "Localized metadata",
            "ru": "Метаданные языков",
            "uk": "Метадані мов"
          },
          "body": {
            "en": "Express serves localized HTML for /en, replacing title, description and social metadata before sending the page to crawlers.",
            "ru": "Express отдаёт HTML для /en с переведёнными заголовком, описанием и социальными метатегами до отправки страницы роботам.",
            "uk": "Express віддає HTML для /en із перекладеними заголовком, описом і соціальними метатегами до надсилання сторінки роботам."
          }
        },
        {
          "title": {
            "en": "Deployment",
            "ru": "Развёртывание",
            "uk": "Розгортання"
          },
          "body": {
            "en": "Docker Compose runs the application and PostgreSQL. The repository includes an Nginx reverse-proxy configuration.",
            "ru": "Docker Compose запускает приложение и PostgreSQL. В репозитории есть конфигурация обратного прокси Nginx.",
            "uk": "Docker Compose запускає застосунок і PostgreSQL. У репозиторії є конфігурація зворотного проксі Nginx."
          }
        }
      ],
      "flow": {
        "en": "An editor changes an offer in the admin preview and saves through the API. The public page reads the updated offer from the active store.",
        "ru": "Редактор меняет предложение в предпросмотре и сохраняет его через API. Публичная страница читает обновлённое предложение из хранилища.",
        "uk": "Редактор змінює пропозицію в попередньому перегляді та зберігає її через API. Публічна сторінка читає оновлену пропозицію зі сховища."
      },
      "source": "https://github.com/aferapokitaysky/slate-capital-site/blob/3a8848a3a6278b9b6b35e06d00d906daaff40fab/README.md"
    },
    tech: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Nginx'],
    notes: [
      { label: 'EDITOR', title: localized('Preview matches the public card 1:1', 'Превью совпадает с карточкой 1-в-1', 'Прев’ю збігається з карткою 1-в-1'), body: localized('The split-screen editor renders the same card component the site uses and lets the owner switch preview language before saving.', 'Редактор со сплит-экраном использует тот же компонент карточки, что и сайт, и позволяет переключить язык превью до сохранения.', 'Редактор зі спліт-екраном використовує той самий компонент картки, що і сайт, і дозволяє перемкнути мову прев’ю до збереження.') },
      { label: 'SHARING', title: localized('Metadata is set before HTML is sent', 'Метаданные готовы до отдачи HTML', 'Метадані готові до відправки HTML'), body: localized('Server middleware injects locale-specific Open Graph and Twitter tags so messenger crawlers and search engines receive the correct preview per language.', 'Серверный мидлвар подставляет метатеги Open Graph и Twitter под нужную локаль, поэтому краулеры мессенджеров и поисковики получают корректное превью на каждом языке.', 'Серверний мідлвар підставляє метатеги Open Graph і Twitter під потрібну локаль, тому краулери месенджерів і пошукові системи отримують коректне прев’ю кожною мовою.') },
      { label: 'RESILIENCE', title: localized('The admin still works without a database', 'Админка работает и без базы данных', 'Адмінка працює і без бази даних'), body: localized('If PostgreSQL is unreachable, the server falls back to a secure in-memory store seeded from .env, so local development and demos never hard-fail.', 'Если PostgreSQL недоступен, сервер переключается на защищённое in-memory хранилище на основе .env, поэтому локальная разработка и демо не падают.', 'Якщо PostgreSQL недоступний, сервер перемикається на захищене in-memory сховище на основі .env, тому локальна розробка та демо ніколи не падають.') }
    ]
  },
  player: {
    title: 'Aferapokitaysky Player', type: 'DESKTOP APPLICATION', year: '2026', image: 'assets/logo.png', visualClass: 'player', logo: 'assets/logo.png',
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
    architecture: {
    diagram: [{"en": "Listener", "ru": "Слушатель", "uk": "Слухач"}, {"en": "SwiftUI controls", "ru": "Интерфейс SwiftUI", "uk": "Інтерфейс SwiftUI"}, {"en": "PlayerViewModel", "ru": "PlayerViewModel", "uk": "PlayerViewModel"}, {"en": "AVPlayer", "ru": "AVPlayer", "uk": "AVPlayer"}, {"en": "Playback state", "ru": "Состояние плеера", "uk": "Стан плеєра"}],
      "intro": {
        "en": "The macOS application uses a Swift view model for playback and library state. A separate Windows prototype uses Tauri and Svelte.",
        "ru": "В macOS-приложении состояние плеера и библиотеки хранит Swift view model. Отдельный прототип Windows использует Tauri и Svelte.",
        "uk": "У macOS-застосунку стан плеєра й бібліотеки зберігає Swift view model. Окремий прототип Windows використовує Tauri та Svelte."
      },
      "cards": [
        {
          "title": {
            "en": "Native interface",
            "ru": "Нативный интерфейс",
            "uk": "Нативний інтерфейс"
          },
          "body": {
            "en": "SwiftUI renders the library and player controls. AppKit manages desktop windows and the compact notch player.",
            "ru": "SwiftUI отображает библиотеку и управление плеером. AppKit управляет окнами и компактным плеером у выреза экрана.",
            "uk": "SwiftUI відображає бібліотеку й керування плеєром. AppKit керує вікнами та компактним плеєром біля вирізу екрана."
          }
        },
        {
          "title": {
            "en": "Playback state",
            "ru": "Состояние воспроизведения",
            "uk": "Стан відтворення"
          },
          "body": {
            "en": "PlayerViewModel coordinates AVPlayer, the current track, seek, repeat and shuffle. A time observer updates playback progress.",
            "ru": "PlayerViewModel координирует AVPlayer, текущий трек, перемотку, повтор и перемешивание. Наблюдатель времени обновляет прогресс.",
            "uk": "PlayerViewModel координує AVPlayer, поточний трек, перемотування, повтор і перемішування. Спостерігач часу оновлює прогрес."
          }
        },
        {
          "title": {
            "en": "Library and accounts",
            "ru": "Библиотека и аккаунты",
            "uk": "Бібліотека й облікові записи"
          },
          "body": {
            "en": "Local library data is persisted by the app. Spotify and SoundCloud login flows store session credentials in macOS Keychain.",
            "ru": "Приложение сохраняет локальную библиотеку. Вход в Spotify и SoundCloud сохраняет данные сессии в macOS Keychain.",
            "uk": "Застосунок зберігає локальну бібліотеку. Вхід у Spotify та SoundCloud зберігає дані сесії в macOS Keychain."
          }
        },
        {
          "title": {
            "en": "Terminal and build",
            "ru": "Терминал и сборка",
            "uk": "Термінал і збірка"
          },
          "body": {
            "en": "The --cli entry point exposes playback and library controls in a terminal. build.sh compiles Swift sources with swiftc.",
            "ru": "Режим --cli открывает управление плеером и библиотекой в терминале. build.sh компилирует Swift-код через swiftc.",
            "uk": "Режим --cli відкриває керування плеєром і бібліотекою в терміналі. build.sh компілює Swift-код через swiftc."
          }
        },
        {
          "title": {
            "en": "Windows prototype",
            "ru": "Прототип Windows",
            "uk": "Прототип Windows"
          },
          "body": {
            "en": "Svelte communicates with a Rust/Tauri shell through commands. Playback and frequency data are simulated in this prototype.",
            "ru": "Svelte общается с оболочкой Rust/Tauri через команды. Воспроизведение и частоты в этом прототипе имитируются.",
            "uk": "Svelte спілкується з оболонкою Rust/Tauri через команди. Відтворення й частоти в цьому прототипі імітуються."
          }
        }
      ],
      "flow": {
        "en": "A play action reaches PlayerViewModel, which loads an AVPlayer item. Progress updates flow back to the main and mini-player views.",
        "ru": "Команда воспроизведения поступает в PlayerViewModel, который загружает элемент AVPlayer. Прогресс возвращается в основной и компактный интерфейсы.",
        "uk": "Команда відтворення надходить до PlayerViewModel, який завантажує елемент AVPlayer. Прогрес повертається в основний і компактний інтерфейси."
      },
      "source": "https://github.com/aferapokitaysky/music-player/blob/7c44fe40eef4348fa0273199e540fc2958f86ba5/README.md"
    },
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
    architecture: {
    diagram: [{"en": "Network traffic", "ru": "Сетевой трафик", "uk": "Мережевий трафік"}, {"en": "Npcap / C++", "ru": "Npcap / C++", "uk": "Npcap / C++"}, {"en": "Capture layer", "ru": "Слой захвата", "uk": "Шар захоплення"}, {"en": "Loupe.Core", "ru": "Loupe.Core", "uk": "Loupe.Core"}, {"en": "WPF interface", "ru": "Интерфейс WPF", "uk": "Інтерфейс WPF"}],
      "intro": {
        "en": "Loupe is a Windows desktop application with a native capture engine, managed analysis libraries and a separate HTTP proxy module.",
        "ru": "Loupe — настольное приложение Windows с нативным захватом, управляемыми библиотеками анализа и отдельным модулем HTTP-прокси.",
        "uk": "Loupe — настільний застосунок Windows із нативним захопленням, керованими бібліотеками аналізу й окремим модулем HTTP-проксі."
      },
      "cards": [
        {
          "title": {
            "en": "Native capture",
            "ru": "Нативный захват",
            "uk": "Нативне захоплення"
          },
          "body": {
            "en": "C++ wraps Npcap capture and BPF filtering behind a C ABI. Loupe.Capture connects it to C# and maps Windows sockets to processes.",
            "ru": "C++ оборачивает захват Npcap и фильтры BPF в C ABI. Loupe.Capture связывает его с C# и сопоставляет сокеты Windows с процессами.",
            "uk": "C++ обгортає захоплення Npcap і фільтри BPF у C ABI. Loupe.Capture пов’язує його з C# і зіставляє сокети Windows із процесами."
          }
        },
        {
          "title": {
            "en": "Packet analysis",
            "ru": "Анализ пакетов",
            "uk": "Аналіз пакетів"
          },
          "body": {
            "en": "Loupe.Core parses protocol fields, reconstructs TCP streams and learns host names from observed DNS, TLS and HTTP data.",
            "ru": "Loupe.Core разбирает поля протоколов, собирает TCP-потоки и извлекает имена хостов из наблюдаемых DNS, TLS и HTTP.",
            "uk": "Loupe.Core розбирає поля протоколів, збирає TCP-потоки й дістає імена хостів зі спостережуваних DNS, TLS та HTTP."
          }
        },
        {
          "title": {
            "en": "HTTP proxy",
            "ru": "HTTP-прокси",
            "uk": "HTTP-проксі"
          },
          "body": {
            "en": "Loupe.Proxy handles explicitly routed HTTP(S) traffic, local certificates and request replay. HTTPS inspection requires installing the local CA and configuring routing.",
            "ru": "Loupe.Proxy обрабатывает явно направленный HTTP(S)-трафик, локальные сертификаты и повтор запросов. Для анализа HTTPS нужно установить локальный CA и настроить маршрутизацию.",
            "uk": "Loupe.Proxy обробляє явно спрямований HTTP(S)-трафік, локальні сертифікати й повтор запитів. Для аналізу HTTPS треба встановити локальний CA та налаштувати маршрутизацію."
          }
        },
        {
          "title": {
            "en": "Desktop UI",
            "ru": "Интерфейс",
            "uk": "Інтерфейс"
          },
          "body": {
            "en": "WPF views bind to C# view models for packet lists, host groups, proxy requests and saved sessions.",
            "ru": "Представления WPF связаны с C# view models для списков пакетов, групп хостов, прокси-запросов и сессий.",
            "uk": "Представлення WPF пов’язані з C# view models для списків пакетів, груп хостів, проксі-запитів і сесій."
          }
        },
        {
          "title": {
            "en": "Portable sessions",
            "ru": "Переносимые сессии",
            "uk": "Переносні сесії"
          },
          "body": {
            "en": "Capture files use classic PCAP. Proxy sessions can export HTTP exchanges to HAR for other debugging tools.",
            "ru": "Захват сохраняется в классическом PCAP. Сессии прокси экспортируют HTTP-обмены в HAR для других инструментов отладки.",
            "uk": "Захоплення зберігається у класичному PCAP. Сесії проксі експортують HTTP-обміни в HAR для інших інструментів налагодження."
          }
        }
      ],
      "flow": {
        "en": "Npcap delivers frames to the capture layer. Core parses and groups them, then the WPF interface displays packet and host rows.",
        "ru": "Npcap передаёт кадры слою захвата. Core разбирает и группирует их, затем WPF показывает пакеты и хосты.",
        "uk": "Npcap передає кадри шару захоплення. Core розбирає та групує їх, потім WPF показує пакети й хости."
      },
      "source": "https://github.com/aferapokitaysky/Loupe/blob/7b7a27eebf0ae3d8474935785338c4f1c5eac256/README.md"
    },
    tech: ['C#', '.NET 8', 'C++', 'WPF', 'Npcap'],
    notes: [
      { label: 'CAPTURE', title: localized('Names come from the capture itself', 'Домен определяется по самому трафику', 'Домен визначається із самого трафіку'), body: localized('Loupe reads DNS answers, TLS SNI and HTTP Host fields. It does not issue a reverse lookup for every address, which could expose the capture to an external resolver.', 'Loupe использует DNS-ответы, TLS SNI и HTTP Host. Обратные запросы для каждого адреса не выполняются: они могли бы раскрыть данные захвата внешнему DNS-серверу.', 'Loupe використовує DNS-відповіді, TLS SNI та HTTP Host. Зворотні запити для кожної адреси не виконуються: вони могли б розкрити дані захоплення зовнішньому DNS-серверу.') },
      { label: 'HTTPS', title: localized('Inspection is explicit, not passive', 'HTTPS-анализ запускается явно', 'Аналіз HTTPS запускається явно'), body: localized('The proxy only inspects traffic a user deliberately routes through it after choosing to trust its local certificate. Pinned apps can be excluded from decryption and continue through an opaque TLS tunnel.', 'Прокси анализирует только трафик, который пользователь сам направил через него после установки локального сертификата. Для приложений с certificate pinning можно отключить расшифровку и оставить TLS-туннель без просмотра содержимого.', 'Проксі аналізує лише трафік, який користувач сам скерував через нього після встановлення локального сертифіката. Для програм із certificate pinning можна вимкнути розшифрування й залишити TLS-тунель без перегляду вмісту.') },
      { label: 'EXPORT', title: localized('Captures stay portable', 'Дамп остаётся переносимым', 'Дамп залишається переносним'), body: localized('Packet sessions use the classic PCAP format; proxy requests can be exported as HAR 1.2. Both formats can be opened by established network and browser-debugging tools.', 'Сетевые сессии сохраняются в классическом PCAP, а запросы прокси можно экспортировать в HAR 1.2. Оба формата открываются в привычных инструментах анализа сети и браузерной отладки.', 'Мережеві сесії зберігаються у класичному PCAP, а запити проксі можна експортувати у HAR 1.2. Обидва формати відкриваються у звичних інструментах аналізу мережі та браузерного налагодження.') }
    ]
  },
  'kpk-alert': {
    title: 'KGTA Alert', type: localized('CAMPUS ALERT SYSTEM', 'СИСТЕМА ОПОВЕЩЕНИЯ', 'СИСТЕМА ОПОВІЩЕННЯ'), year: '2026', image: 'assets/kpk-logo-512.png', visualClass: 'alert', logo: 'assets/kpk-logo-512.png',
    liveUrl: null, repoUrl: 'https://github.com/aferapokitaysky/kpk-alert', next: '0xdash', internal: true,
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
    architecture: {
    diagram: [{"en": "Operator", "ru": "Оператор", "uk": "Оператор"}, {"en": "Watcher API", "ru": "Watcher API", "uk": "Watcher API"}, {"en": "PostgreSQL / outbox", "ru": "PostgreSQL / outbox", "uk": "PostgreSQL / outbox"}, {"en": "Windows Edge Agent", "ru": "Windows Edge Agent", "uk": "Windows Edge Agent"}, {"en": "Playback receipt", "ru": "Подтверждение звука", "uk": "Підтвердження звуку"}],
      "intro": {
        "en": "Watcher runs centrally while Windows Edge Agents operate beside the audio equipment. The operator PWA communicates with Watcher over HTTPS.",
        "ru": "Watcher работает централизованно, Windows Edge Agent — рядом с аудиооборудованием. Операторская PWA обращается к Watcher по HTTPS.",
        "uk": "Watcher працює централізовано, Windows Edge Agent — біля аудіообладнання. Операторська PWA звертається до Watcher через HTTPS."
      },
      "cards": [
        {
          "title": {
            "en": "Watcher API",
            "ru": "API Watcher",
            "uk": "API Watcher"
          },
          "body": {
            "en": "ASP.NET Core handles sessions, roles, locations, scenarios and commands. Domain rules and PostgreSQL infrastructure live in separate .NET projects.",
            "ru": "ASP.NET Core управляет сессиями, ролями, корпусами, сценариями и командами. Доменные правила и инфраструктура PostgreSQL вынесены в отдельные .NET-проекты.",
            "uk": "ASP.NET Core керує сесіями, ролями, корпусами, сценаріями й командами. Доменні правила та інфраструктуру PostgreSQL винесено в окремі .NET-проєкти."
          }
        },
        {
          "title": {
            "en": "Operator PWA",
            "ru": "Пульт оператора",
            "uk": "Пульт оператора"
          },
          "body": {
            "en": "React and TypeScript display permitted scenarios and delivery history. The server checks permissions for each operation.",
            "ru": "React и TypeScript показывают разрешённые сценарии и историю доставки. Сервер проверяет права на каждую операцию.",
            "uk": "React і TypeScript показують дозволені сценарії та історію доставки. Сервер перевіряє права на кожну операцію."
          }
        },
        {
          "title": {
            "en": "Edge Agent",
            "ru": "Edge Agent",
            "uk": "Edge Agent"
          },
          "body": {
            "en": "A Windows service receives commands over an authenticated connection and records local state in SQLite. Playback and receipt are reported separately.",
            "ru": "Windows-служба получает команды по аутентифицированному соединению и хранит локальное состояние в SQLite. Получение и воспроизведение подтверждаются отдельно.",
            "uk": "Windows-служба отримує команди через автентифіковане з’єднання й зберігає локальний стан у SQLite. Отримання та відтворення підтверджуються окремо."
          }
        },
        {
          "title": {
            "en": "Delivery and audit",
            "ru": "Доставка и аудит",
            "uk": "Доставка й аудит"
          },
          "body": {
            "en": "PostgreSQL stores commands, target deliveries and audit events. A background worker materializes deliveries from the outbox and another sends due commands to connected nodes.",
            "ru": "PostgreSQL хранит команды, доставки по узлам и аудит. Фоновый обработчик создаёт записи доставки из outbox, другой отправляет готовые команды подключённым узлам.",
            "uk": "PostgreSQL зберігає команди, доставки за вузлами й аудит. Фоновий обробник створює записи доставки з outbox, інший надсилає готові команди підключеним вузлам."
          }
        },
        {
          "title": {
            "en": "Connection and limits",
            "ru": "Соединение и ограничения",
            "uk": "З’єднання й обмеження"
          },
          "body": {
            "en": "Nodes use WSS and HTTPS with mTLS. Automatic dispatch is disabled by default; the documentation records remaining device onboarding and audio hardware checks.",
            "ru": "Узлы используют WSS и HTTPS с mTLS. Автоматическая отправка по умолчанию выключена; документация отмечает оставшиеся задачи подключения устройств и проверки аудиооборудования.",
            "uk": "Вузли використовують WSS і HTTPS з mTLS. Автоматичне надсилання типово вимкнене, документація фіксує решту завдань підключення пристроїв і перевірки аудіообладнання."
          }
        }
      ],
      "flow": {
        "en": "Watcher records an approved command and its outbox entry. Delivery workers send it to the target node, which reports receipt and playback as separate events.",
        "ru": "Watcher записывает разрешённую команду и outbox. Обработчики доставки отправляют её целевому узлу, который отдельно сообщает о получении и воспроизведении.",
        "uk": "Watcher записує дозволену команду й outbox. Обробники доставки надсилають її цільовому вузлу, який окремо повідомляє про отримання та відтворення."
      },
      "source": "https://github.com/aferapokitaysky/kpk-alert/blob/950e4a2caf3f826f5f78b1d6f76f1193ce497514/docs/architecture.md"
    },
    tech: ['C#', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL', 'SQLite', 'Docker', 'Google OAuth'],
    notes: [
      { label: localized('DELIVERY', 'ДОСТАВКА', 'ДОСТАВКА'), title: localized('A sent command is not a played announcement', 'Отправленная команда — ещё не объявление', 'Надіслана команда — це ще не оголошення'), body: localized('The operator sees separate server, device and playback states. If the audio node does not acknowledge playback, the command remains unconfirmed.', 'Пульт отдельно показывает статус сервера, устройства и воспроизведения. Без подтверждения аудиоузла команда остаётся неподтверждённой.', 'Пульт окремо показує статус сервера, пристрою та відтворення. Без підтвердження аудіовузла команда залишається непідтвердженою.') },
      { label: localized('OFFLINE', 'БЕЗ СВЯЗИ', 'БЕЗ ЗВ’ЯЗКУ'), title: localized('The audio service runs beside the speakers', 'Служба работает рядом с аудиооборудованием', 'Служба працює поруч з аудіообладнанням'), body: localized('The Windows service stores processed commands and pending receipts locally. It can continue its local playback work while the server is unreachable, then send queued receipts when connectivity returns. The operator PWA still requires a connection to the server.', 'Windows-служба хранит обработанные команды и квитанции на узле. Она продолжает локальную работу при недоступности сервера и отправляет накопленные квитанции после восстановления связи. Для операторской PWA соединение с сервером по-прежнему необходимо.', 'Windows-служба зберігає оброблені команди та квитанції на вузлі. Вона продовжує локальну роботу за недоступності сервера й надсилає накопичені квитанції після відновлення зв’язку. Для операторської PWA з’єднання із сервером залишається необхідним.') },
      { label: localized('SAFETY', 'БЕЗОПАСНОСТЬ', 'БЕЗПЕКА'), title: localized('Automatic alert dispatch is off by default', 'Автоматическая отправка тревог выключена', 'Автоматичне надсилання тривог вимкнене'), body: localized('The project documentation requires the college to approve alert sources and scenarios, name responsible operators and check the audio equipment before automatic dispatch is enabled.', 'По документации колледж должен утвердить источники и сценарии тревог, назначить ответственных операторов и проверить аудиооборудование до включения автоматической отправки.', 'За документацією коледж має затвердити джерела й сценарії тривог, призначити відповідальних операторів і перевірити аудіообладнання до ввімкнення автоматичного надсилання.') }
    ]
  },

};

const copy = {
  openBot: localized('Open bot', 'Открыть бота', 'Відкрити бота'),
  diagram: localized('How it works', 'Как устроено', 'Як влаштовано'),
  architecture: localized('System architecture', 'Архитектура системы', 'Архітектура системи'),
  dataFlow: localized('How data moves', 'Как проходят данные', 'Як проходять дані'),
  architectureSource: localized('Architecture documentation ↗', 'Документация архитектуры ↗', 'Документація архітектури ↗'),
  back: localized('Home', 'На главную', 'На головну'), open: localized('Open site', 'Открыть сайт', 'Відкрити сайт'), projectFile: localized('Project file', 'Карточка проекта', 'Картка проєкту'),
  navWork: localized('Work', 'Работы', 'Роботи'), navStack: localized('Stack', 'Стек', 'Стек'), navSecurity: localized('Security', 'Безопасность', 'Безпека'), navAbout: localized('About', 'Обо мне', 'Про мене'), return: localized('Back to portfolio', 'Вернуться', 'Повернутися'),
  role: localized('Role', 'Роль', 'Роль'), scope: localized('Scope', 'Объём', 'Обсяг'), status: localized('Status', 'Статус', 'Статус'), inside: localized('Inside the project', 'О проекте', 'Про проєкт'),
  task: localized('The task', 'Задача', 'Задача'), built: localized('What I built', 'Что сделано', 'Що зроблено'), technology: localized('Technology', 'Технологии', 'Технології'),
  stackHeading: localized('Tools used in this project.', 'Инструменты, использованные в проекте.', 'Інструменти, використані в проєкті.'), stackBody: localized('Only the technologies that had a clear job in the product.', 'Только технологии, у которых была конкретная задача в продукте.', 'Лише технології, які мали конкретне завдання в продукті.'),
  notes: localized('Technical decisions', 'Технические решения', 'Технічні рішення'), next: localized('Another project', 'Другой проект', 'Інший проєкт'), nextAction: localized('View case', 'Открыть кейс', 'Відкрити кейс'), contact: localized('Contact', 'Связаться', 'Зв’язатися'),
  github: localized('Source on GitHub', 'Код на GitHub', 'Код на GitHub'), detailsUnavailable: localized('Private project', 'Закрытый проект', 'Закритий проєкт'), projectTool: localized('PROJECT TOOL', 'ТЕХНОЛОГИЯ ПРОЕКТА', 'ТЕХНОЛОГІЯ ПРОЄКТУ')
};

document.addEventListener('DOMContentLoaded', () => {
  const requestedKey = document.body.dataset.project || new URLSearchParams(window.location.search).get('project');
  const key = Object.hasOwn(projects, requestedKey) ? requestedKey : '0xdash';
  const project = projects[key];
  let language = 'en';
  try {
    language = localStorage.getItem('portfolio-language') || 'en';
  } catch {
    // Локальная страница остаётся доступной, даже если браузер блокирует хранилище.
  }
  const pick = (value) => typeof value === 'string' ? value : (value[language] || value.en);
  const byId = (id) => document.getElementById(id);

  const saveLanguage = (selected) => {
    try {
      localStorage.setItem('portfolio-language', selected);
    } catch {
      // Переключение языка не должно зависеть от сохранения настройки.
    }
  };

  const render = () => {
    document.documentElement.lang = language;
    const pageTitle = `${project.title} — ptrkxlord`;
    const pageUrl = `https://portfolio.aferapokitaysky.app/project-${key}.html`;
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
    langButtons.forEach((button) => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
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

    const actions = byId('case-actions');
    actions.replaceChildren();
    if (project.botUsername) {
      const link = createLink(project.liveUrl, '', 'case-action case-action-primary case-action-bot', 'Telegram');
      const icon = document.createElement('img');
      icon.src = 'assets/icons/telegram.svg';
      icon.alt = '';
      const label = document.createElement('span');
      label.textContent = pick(copy.openBot);
      const username = document.createElement('small');
      username.textContent = `@${project.botUsername}`;
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      link.append(icon, label, username, arrow);
      actions.appendChild(link);
    } else if (project.liveUrl) {
      actions.appendChild(createLink(project.liveUrl, `${pick(copy.open)} ↗`, 'case-action case-action-primary', 'Open'));
    }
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

    const architecture = project.architecture;
    byId('case-architecture').hidden = !architecture;
    if (architecture) {
      byId('architecture-intro').textContent = pick(architecture.intro);
      byId('architecture-flow').textContent = pick(architecture.flow);
      const source = byId('architecture-source');
      source.hidden = !architecture.source;
      if (architecture.source) source.href = architecture.source;
      const diagram = byId('architecture-diagram');
      diagram.replaceChildren();
      const heading = document.createElement('p');
      heading.className = 'diagram-heading';
      heading.textContent = pick(copy.diagram);
      const list = document.createElement('ol');
      list.className = 'diagram-steps';
      architecture.diagram.forEach((step) => {
        const item = document.createElement('li');
        item.textContent = pick(step);
        list.appendChild(item);
      });
      diagram.append(heading, list);
      const grid = byId('architecture-grid');
      grid.replaceChildren();
      architecture.cards.forEach((component) => {
        const article = document.createElement('article');
        const title = document.createElement('h3');
        const body = document.createElement('p');
        title.textContent = pick(component.title);
        body.textContent = pick(component.body);
        article.append(title, body);
        grid.appendChild(article);
      });
    }

    const techGrid = byId('case-tech-grid');
    techGrid.replaceChildren();
    project.tech.forEach((technology) => {
      const card = document.createElement('div');
      card.className = 'case-tech-card';
      const slug = technologyIcons[technology];
      if (slug) {
        const icon = document.createElement('img');
        icon.src = `assets/icons/${slug}.svg`;
        icon.alt = '';
        icon.loading = 'lazy';
        icon.setAttribute('aria-hidden', 'true');
        card.appendChild(icon);
      }
      const name = document.createElement('span');
      name.textContent = technology;
      card.appendChild(name);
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
    byId('case-next-link').href = `project-${project.next}.html`;
    const nextImage = byId('case-next-image');
    nextImage.src = nextProject.logo || nextProject.image;
    nextImage.alt = `${nextProject.title} ${nextProject.logo ? 'logo' : 'preview'}`;
    nextImage.closest('.case-next-thumb').className = `case-next-thumb ${nextProject.visualClass}${nextProject.logo ? ' has-logo' : ''}`;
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
      saveLanguage(language);
      render();
      registerReveals();
    });
  });

  const progress = byId('case-progress');
  window.addEventListener('scroll', () => {
    const scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollLimit > 0 ? window.scrollY / scrollLimit : 0})`;
  }, { passive: true });

  byId('case-year-current').textContent = new Date().getFullYear();
  render();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealObserver = reducedMotion || !('IntersectionObserver' in window) ? null : new IntersectionObserver((entries) => {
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
