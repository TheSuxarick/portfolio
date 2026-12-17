// Projects Data Structure
// Categories: 'ai', 'automation', 'devops', 'hardware'
// Media types supported: 'image', 'video', 'youtube', 'audio'

const PROTO = 'https' + '://';

const projectsData = [
    {
        id: 101,
        featured: true,
        category: "automation",
        badgeEn: "Production · Kcell JSC",
        badgeRu: "Продакшн · Kcell JSC",
        titleEn: "Enterprise RPA Fleet & Multi-Server CI/CD — Kcell JSC",
        titleRu: "Флот RPA-ботов и Multi-Server CI/CD — Kcell JSC",
        descEn: "Operated and scaled 63+ production Python/Selenium RPA bots automating enterprise B2B and internal telecom workflows. Engineered versioned GitLab CI/CD v3 multi-server deployment pipelines, built Filebeat/ELK/Grafana observability with Telegram alerting for 20+ critical bots, developed procurement parsers (Samruk, 2GIS), and automated B2B eSIM workflows generating 6,000+ QR codes.",
        descRu: "Поддерживал и развивал 63+ продакшн Python/Selenium RPA-ботов для B2B и внутренних процессов телекома. Спроектировал версионируемый GitLab CI/CD v3 деплой на несколько серверов, внедрил мониторинг Filebeat/ELK/Grafana с алертами в Telegram для 20+ критичных ботов, разработал парсеры (Samruk, 2GIS) и автоматизировал B2B-генерацию 6,000+ eSIM QR-кодов.",
        metrics: [
            { value: "63+", labelEn: "Prod RPA Bots", labelRu: "Ботов в проде" },
            { value: "20+", labelEn: "ELK / Grafana Alerts", labelRu: "Под мониторингом" },
            { value: "6,000+", labelEn: "B2B eSIM QR Codes", labelRu: "B2B eSIM QR-кодов" },
            { value: "CI/CD v3", labelEn: "Multi-Server Deploy", labelRu: "Мультисервер деплой" }
        ],
        ndaNoteEn: "NDA · Enterprise Production Metrics",
        ndaNoteRu: "NDA · Метрики продакшна",
        media: [],
        tech: ["Python", "Selenium", "Playwright", "GitLab CI/CD", "ELK / Filebeat", "Grafana", "Prometheus", "PostgreSQL", "Linux"],
        links: []
    },
    {
        id: 1,
        featured: true,
        category: "ai",
        badgeEn: "Internship · FinReg Agency",
        badgeRu: "Стажировка · АРРФР",
        titleEn: "Enterprise AI Assistant & Data Pipeline — FinReg Agency",
        titleRu: "Корпоративный AI-ассистент и пайплайн данных — АРРФР",
        descEn: "Built two end-to-end systems on n8n: a full RAG pipeline (web scraping, embeddings, PostgreSQL/PGVector retrieval) and an automated reporting engine integrating GLPI and Bitrix24 via reverse-engineered APIs with Ollama LLM extraction from .docx files. Solved concurrency race conditions using PostgreSQL distributed locking and a PULL-based architecture to comply with strict network isolation.",
        descRu: "Реализовал две системы на n8n: полноценный RAG-конвейер (скрапинг, эмбеддинги, PostgreSQL/PGVector) и автоматическую генерацию отчётов с интеграцией GLPI и Bitrix24 через реверс-инжиниринг API и извлечением данных из .docx через Ollama LLM. Решил проблемы гонок с помощью распределённых блокировок в PostgreSQL и PULL-модели для обхода сетевых ограничений.",
        media: [
            { type: "image", src: "media/agency_finduser.png", altEn: "AI Assistant User Search Interface", altRu: "Интерфейс поиска пользователей AI-ассистента" },
            { type: "image", src: "media/agency_finduser_result.png", altEn: "AI Assistant Search Results", altRu: "Результаты поиска AI-ассистента" },
            { type: "image", src: "media/agency_glpi_ticket.png", altEn: "Automated GLPI Ticket Creation", altRu: "Автоматическое создание заявок в GLPI" },
            { type: "image", src: "media/agency_img_to_text.png", altEn: "LLM-Powered Data Extraction", altRu: "Извлечение данных с помощью LLM" }
        ],
        tech: ["n8n", "PostgreSQL", "PGVector", "RAG", "Ollama", "LLM", "GLPI", "Bitrix24", "Distributed Locking"],
        links: []
    },
    {
        id: 2,
        featured: true,
        category: "devops",
        badgeEn: "Internship · KazNetCom",
        badgeRu: "Стажировка · KazNetCom",
        titleEn: "Network Monitoring, CUDA NVR & GIS Platform — KazNetCom",
        titleRu: "Мониторинг сети, CUDA NVR и GIS-платформа — KazNetCom",
        descEn: "Administered a Dockerized Frigate NVR stack on Linux with NVIDIA CUDA acceleration. Deployed a real-time infrastructure monitoring pipeline using Zabbix & Grafana with instant Telegram outage alerts for base stations. Built a custom GIS platform combining OpenStreetMap/Yandex Maps with an embedded draw.io editor for interactive fiber/network topology diagrams.",
        descRu: "Администрировал Docker-стек Frigate NVR на Linux с аппаратным ускорением NVIDIA CUDA. Развернул систему мониторинга Zabbix и Grafana с мгновенными алертами в Telegram о сбоях базовых станций. Собрал кастомную GIS-платформу на базе OpenStreetMap/Yandex Maps и встроенного draw.io для интерактивных схем сетевой топологии.",
        media: [
            { type: "image", src: "media/knc_freegate.png", altEn: "Frigate NVR System", altRu: "Система Frigate NVR" },
            { type: "image", src: "media/knc_map_uiux.png", altEn: "Custom GIS Platform UI/UX", altRu: "Интерфейс кастомной GIS-платформы" },
            { type: "image", src: "media/knc_map_inside_mufta.png", altEn: "Interactive Network Diagram Visualization", altRu: "Интерактивная визуализация сетевых диаграмм" },
            { type: "image", src: "media/knc_tgbot.png", altEn: "Telegram Notification Bot", altRu: "Бот уведомлений в Telegram" }
        ],
        tech: ["Docker", "Linux", "NVIDIA CUDA", "Frigate NVR", "Zabbix", "Grafana", "Telegram API", "OpenStreetMap", "draw.io"],
        links: []
    },
    {
        id: 104,
        featured: true,
        category: "devops",
        badgeEn: "Personal · 24/7 Home Cloud & AI",
        badgeRu: "Личный · 24/7 Облако и AI",
        titleEn: "Self-Hosted Home Cloud, Autonomous AI Agent & Hybrid RAG",
        titleRu: "Домашний Linux-сервер, автономный AI-агент и Hybrid RAG",
        descEn: "Engineered a 24/7 Linux home server (CasaOS, 8+ TB storage) running Immich AI photo archive, a dynamic Markdown document portal, Syncthing sync, 4-camera HiWatch/Hikvision NVR, and automated AES-256 backups (3 disks + Google Drive + Telegram). Secured via Tailscale zero-trust mesh, personal Exit Node VPN, and allowlisted MCP gateways over Tailscale Funnel. Powered by a proactive CLI AI agent with scheduled IMAP/Obsidian monitoring, TTS voice alerts to headphones via Telegram/MacroDroid, and a native Qdrant (1024d multilingual-e5-large) + SQLite FTS5 Hybrid RRF memory engine.",
        descRu: "Спроектировал домашний Linux-сервер 24/7 (CasaOS, 8+ ТБ): фотоархив Immich с AI-поиском, динамический веб-портал документов из Markdown, синхронизацию Syncthing, 4-камерный NVR HiWatch/Hikvision и автоматические AES-256 бэкапы (3 диска + Google Drive + Telegram). Доступ защищён через Tailscale mesh, личный Exit Node VPN и изолированные MCP-шлюзы по Tailscale Funnel. На сервере работает проактивный CLI AI-агент с мониторингом 3 почтовых ящиков и Obsidian, голосовыми TTS-оповещениями в наушники (Telegram/MacroDroid) и гибридной памятью Qdrant (1024d multilingual-e5-large) + SQLite FTS5 (RRF).",
        metrics: [
            { value: "8+ TB", labelEn: "Private Cloud & NVR", labelRu: "Облако и 4x NVR" },
            { value: "14.7K+", labelEn: "Hybrid RAG Chunks", labelRu: "Чанков Hybrid RAG" },
            { value: "AES-256", labelEn: "3-2-1 Auto Backups", labelRu: "3-2-1 Автобэкапы" },
            { value: "24/7", labelEn: "Voice AI Agent + MCP", labelRu: "Голосовой агент + MCP" }
        ],
        ndaNoteEn: "Self-Hosted · Zero-Trust Tailscale Infrastructure",
        ndaNoteRu: "Self-Hosted · Zero-Trust инфраструктура Tailscale",
        media: [],
        tech: ["Linux", "Tailscale", "Qdrant", "SQLite FTS5", "Hybrid RAG", "MCP", "Immich", "HiWatch NVR", "Python", "AES-256"],
        links: []
    },
    {
        id: 3,
        featured: true,
        category: "ai",
        badgeEn: "Personal · Self-Hosted",
        badgeRu: "Личный · Self-Hosted",
        titleEn: "Browser-Integrated RAG Ecosystem",
        titleRu: "Кроссплатформенная RAG-экосистема с расширением",
        descEn: "Built a self-hosted RAG pipeline integrated directly into Google AI Studio via a custom browser extension for desktop and mobile. Combines Qdrant vector search, Google Drive sync, Telegram ingestion bot, and n8n workflows exposed via Cloudflare Tunnel. Includes a context-pruning algorithm reducing token overhead by ~70%.",
        descRu: "Создал self-hosted RAG-экосистему, встроенную в Google AI Studio через браузерное расширение для ПК и мобильных устройств. Объединяет векторный поиск Qdrant, синхронизацию с Google Drive, Telegram-бота и воркфлоу n8n через Cloudflare Tunnel. Алгоритм очистки контекста сокращает расход токенов примерно на 70%.",
        media: [
            { type: "image", src: "media/rag/RAG_extension.png", altEn: "RAG Mode Toggle in Google AI Studio", altRu: "Переключатель RAG-режима в Google AI Studio" },
            { type: "image", src: "media/rag/n8n_look.png", altEn: "n8n Workflow Interface", altRu: "Интерфейс n8n воркфлоу" },
            { type: "image", src: "media/rag/docker_n8n.png", altEn: "Docker Stack with n8n", altRu: "Docker-стек с n8n" },
            { type: "image", src: "media/rag/start_bat.png", altEn: "One-Click Automation Script", altRu: "Скрипт запуска в один клик" },
            { type: "image", src: "media/rag/thought_process.png", altEn: "Token Cleaning Showcase", altRu: "Демонстрация очистки токенов" },
            { type: "image", src: "media/rag/tg_thought_cleaning.png", altEn: "Telegram Bot Command Menu", altRu: "Меню команд Telegram-бота" }
        ],
        tech: ["Qdrant", "RAG", "Browser Extension", "n8n", "Docker", "Cloudflare Tunnel", "Google Drive API", "Telegram API"],
        links: []
    },
    {
        id: 4,
        featured: true,
        category: "automation",
        badgeEn: "Automation · Multi-Channel",
        badgeRu: "Автоматизация · Омниканальность",
        titleEn: "Multi-Platform AI Bots (WhatsApp, Instagram, Telegram)",
        titleRu: "AI-боты для WhatsApp, Instagram и Telegram",
        descEn: "Engineered three autonomous LLM-backed messaging bots orchestrated via n8n and Docker: Instagram via official Meta API, Telegram via Bot API, and WhatsApp via self-hosted Evolution API. Demonstrates clean webhook orchestration and unified multi-platform API integration.",
        descRu: "Собрал три автономных AI-бота на базе n8n и Docker: Instagram через официальный Meta API, Telegram через Bot API и WhatsApp через self-hosted Evolution API. Демонстрирует работу с вебхуками и единую оркестрацию разных мессенджеров.",
        media: [
            { type: "image", src: "media/instagram.png", altEn: "Instagram AI Bot in Action", altRu: "Instagram AI-бот в действии" },
            { type: "image", src: "media/tg_example.jpg", altEn: "Telegram Bot Example", altRu: "Пример Telegram-бота" },
            { type: "image", src: "media/whatsapp.jpeg", altEn: "WhatsApp Bot Response", altRu: "Ответ WhatsApp-бота" }
        ],
        tech: ["n8n", "Docker", "Meta API", "Telegram Bot API", "Evolution API", "WhatsApp", "LLM Integration"],
        links: []
    },
    {
        id: 5,
        featured: true,
        category: "ai",
        badgeEn: "Deep Learning · Audio",
        badgeRu: "Deep Learning · Аудио",
        titleEn: "Voice Conversion Deep Learning System (RVC)",
        titleRu: "Система конверсии голоса на базе Deep Learning (RVC)",
        descEn: "Trained a custom RVC voice conversion model from scratch on constrained hardware (RTX 3050, 4GB VRAM) with UVR5 audio preprocessing (denoise, de-reverb, vocal isolation). Achieved 20–40s inference across Kazakh, Russian, and English vocals.",
        descRu: "Обучил кастомную RVC-модель конверсии голоса с нуля на ограниченном железе (RTX 3050, 4 ГБ VRAM) с предобработкой аудио через UVR5 (шумоподавление, удаление реверберации, выделение вокала). Инференс занимает 20–40 секунд на казахском, русском и английском языках.",
        media: [
            { type: "audio", src: "media/audio/Unstoppable_Alastor.mp3", label: "Alastor AI Cover — Unstoppable (Sia)", labelRu: "Alastor AI-кавер — Unstoppable (Sia)" },
            { type: "audio", src: "media/audio/iseefire_alastor.mp3", label: "Alastor AI Cover — I See Fire (Ed Sheeran)", labelRu: "Alastor AI-кавер — I See Fire (Ed Sheeran)" },
            { type: "audio", src: "media/audio/songArs.mp3", label: "Original Voice Sample", labelRu: "Оригинальный голос" },
            { type: "audio", src: "media/audio/custom_rvc_voice.wav", label: "Custom Trained RVC Model Output", labelRu: "Кастомно обученная RVC-модель" }
        ],
        tech: ["PyTorch", "RVC", "Deep Learning", "UVR5", "Audio Processing", "VRAM Optimization"],
        links: []
    },
    {
        id: 102,
        featured: true,
        category: "hardware",
        badgeEn: "Capstone Finalist · SDU / Copernicus Berlin",
        badgeRu: "Финалист выставки · SDU / Copernicus Berlin",
        titleEn: "ARIA — Autonomous 360° Voice & Smart-Home Robot",
        titleRu: "ARIA — автономный 360° робот с речью и умным домом",
        descEn: "Hardware AI assistant built with a 3-person team for the SDU Senior Capstone (Exhibition Finalist) and Copernicus Berlin e.V. AI Initiative. Combines 360° mechanical tracking, real-time voice interaction, and smart-home device control (Xiaomi IoT).",
        descRu: "Аппаратный AI-ассистент, созданный командой из 3 человек для дипломного проекта SDU (финалист выставки) и инициативы Copernicus Berlin e.V. Сочетает 360°-отслеживание, голосовое взаимодействие в реальном времени и управление устройствами умного дома (Xiaomi IoT).",
        media: [
            { type: "youtube", url: PROTO + "www.youtube.com/watch?v=hxsG55GqyB8", titleEn: "ARIA Autonomous Robot Demo", titleRu: "Демонстрация робота ARIA" }
        ],
        tech: ["Python", "Robotics", "Computer Vision", "Speech AI", "IoT", "Hardware Integration"],
        links: [
            { type: "youtube", url: PROTO + "www.youtube.com/watch?v=hxsG55GqyB8", textEn: "YouTube Demo", textRu: "Видео на YouTube" }
        ]
    },
    {
        id: 103,
        featured: true,
        category: "hardware",
        badgeEn: "Interactive · Game Dev",
        badgeRu: "Интерактив · Game Dev",
        titleEn: "Alchemy 2D — Elemental Crafting & Spell System",
        titleRu: "Alchemy 2D — система комбинации элементов и заклинаний",
        descEn: "Interactive elemental combination and 2D spell-crafting project exploring combinatorial recipes, responsive UI states, and real-time mechanics. Live web prototype deployed at alchemy.kenuki.dev.",
        descRu: "Интерактивный проект по комбинированию элементов и созданию заклинаний с проработанным состоянием UI и игровыми механиками в реальном времени. Живой веб-прототип доступен на alchemy.kenuki.dev.",
        media: [
            { type: "youtube", url: PROTO + "youtu.be/qJCrieM-HLM", titleEn: "Alchemy 2D Gameplay Demo 1", titleRu: "Демо геймплея Alchemy 2D (1)" },
            { type: "youtube", url: PROTO + "youtu.be/hEDmhiZf1qs", titleEn: "Alchemy 2D Gameplay Demo 2", titleRu: "Демо геймплея Alchemy 2D (2)" }
        ],
        tech: ["Unity", "C#", "Game Design", "JavaScript", "Interactive UI"],
        links: [
            { type: "demo", url: PROTO + "alchemy.kenuki.dev", textEn: "Live Demo", textRu: "Открыть демо" },
            { type: "youtube", url: PROTO + "youtu.be/qJCrieM-HLM", textEn: "Demo 1", textRu: "Видео 1" },
            { type: "youtube", url: PROTO + "youtu.be/hEDmhiZf1qs", textEn: "Demo 2", textRu: "Видео 2" }
        ]
    },
    {
        id: 6,
        featured: false,
        category: "ai",
        badgeEn: "EdTech · Flask + Gemini",
        badgeRu: "EdTech · Flask + Gemini",
        titleEn: "Qysqa AI Learning Platform",
        titleRu: "AI-платформа для обучения Qysqa",
        descEn: "AI study assistant that ingests .pdf, .docx, .pptx, .txt, and YouTube transcripts to generate open/closed quizzes, grade answers automatically, and answer contextual questions.",
        descRu: "AI-платформа для обучения: принимает .pdf, .docx, .pptx, .txt и транскрипты YouTube, генерирует открытые и закрытые тесты, оценивает ответы и отвечает на вопросы по материалам.",
        media: [
            { type: "image", src: "media/qysqa.png", altEn: "Qysqa AI Learning Platform", altRu: "AI-платформа для обучения Qysqa" }
        ],
        tech: ["Python", "Flask", "Gemini API", "BeautifulSoup4", "YouTube Transcript API", "HTML/CSS/JS"],
        links: [
            { type: "github", url: PROTO + "github.com/Skyshmallow/qysqa", textEn: "GitHub", textRu: "GitHub" },
            { type: "presentation", url: PROTO + "www.canva.com/design/DAGnKoFN27Q/z6sDIdcEZAHixtGoYherAw/edit?utm_content=DAGnKoFN27Q&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton", textEn: "Slides", textRu: "Презентация" }
        ]
    },
    {
        id: 7,
        featured: false,
        category: "ai",
        badgeEn: "ML · NLP",
        badgeRu: "ML · NLP",
        titleEn: "Movie Recommendation System",
        titleRu: "Система рекомендации фильмов",
        descEn: "Content-based recommender (TF-IDF + cosine similarity) over 5,000+ TMDB films featuring trailers, user auth, light/dark themes, and an Akinator-style discovery assistant.",
        descRu: "Рекомендательная система с контентной фильтрацией (TF-IDF + косинусное сходство) на базе 5,000+ фильмов TMDB с трейлерами, авторизацией и помощником в стиле Akinator.",
        media: [
            { type: "image", src: "media/popcorn (1).png", altEn: "Movie Recommendation System", altRu: "Система рекомендации фильмов" }
        ],
        tech: ["Python", "Flask", "Scikit-learn", "TF-IDF", "NLP", "TMDB API", "Waitress"],
        links: [
            { type: "github", url: PROTO + "github.com/Skyshmallow/Movie-Recommendation-System-for-ML", textEn: "GitHub", textRu: "GitHub" },
            { type: "presentation", url: PROTO + "www.canva.com/design/DAGnKi5m3TE/lA1QYrb8ai3ZamYxoTOMNg/edit?utm_content=DAGnKi5m3TE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton", textEn: "Slides", textRu: "Презентация" },
            { type: "documentation", url: PROTO + "www.canva.com/design/DAGYi1dxqsQ/MlkfnETaGHBtzuR4I5AamQ/edit?utm_content=DAGYi1dxqsQ&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton", textEn: "Docs", textRu: "Документация" }
        ]
    },
    {
        id: 9,
        featured: false,
        category: "hardware",
        badgeEn: "IoT · Computer Vision",
        badgeRu: "IoT · Компьютерное зрение",
        titleEn: "AI Human Tracking Camera",
        titleRu: "Камера с ИИ-отслеживанием человека",
        descEn: "Battery-powered IoT camera rig built with ESP32 and Arduino Uno featuring a manual control API, real-time computer vision human tracking, and voice commands.",
        descRu: "Автономная IoT-камера на базе ESP32 и Arduino Uno с API для ручного управления, отслеживанием человека через компьютерное зрение в реальном времени и голосовыми командами.",
        media: [
            { type: "image", src: "media/esp32.jpg", altEn: "AI human tracking camera", altRu: "Камера с ИИ-отслеживанием человека" },
            { type: "youtube", url: PROTO + "youtu.be/XqcitDN1cJ0", titleEn: "AI Camera Demo", titleRu: "Демо ИИ-камеры" }
        ],
        tech: ["ESP32", "Arduino Uno", "Python", "C#", "Computer Vision", "IoT", "Speech Recognition"],
        links: [
            { type: "youtube", url: PROTO + "youtu.be/XqcitDN1cJ0?si=n_tiQgsUzuvXvrtY", textEn: "YouTube", textRu: "YouTube" },
            { type: "github", url: PROTO + "github.com/Skyshmallow/esp32-cam", textEn: "GitHub", textRu: "GitHub" },
            { type: "presentation", url: PROTO + "www.canva.com/design/DAGmRnk1kqE/oPWG_Vj-OcQYo4zj-ceDEQ/view?utm_content=DAGmRnk1kqE&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h3bfc266085", textEn: "Slides", textRu: "Презентация" }
        ]
    },
    {
        id: 10,
        featured: false,
        category: "automation",
        badgeEn: "Database · SQL",
        badgeRu: "Базы данных · SQL",
        titleEn: "Online Bank Database Architecture",
        titleRu: "Архитектура БД онлайн-банка",
        descEn: "Normalized Kaspi-style banking schema covering customers, cards, loans, accounts, and transactions with 30+ optimized SQL queries, automated triggers, and performance indexes.",
        descRu: "Нормализованная схема банковской БД (клиенты, карты, кредиты, счета, транзакции), 30+ оптимизированных SQL-запросов, триггеры, индексы и полная ER-документация.",
        media: [
            { type: "image", src: "media/p_bank.png", altEn: "Online Bank Database", altRu: "База данных онлайн-банка" }
        ],
        tech: ["Oracle APEX", "SQL", "Database Design", "Triggers", "Indexing", "Normalization"],
        links: [
            { type: "presentation", url: PROTO + "www.canva.com/design/DAGnKrudz-E/Jb7eJfVraFReA8v_S2Mx8w/edit?utm_content=DAGnKrudz-E&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton", textEn: "Slides", textRu: "Презентация" }
        ]
    },
    {
        id: 11,
        featured: false,
        category: "hardware",
        badgeEn: "Computer Vision",
        badgeRu: "Компьютерное зрение",
        titleEn: "Gesture Control Drawing",
        titleRu: "Рисование с помощью жестов",
        descEn: "Real-time hand-tracking canvas built with MediaPipe and OpenCV that translates finger landmarks into brush strokes and eraser gestures.",
        descRu: "Приложение для рисования в реальном времени на OpenCV и MediaPipe, переводящее положение пальцев в команды рисования и ластика.",
        media: [
            { type: "image", src: "media/gesture.jpg", altEn: "Gesture Control Drawing", altRu: "Рисование с помощью жестов" }
        ],
        tech: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
        links: [
            { type: "instagram", url: PROTO + "www.instagram.com/p/DFf4ZYFsIH_/", textEn: "Demo Reel", textRu: "Демо" }
        ]
    },
    {
        id: 12,
        featured: false,
        category: "hardware",
        badgeEn: "Algorithms · Web",
        badgeRu: "Алгоритмы · Веб",
        titleEn: "DFS Traversal Interactive Visualizer",
        titleRu: "Интерактивный визуализатор DFS",
        descEn: "Step-by-step Depth-First Search graph visualizer with audio feedback and interactive playback controls, hosted on GitHub Pages.",
        descRu: "Пошаговый визуализатор алгоритма поиска в глубину (DFS) со звуковыми эффектами и управлением воспроизведением на GitHub Pages.",
        media: [
            { type: "image", src: "media/algorithm.png", altEn: "DFS Traversal Animation", altRu: "Анимация алгоритма DFS" }
        ],
        tech: ["JavaScript", "HTML/CSS", "Algorithms", "GitHub Pages"],
        links: [
            { type: "demo", url: PROTO + "skyshmallow.github.io/algos_project/", textEn: "Live Demo", textRu: "Демо" },
            { type: "presentation", url: PROTO + "www.canva.com/design/DAGnKrfjVAM/YCGeO-OsgH0m1_y4LjEfcQ/edit?utm_content=DAGnKrfjVAM&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton", textEn: "Slides", textRu: "Презентация" }
        ]
    },
    {
        id: 13,
        featured: false,
        category: "hardware",
        badgeEn: "Mobile · Android",
        badgeRu: "Мобильная разработка · Android",
        titleEn: "Fisherman Android App",
        titleRu: "Android-приложение Fisherman",
        descEn: "Native Android app built in Java/XML featuring light/dark themes, accessible typography scaling, and Google Speech Services voice search.",
        descRu: "Нативное Android-приложение на Java/XML со светлой и тёмной темами, масштабированием текста для доступности и голосовым поиском Google Speech Services.",
        media: [
            { type: "image", src: "media/Fisherman.jpg", altEn: "Fisherman app", altRu: "Приложение Fisherman" },
            { type: "youtube", url: PROTO + "youtube.com/shorts/ySeRwMbyQSw", titleEn: "Fisherman App Demo", titleRu: "Демо приложения Fisherman" }
        ],
        tech: ["Android Studio", "Java", "XML", "Google Speech Services", "Material Design"],
        links: [
            { type: "github", url: PROTO + "github.com/Skyshmallow/Fisherman", textEn: "GitHub", textRu: "GitHub" },
            { type: "youtube", url: PROTO + "youtube.com/shorts/ySeRwMbyQSw?si=3eVpu5sxlmrunGiD", textEn: "YouTube", textRu: "YouTube" }
        ]
    },
    {
        id: 8,
        featured: false,
        category: "automation",
        badgeEn: "Web · Custom Analytics",
        badgeRu: "Веб · Своя аналитика",
        titleEn: "Portfolio & Custom Google Sheets Analytics",
        titleRu: "Портфолио и кастомная аналитика в Google Sheets",
        descEn: "Zero-framework bilingual portfolio powered by a hand-built Google Apps Script + Google Sheets telemetry pipeline tracking sessions, scroll depth, project impressions, search queries, and CV downloads.",
        descRu: "Двуязычное портфолио без тяжёлых фреймворков с собственной телеметрией на Google Apps Script + Google Sheets: трекинг сессий, глубины скролла, просмотров проектов, поиска и скачиваний CV.",
        media: [
            { type: "image", src: "media/portfolio.png", altEn: "Portfolio and Analytics", altRu: "Портфолио и аналитика" }
        ],
        tech: ["JavaScript", "Google Apps Script", "Google Sheets API", "Google Forms", "Custom Telemetry"],
        links: [
            { type: "github", url: PROTO + "github.com/TheSuxarick/portfolio", textEn: "GitHub", textRu: "GitHub" }
        ]
    }
];
