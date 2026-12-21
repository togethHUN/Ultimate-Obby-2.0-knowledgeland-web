ultimate-obby-2-web/
├── index.html                          # Egyetlen SPA belépési pont (#app + Bootstrap/Vite)
├── package.json
├── vite.config.js                      # Opcionális: @ aliasok, dev beállítások
├── tsconfig.json                       # Typescript beállítások
├── .gitignore
├── public/
│   ├── data/
│   │   ├── stages.json                 # 10 275 szint + Winner's Heaven (10 276 rekord)
│   │   └── trivia.json                 # Nevezetességek, kivételek, érdekességek
│   └── Ultimate_Obby_levels_screenshots/
│       ├── 0001-0100/
│       │   └── ...
│       └── ...
├── structures/
│   ├── progress.js                     # CLI blokk-számláló (100-as, 50-es, finálé)
│   ├── stages.js                       # Generátor (pl. BLUE_TORCH_STAGES, 10229)
│   └── ultimate_obby2.json             # Referencia / nyers forrás[cite: 1]
└── src/
    ├── main.js                         # Bootstrap betöltése, router indítása
    ├── style.css                       # Bootstrap mellé finomhangolás (2×2 gombok, mobiltábla)
    ├── router.js                       # Hash-alapú útválasztó (#/, #/knowledgeland, #/stages/...)
    ├── services/
    │   ├── stagesService.js            # stages.json fetch + cache + szűrési motor
    │   └── mediaService.js             # Képtár-útvonalak feloldása a screenshot mappához
    ├── components/
    │   ├── navbar.js                   # Felső reszponzív sáv + vissza/breadcrumb navigáció
    │   ├── squareMenu.js               # Újrahasznosítható 2×2-es Bootstrap gomb-rács
    │   ├── filterBar.js                # Szűrő- és szűkítősáv az All Stages fölé
    │   ├── stageTable.js               # Táblázat (tömbök -> lista/badge, lapozás)
    │   └── galleryModal.js             # Képtár nagyító / lightbox nézet
    └── pages/
        ├── homePage.js                 # Üdvözlet + 4-es rács (Knowledgeland, About, Licence, The Game)
        ├── aboutPage.js                # Hosszú leírás
        ├── licencePage.js              # Rövid licencszöveg
        ├── knowledgelandPage.js        # 4-es rács (All Stages, How Many?, Trivia, The Journey)
        ├── allStagesPage.js            # filterBar + stageTable (10 276 rekord)
        ├── stageDetailPage.js          # Egy szint részletei, képtár, kulcsszavak, szöveg
        ├── howManyPage.js              # Legördülő lista + gomb -> számérték
        ├── triviaPage.js               # Nevezetességek, kivételek, érdekességek
        └── theJourneyPage.js           # Tömör útmutató új játékosoknak

├── tests/                              # A teljes src/ mappa tesztelése          