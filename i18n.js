(function () {
  const SUPPORTED = ['nl', 'en', 'de', 'fr', 'es'];
  const STORAGE_KEY = 'smart_dac_432_lang';

  const TRANSLATIONS = {
    nl: {
      page_title_home: '432 Hz Smart DAC v10 — Zuivere 432 Hz Muziekspeler & Downloads',
      page_title_guide: 'Uitgebreide Uitleg — 432 Hz Smart DAC v10, Voorbeeld-afbeelding & DAC-dongle',
      nav_home: '🏠 Start & Downloads',
      nav_app: '🎵 App voorbeeld',
      nav_guide: '📖 Uitgebreide Uitleg',
      btn_translate: '🌍 Vertaal',
      tr_title: '🌍 Vertalen naar elke taal wereldwijd',
      tr_desc: 'Kies bovenin direct 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES of 🇳🇱 NL (100% offline). Spreek je een andere taal (bijv. Italiaans, Portugees, Pools, Arabisch, Japans)? Gebruik dan de knop hieronder:',
      tr_btn_web: '🌐 Open deze pagina in mijn eigen taal (Google Translate)',
      tr_local_note: '💡 Tip: zodra deze pagina op een webadres staat, vertaalt deze knop de hele site in 1 klik naar elke taal ter wereld. Op elke PC of telefoon kun je ook altijd rechtsklikken → "Vertalen" gebruiken in Firefox, Chrome, Edge of Safari.',

      hero_badge: '✨ Versie 10 • Zuivere 432 Hz Editie • 100% Offline & Gratis',
      hero_title: '432 Hz Smart DAC Speler',
      hero_lead:
        'Een zuivere, rustige muziekspeler voor smartphone en computer. Herkent automatisch of muziek op 440 Hz of al op 432 Hz staat — stemt 440 Hz warm en nauwkeurig af op 432 Hz, en laat 432 Hz, helende klanken en spraak 100% onaangeroerd (Direct 1:1).',

      concise_title: '⚡ In het kort — wat maakt deze app bijzonder en uniek?',
      c1_title: '🤖 Automatische 440 / 432 Hz herkenning',
      c1_desc: 'Meet stil en grondig op de achtergrond over meerdere punten vanaf het begin van elk nummer en vergrendelt daarna.',
      c2_title: '💎 Zuivere Hardware-Route (Direct 1:1)',
      c2_desc: 'Geen overbodige software-kleuring: opnames die al op 432 Hz staan blijven 1-op-1 zuiver.',
      c3_title: '🎚️ 5-Bands Equalizer & Fijne Volumeregeling',
      c3_desc: 'Pas de klank subtiel aan met 6 voorkeuzestanden of schuiven — of zet hem uit voor pure hardware-weergave.',
      c4_title: '🔒 100% Offline, Privé & Zonder Reclame',
      c4_desc: 'Geen account, geen tracking, geen advertenties. Jouw muziek blijft altijd op je eigen apparaat.',

      cta_open_app: '▶ Open & Installeer 432 Hz App (v10)',
      cta_read_guide: '📖 Uitgebreide uitleg, voorbeeld-afbeelding & DAC-info',
      cta_downloads: '⬇️ Bekijk alle 4 download-vormen',

      teaser_title: '✨ Uitgelicht: Waarom standaard digitaal geluid vaak "kil en gevoelloos" klinkt',
      teaser_desc:
        'Veel gevoelige luisteraars merken dat moderne digitale muziek vermoeiend, scherp of levenloos aanvoelt — zelfs via goede apparatuur. Bekijk onze uitgebreide uitleg (inclusief duidelijke voorbeeld-afbeelding én antwoord op de vraag of je een DAC-dongle nodig hebt).',
      teaser_btn: 'Bekijk uitleg + voorbeeld-afbeelding →',

      dl_heading: '⬇️ Kies jouw gewenste vorm (4 opties)',
      dl_sub:
        'Alle versies zijn volledig bijgewerkt naar de nieuwste v10.3 — inclusief stille meting vóór de start, 5 ingebouwde testtracks, eigen afspeellijsten opslaan, 5-bands Equalizer en 5 talen.',

      card1_tag: 'Aanbevolen • Android & iPhone',
      card1_title: '1. Direct als App installeren (Web-App)',
      card1_desc:
        'De makkelijkste en veiligste manier voor Android en iPhone. Eén tik om toe te voegen aan je startscherm — daarna werkt hij 100% offline met eigen icoon en zonder veiligheidswaarschuwingen.',
      card1_li1: 'Android (Firefox / Chrome): tik op ⋮ → App installeren',
      card1_li2: 'iPhone / iPad (Safari): tik op Delen → Zet op beginscherm',
      card1_li3: 'Altijd de nieuwste v10.3 met 5 testtracks, eigen lijsten opslaan & 5 talen',
      card1_btn: '🚀 Open & Installeer App (v10.3)',

      card2_tag: 'Universeel • Elk Apparaat',
      card2_title: '2. Los Offline Bestand (.html)',
      card2_desc:
        'De volledige v10.3 speler + ingebouwde uitleg in één enkel bestandje (~153 KB). Ideaal om door te sturen via WhatsApp, Telegram, Signal of e-mail.',
      card2_li1: 'Werkt direct in elke browser op Android, iPhone, Windows, Mac en Linux',
      card2_li2: '100% zelfstandig — geen internet en geen installatie nodig',
      card2_li3: 'Inclusief 5 testtracks, eigen lijsten opslaan, 5-bands EQ & 5 talen',
      card2_btn: '⬇️ Download 432Hz_Smart_DAC_v10_Offline.html',

      card3_tag: 'Computer • Windows, Mac & Linux',
      card3_title: '3. Computer-Pakketten (.zip)',
      card3_desc:
        'Kant-en-klare v10.3 pakketten voor laptop of desktop — kies het Windows/Mac pakket of de speciale Linux Mint Desktop Editie (eigen venster, .m3u8 afspeellijsten + systeem-DAC).',
      card3_li1: 'Windows / Mac: uitpakken en dubbelklikken — direct met 5 testtracks & eigen lijsten',
      card3_li2: 'Linux Mint / Ubuntu: v10.3 desktop-app (1.0x 432 Hz MP3/FLAC/WAV + .m3u8 lijsten) + PipeWire DAC',
      card3_btn_win: '💻 Download Windows & Mac Pakket (.zip)',
      card3_btn_lin: '🐧 Download Linux PC Pakket (.zip)',

      card4_tag: 'Android Extra • App & YouTube',
      card4_title: '4. Android-App (.apk) & Firefox YouTube-Script',
      card4_desc:
        'Op Android installeer je de nieuwste v10.3 direct via Optie 1 (volledig scherm, eigen icoon, 100% offline — identiek aan een .apk zonder "onbekende bron"-melding).',
      card4_li1: 'Geen enge "Onbekende bron"-waarschuwingen via Optie 1 (v10.3)',
      card4_li2: 'Extra: 432 Hz script voor YouTube in Firefox Android (Violentmonkey)',
      card4_btn_app: '📱 Installeer direct op Android (Optie 1)',
      card4_btn_yt: '📺 Download YouTube 432 Hz Script (.user.js)',

      bf_title: '🌐 Verschillen tussen browsers & samen verbeteren',
      bf_intro: 'Omdat elke browser en elk apparaat audio op zijn eigen manier verwerkt, kunnen er kleine verschillen in weergave zijn:',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android):</strong> ondersteunen de volledige app, de 5 standaard testtracks, de 5-bands Equalizer en vloeiende 1.0x 432 Hz WAV-weergave.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac):</strong> op iPhone en iPad blijft het volume altijd gekoppeld aan de fysieke volumeknoppen aan de zijkant van het toestel. Soms vraagt Safari na de korte meting om nog één tik op Afspelen.',
      bf_li3: '<strong>Oudere apparaten of andere browsers:</strong> luister je naar heel grote MP3-bestanden of gebruik je een andere browser en valt je iets op in de klank of vloeiendheid?',
      bf_invite: '🤝 <strong>Help ons de app ook voor jouw browser perfect te maken!</strong> Merk je op jouw telefoon, computer of browser een verschil of heb je een vraag? Plaats gerust een berichtje hieronder bij de reacties (vermeld liefst even welk apparaat en welke browser je gebruikt) — dan kijk ik er samen met mijn AI-assistent naar om het ook voor jou te verbeteren!',
      cmt_title: '💬 Reacties, vragen & verbeterpunten',
      cmt_desc: 'Deel hieronder gerust je luisterervaring, vragen of suggesties in je eigen taal — elk bericht helpt ons om de app voor jouw apparaat en browser nog beter te maken.',

      footer_text: '432 Hz Smart DAC v10 • Vrij, 100% offline en zonder advertenties of dataverzameling.',
      footer_collab: '✨ Met zorg ontstaan in samenwerking met <strong>Antigravity AI</strong>, gekoppeld aan andere slimme AI-applicaties — samen gebouwd om digitale muziek weer warm, zuiver en levend te laten klinken.',

      // ===== UITLEGPAGINA =====
      guide_badge: '📖 Achtergronden, Voorbeeld-afbeelding, DAC-dongle & Handleiding',
      guide_title: 'Alles over de 432 Hz Smart DAC (v10)',
      guide_lead:
        'Waarom klinkt muziek soms warm, ruimtelijk en ontspannend — en op andere momenten hard, vlak of vermoeiend? Op deze pagina leggen we alle muzikale en technische aspecten in begrijpelijke taal uit, met een duidelijke voorbeeld-afbeelding.',

      hl_badge: '✨ Belangrijkste inzicht • Uitgelicht',
      hl_title: 'Waarom standaard digitaal geluid vaak "kil en gevoelloos" klinkt',
      hl_intro:
        'Veel muzikanten, klanktherapeuten en gevoelige luisteraars merken direct verschil tussen een levend instrument (of een warme analoge opname) en doorsnee digitaal geluid uit een telefoon of computer. Dat is geen inbeelding — kijk maar naar het verschil in de afbeelding hieronder en de vier concrete oorzaken:',
      visual_alt: 'Visuele vergelijking tussen kil afgeplat digitaal geluid en warm vloeiend 432 Hz geluid',
      legend_cold: '<strong>🔴 Boven — Standaard digitaal geluid:</strong> hoekige trapjes, platgesneden toppen tegen het plafond (clipping) en weggeknipte boventonen zorgen voor hardheid en luistermoeheid.',
      legend_warm: '<strong>🟢 Onder — Zuiver 432 Hz Smart DAC geluid:</strong> vloeiende, organische golven met intacte warme boventonen en vrije ademruimte onder het plafond.',
      hl_p1_title: '1. Weggeknipte boventonen (MP3 & streaming)',
      hl_p1_desc:
        'Om bestanden klein te maken gooien compressieformaten zoals MP3 en streamingdiensten de allerzachtste boventonen, lucht en natuurlijke nagalm weg. Juist die fijne micro-details geven stemmen, snaren en klankschalen hun emotionele warmte en diepte.',
      hl_p2_title: '2. Platgewalste dynamiek & digitaal vastlopen (clipping)',
      hl_p2_desc:
        'In moderne opnames wordt het volume vaak zó hard opgedraaid (de "Loudness War") dat de ademruimte tussen zacht en luid verdwijnt en de golftoppen letterlijk worden afgesneden. Dat veroorzaakt onnatuurlijke, scherpe bijtonen die knetteren en je zenuwstelsel ongemerkt vermoeien.',
      hl_p3_title: '3. Ruwe software-mixers & slordige omzetting',
      hl_p3_desc:
        'Standaard apps en besturingssystemen persen muziek vaak door meerdere software-stappen en goedkope resamplers heen. Daardoor vervagen subtiele fase-relaties: de klank verliest zijn natuurlijke ronding en gaat vlak en "blikkerig" klinken.',
      hl_p4_title: '4. De gespannen 440 Hz-norm vs. de rust van 432 Hz',
      hl_p4_desc:
        'De moderne concertstemming A4 = 440 Hz ligt iets hoger (31,77 cents) dan A4 = 432 Hz. Veel luisteraars ervaren 440 Hz op den duur als net wat scherper en rustelozer, terwijl 432 Hz warmer, zachter en organischer in het lichaam en gehoor valt.',

      sec1_title: '🎵 1. Hoe werkt 440 Hz ↔ 432 Hz — en waarom blijft 432 Hz altijd 1-op-1?',
      sec1_p1:
        'De meeste pop-, film- en klassieke opnames zijn gestemd op A4 = 440 Hz. Om ze zuiver naar A4 = 432 Hz te brengen, verlaagt de speler de weergavesnelheid exact met de wiskundige verhouding 432 / 440 (0,981818..., oftewel -31,77 cents), zónder kunstmatige "pitch-shift" knip-en-plak effecten. Dat werkt precies zoals een langspeelplaat iets rustiger draaien: vloeiend, organisch en zonder digitale bijgeluiden.',
      sec1_p2:
        'Minstens zo belangrijk: heb je muziek die al op 432 Hz is opgenomen, of speciale helende frequenties (zoals solfeggio, klankschalen, binaural beats) of gesproken woord? Dan laat de automatische detector die 100% met rust (Direct 1:1), zodat een 432 Hz-opname nóóit per ongeluk omlaag wordt getrokken naar 424 Hz!',

      sec2_title: '🛡️ 2. De techniek achter v10 (grondige meting & Anti-Knetter beveiliging)',
      sec2_li1:
        '<strong>Grondige stille achtergrond-meting over meerdere punten:</strong> Zodra je een nummer kiest, analyseert v10 stil op de achtergrond een langer stuk én meerdere meetpunten vanaf het begin van het nummer (tot 18 krachtige 16.384-punts metingen met meerderheidsstemming). Daardoor wordt een kort zacht intro niet verkeerd ingeschat en klopt de keuze tussen 440 Hz en 432 Hz meteen — zonder het geluid ooit te onderbreken.',
      sec2_li2:
        '<strong>Directe Hardware-Route bij EQ Uit:</strong> Wanneer de 5-bands Equalizer uit staat, gaat het geluid op je telefoon rechtstreeks via het zuivere hardware-pad naar je DAC of koptelefoon — zonder overbodige software-omwegen.',
      sec2_li3:
        '<strong>Anti-Knetter Beveiliging (-2,5 dB headroom & zachte piekbegrenzing):</strong> Sommige MP3-bestanden bevatten pieken boven het digitale maximum (1,00). v10 geeft standaard ademruimte, berekent bij gebruik van de 5-bands Equalizer automatisch de exacte compensatie over alle 5 banden samen, en rondt extreme pieken onmerkbaar af met 4× overbemonstering.',
      sec2_li4:
        '<strong>Ingebouwde 432 Hz & 440 Hz Test-Generator:</strong> Met twee knoppen kun je direct horen én zien dat een zuivere 432 Hz-toon 1-op-1 op 432 Hz blijft, terwijl een 440 Hz-toon automatisch zakt naar 432 Hz.',

      dac_title: '🔌 3. Heb je een aparte DAC-dongle nodig?',
      dac_lead:
        '<strong>Kort antwoord: Nee, het is niet verplicht!</strong> De 432 Hz Smart DAC werkt direct uit de doos op elke smartphone, tablet of computer — met ingebouwde luidsprekers, gewone oordopjes, een koptelefoon of Bluetooth.',
      dac_li1:
        '<strong>Wanneer is een USB-C DAC-dongle wél een mooie plus?</strong> Veel nieuwere telefoons hebben geen 3,5 mm koptelefoonaansluiting meer. Met een kleine, betaalbare <strong>USB-C naar 3,5 mm DAC-dongle</strong> (al vanaf ca. €10–€35) sluit je een goede bedrade koptelefoon aan en omzeil je de extra compressie van Bluetooth.',
      dac_li2:
        '<strong>Voor fijnproevers & klanktherapie:</strong> Luister je vaak naar verliesvrije opnames (FLAC / WAV), klankschalen of subtiele boventonen? Dan geeft een goede externe USB-DAC (of een telefoon met ingebouwde Hi-Fi / Quad DAC) vaak een nog stillere achtergrond en merkbaar meer rust en ruimtelijkheid.',
      dac_li3:
        '<strong>Op laptop of PC:</strong> De gewone koptelefoon- of lijnuitgang van je computer werkt meestal al heel goed; alleen als je lichte ruis uit de computer zelf hoort bij gevoelige koptelefoons, brengt een externe USB-DAC extra stilte.',
      dac_analog_note:
        '✨ <strong>Over digitaal vs. echt analoog:</strong> Hoewel een DAC in de kern een substituut blijft voor echt analoog geluid, is een zuivere, goed afgestemde weergave zó natuurlijk en vloeiend dat dit verschil zelfs door zeer fijnhorende mensen niet wordt opgemerkt.',

      sec3_title: '🎧 4. Praktische tips voor het warmste, meest levende geluid',
      sec3_li1:
        '<strong>Kies bij voorkeur FLAC of WAV boven lage-bitrate MP3:</strong> Ongecomprimeerde of verliesvrije opnames behouden alle fijne boventonen en ruimtelijkheid.',
      sec3_li2:
        '<strong>Gebruik waar mogelijk een kabel boven Bluetooth:</strong> Bluetooth comprimeert het geluid onderweg opnieuw. Een goede bedrade koptelefoon laat de warmte het allermooist horen.',
      sec3_li3:
        '<strong>Let op te hard opgenomen bronbestanden:</strong> Als een originele opname zelf al hard is overstuurd (geclipt), kan geen enkele speler dat volledig ongedaan maken — maar v10 zorgt er wel voor dat er geen extra vervorming bijkomt.',
      sec3_li4:
        '<strong>Gebruik de 5-bands Equalizer subtiel:</strong> Kleine aanpassingen (bijv. stand "Warm" of -1 tot +3 dB) klinken het natuurlijkst. Zet de EQ uit voor de puurste 1-op-1 weergave.',

      sec4_title: '🔒 5. Volledige vrijheid & privacy',
      sec4_p1:
        'De 432 Hz Smart DAC v10 draait 100% lokaal op jouw eigen apparaat. Er worden geen bestanden geüpload, er zijn geen accounts, geen advertenties en geen trackers. Na installatie werkt de app zelfs in vliegtuigstand.',

      guide_cta_app: '▶ Open de 432 Hz Smart DAC App (v10)',
      guide_cta_home: '← Terug naar Start & Downloads'
    },

    en: {
      page_title_home: '432 Hz Smart DAC v10 — Pure 432 Hz Music Player & Downloads',
      page_title_guide: 'In-Depth Guide — 432 Hz Smart DAC v10, Visual Example & DAC Dongle Info',
      nav_home: '🏠 Home & Downloads',
      nav_app: '🎵 App preview',
      nav_guide: '📖 In-Depth Guide',
      btn_translate: '🌍 Translate',
      tr_title: '🌍 Translate to any language worldwide',
      tr_desc: 'Switch directly to 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES, or 🇳🇱 NL above (100% offline). Reading from another country or language (Italian, Portuguese, Polish, Arabic, Japanese, etc.)? Use the button below:',
      tr_btn_web: '🌐 Open this page in my language (Google Translate)',
      tr_local_note: '💡 Tip: once published online, this button translates the entire site into any language worldwide in 1 click. On any PC or phone you can also right-click → "Translate" in Firefox, Chrome, Edge, or Safari.',

      hero_badge: '✨ Version 10 • Pure 432 Hz Edition • 100% Offline & Free',
      hero_title: '432 Hz Smart DAC Player',
      hero_lead:
        'A pure, serene music player for smartphone and computer. Automatically detects whether a recording is tuned to 440 Hz or already in 432 Hz — gently tuning 440 Hz music to A4 = 432 Hz while leaving 432 Hz music, healing frequencies, and spoken word 100% untouched (Direct 1:1).',

      concise_title: '⚡ At a glance — what makes this app special and unique?',
      c1_title: '🤖 Automatic 440 / 432 Hz Detection',
      c1_desc: 'Silently and thoroughly analyzes multiple segments from the start of each track, then locks accurately.',
      c2_title: '💎 Pure Hardware Path (Direct 1:1)',
      c2_desc: 'No unnecessary software coloration: recordings already in 432 Hz pass through 1-to-1 untouched.',
      c3_title: '🎚️ 5-Band Equalizer & Smooth Volume',
      c3_desc: 'Subtly shape tone with 6 presets or vertical faders — or switch EQ off for the purest hardware path.',
      c4_title: '🔒 100% Offline, Private & Ad-Free',
      c4_desc: 'No accounts, no tracking, no advertisements. Your audio files never leave your own device.',

      cta_open_app: '▶ Open & Install 432 Hz App (v10)',
      cta_read_guide: '📖 In-depth guide, visual example & DAC dongle info',
      cta_downloads: '⬇️ See all 4 download formats',

      teaser_title: '✨ Highlight: Why standard digital audio often sounds "cold and lifeless"',
      teaser_desc:
        'Many sensitive listeners and musicians feel that everyday digital audio sounds harsh, flat, or fatiguing — even on good speakers or headphones. Explore our in-depth guide, including a clear visual waveform comparison and whether or not you need a DAC dongle.',
      teaser_btn: 'View guide + visual example →',

      dl_heading: '⬇️ Choose your preferred format (4 options)',
      dl_sub:
        'Every format is updated to the latest v10.3 — with silent pre-play analysis, 5 built-in test tracks, custom saved playlists, 5-band Equalizer, and 5 built-in languages.',

      card1_tag: 'Recommended • Android & iPhone',
      card1_title: '1. Install directly as an App (Web App)',
      card1_desc:
        'The easiest and cleanest way on Android and iPhone. One tap adds it to your home screen — after that it runs 100% offline with its own icon and zero security warnings.',
      card1_li1: 'Android (Firefox / Chrome): tap ⋮ → Install App / Add to Home Screen',
      card1_li2: 'iPhone / iPad (Safari): tap Share → Add to Home Screen',
      card1_li3: 'Always the latest v10.3 with 5 test tracks, saved playlists & 5 languages',
      card1_btn: '🚀 Open & Install App (v10.3)',

      card2_tag: 'Universal • Every Device',
      card2_title: '2. Single Offline File (.html)',
      card2_desc:
        'The entire v10.3 player plus the built-in guide inside one tiny self-contained file (~153 KB). Easy to share over WhatsApp, Telegram, Signal, or email.',
      card2_li1: 'Works directly in any browser on Android, iPhone, Windows, Mac, and Linux',
      card2_li2: '100% standalone — no internet connection or installation required',
      card2_li3: 'Includes 5 test tracks, custom saved playlists, 5-band EQ & 5 languages',
      card2_btn: '⬇️ Download 432Hz_Smart_DAC_v10_Offline.html',

      card3_tag: 'Desktop • Windows, Mac & Linux',
      card3_title: '3. Computer Packages (.zip)',
      card3_desc:
        'Ready-to-use v10.3 packages for laptop or desktop — Windows/Mac starter bundle or the Linux Mint Desktop Edition (native window, .m3u8 saved playlists + system High-Res DAC).',
      card3_li1: 'Windows / Mac: unzip and double-click — includes 5 test tracks & saved playlists',
      card3_li2: 'Linux Mint / Ubuntu: v10.3 desktop app (1.0x 432 Hz MP3/FLAC/WAV + .m3u8 lists) + PipeWire DAC',
      card3_btn_win: '💻 Download Windows & Mac Package (.zip)',
      card3_btn_lin: '🐧 Download Linux PC Package (.zip)',

      card4_tag: 'Android Extra • App & YouTube',
      card4_title: '4. Android App (.apk) & Firefox YouTube Script',
      card4_desc:
        'On Android you can install the latest v10.3 immediately via Option 1 (full-screen standalone app with its own icon, 100% offline — identical to an .apk without "unknown source" warnings).',
      card4_li1: 'Zero "Unknown source" warnings when installed via Option 1 (v10.3)',
      card4_li2: 'Bonus: 432 Hz script for YouTube in Firefox Android (Violentmonkey)',
      card4_btn_app: '📱 Install directly on Android (Option 1)',
      card4_btn_yt: '📺 Download YouTube 432 Hz Script (.user.js)',

      bf_title: '🌐 Differences between browsers & improving together',
      bf_intro: 'Because every browser and device handles audio slightly differently, you may notice small differences in playback:',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android):</strong> full support for the app, the 5 built-in test tracks, the 5-band Equalizer, and smooth 1.0x 432 Hz WAV playback.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac):</strong> on iPhone and iPad, Apple keeps master volume tied to the physical side buttons. Occasionally Safari may ask for one extra tap on Play after a quick silent analysis.',
      bf_li3: '<strong>Older devices or other browsers:</strong> listening to very large MP3 files or using another browser and noticing any difference in clarity or smoothness?',
      bf_invite: '🤝 <strong>Help us make the app great on your browser too!</strong> If you notice anything unusual on your phone, computer, or browser — or have a suggestion — feel free to leave a comment below (mentioning your device and browser helps a lot), and I will gladly work with my AI assistant to improve it for your setup!',
      cmt_title: '💬 Comments, questions & feedback',
      cmt_desc: 'Feel free to share your listening impressions, questions, or suggestions below in your own language — every message helps us improve the app for your device and browser.',

      footer_text: '432 Hz Smart DAC v10 • Free, 100% offline, with zero ads or data collection.',
      footer_collab: '✨ Crafted in collaboration with <strong>Antigravity AI</strong>, connected with other smart AI applications — created together to bring warmth, clarity, and life back to digital music.',

      guide_badge: '📖 Background, Visual Comparison, DAC Dongle & Listening Guide',
      guide_title: 'Everything about the 432 Hz Smart DAC (v10)',
      guide_lead:
        'Why does music sometimes feel warm, spacious, and deeply restorative — while at other times digital playback feels sterile, harsh, or tiring? Here we explain every musical and technical aspect clearly, with a visual waveform comparison.',

      hl_badge: '✨ Key Insight • Highlight',
      hl_title: 'Why standard digital audio often sounds "cold and lifeless"',
      hl_intro:
        'Musicians, sound healers, and attentive listeners immediately notice the difference between a living acoustic instrument (or a well-crafted analog recording) and typical digital playback from a phone or computer. That feeling is very real — see the visual comparison below and the four concrete causes:',
      visual_alt: 'Visual comparison between harsh clipped digital audio and warm smooth 432 Hz audio',
      legend_cold: '<strong>🔴 Top — Standard digital playback:</strong> stepped edges, flat-clipped peaks slamming into the digital ceiling, and stripped harmonics create harshness and listener fatigue.',
      legend_warm: '<strong>🟢 Bottom — Pure 432 Hz Smart DAC sound:</strong> smooth organic waves with intact warm overtones and generous breathing room below the ceiling.',
      hl_p1_title: '1. Stripped-away overtones (MP3 & streaming compression)',
      hl_p1_desc:
        'To shrink file sizes, lossy formats like MP3 and streaming services discard delicate upper harmonics, air, and natural room decay. Yet those subtle micro-details are precisely what give voices, strings, and singing bowls their living warmth and emotional resonance.',
      hl_p2_title: '2. Crushed dynamics & digital clipping',
      hl_p2_desc:
        'Many modern recordings are pushed so loud (the "Loudness War") that natural breathing room disappears and wave peaks are literally chopped flat at 0 dBFS. Those clipped edges generate unnatural, brittle high-frequency harmonics that crackle and quietly fatigue the ear and nervous system.',
      hl_p3_title: '3. Rough software mixers & sloppy resampling',
      hl_p3_desc:
        'Everyday operating systems and browser players routinely pass audio through multiple software mixers and low-precision resamplers. This smears subtle phase relationships between harmonics, leaving the sound flat, glassy, and emotionally distant.',
      hl_p4_title: '4. The brighter 440 Hz standard vs. the warmth of 432 Hz',
      hl_p4_desc:
        'Modern concert pitch A4 = 440 Hz sits slightly higher (31.77 cents) than A4 = 432 Hz. Many listeners perceive 440 Hz as slightly more tense or edgy over long sessions, whereas 432 Hz feels calmer, fuller, and more organically grounded.',

      sec1_title: '🎵 1. How 440 Hz ↔ 432 Hz works — and why 432 Hz always stays 1:1',
      sec1_p1:
        'Most commercial music is tuned to A4 = 440 Hz. To bring it accurately to A4 = 432 Hz, the player lowers playback speed by the exact mathematical ratio 432 / 440 (0.981818..., or -31.77 cents) without artificial time-stretching or granular pitch-shift artifacts. It behaves just like gently slowing an analog tape or vinyl record: completely fluid, coherent, and organic.',
      sec1_p2:
        'Equally important: if you play music that is already tuned to 432 Hz, specialized sound-healing frequencies (solfeggio, crystal bowls, binaural tones), or spoken voice, the automatic detector leaves it 100% untouched (Direct 1:1) — so a true 432 Hz recording is never accidentally shifted down to 424 Hz.',

      sec2_title: '🛡️ 2. Inside v10 (deeper multi-point analysis & Anti-Crackle protection)',
      sec2_li1:
        '<strong>Longer, multi-point silent background analysis:</strong> When you load a track, v10 silently analyzes a longer window across multiple points from the start of the file (up to 18 high-resolution 16,384-point FFT frames with consensus voting). That prevents a brief quiet intro from being misread and locks accurately between 440 Hz and 432 Hz — without ever interrupting playback.',
      sec2_li2:
        '<strong>Direct Hardware Route when EQ is Off:</strong> With the 5-band Equalizer turned off, mobile playback takes the clean direct hardware path to your phone DAC or headphones — zero unnecessary WebAudio processing.',
      sec2_li3:
        '<strong>Anti-Crackle Headroom (-2.5 dB) & Smooth Peak Protection:</strong> Many MP3s contain peaks exceeding digital full scale (1.00). Version 10 builds in clean headroom, calculates exact combined compensation across all 5 EQ bands when EQ is active, and applies an invisible 4× oversampled soft ceiling so harsh digital clipping cannot occur.',
      sec2_li4:
        '<strong>Built-in 432 Hz & 440 Hz Test Generator:</strong> Two buttons let you verify live by ear that a pure 432 Hz tone stays 1:1 at 432 Hz, while a 440 Hz tone automatically tunes down to 432 Hz.',

      dac_title: '🔌 3. Do you need a separate DAC dongle?',
      dac_lead:
        '<strong>Short answer: No, it is not required!</strong> The 432 Hz Smart DAC works straight out of the box on any smartphone, tablet, or computer — with built-in speakers, regular earbuds, wired headphones, or Bluetooth.',
      dac_li1:
        '<strong>When is a USB-C DAC dongle a worthwhile upgrade?</strong> Many newer phones no longer have a 3.5 mm headphone jack. A compact, affordable <strong>USB-C to 3.5 mm DAC dongle</strong> (starting around $10–$35) lets you plug in quality wired headphones and bypass Bluetooth re-compression.',
      dac_li2:
        '<strong>For discerning ears & sound healing:</strong> When listening to lossless recordings (FLAC / WAV), singing bowls, or delicate overtones, a clean external USB DAC (or a phone with a built-in Hi-Fi / Quad DAC) often delivers a noticeably quieter background, richer warmth, and deeper spaciousness.',
      dac_li3:
        '<strong>On a laptop or desktop PC:</strong> Your computer’s built-in headphone or line output already works well; an external USB DAC is mainly helpful if you notice faint electronic background hiss with sensitive headphones.',
      dac_analog_note:
        '✨ <strong>Digital vs. true analog:</strong> Although a DAC is technically a substitute for true analog sound, clean and well-crafted playback is so natural and fluid that even people with exceptionally sensitive hearing do not notice the difference.',

      sec3_title: '🎧 4. Practical listening tips for the richest, warmest sound',
      sec3_li1:
        '<strong>Prefer FLAC or WAV over low-bitrate MP3:</strong> Lossless files preserve subtle harmonics, ambience, and natural timbre.',
      sec3_li2:
        '<strong>Choose wired headphones over Bluetooth when possible:</strong> Bluetooth re-compresses audio over the air. A clean wired connection reveals the full warmth and clarity.',
      sec3_li3:
        '<strong>Be aware of already-clipped source recordings:</strong> If a recording was pushed past 0 dBFS during original mastering, no player can completely erase baked-in clipping — though v10 guarantees no extra distortion is ever added on top.',
      sec3_li4:
        '<strong>Use the 5-band Equalizer gently:</strong> Subtle adjustments (such as the "Warm" preset or ±1 to 3 dB) sound most natural. Switch EQ off for the purest 1:1 hardware path.',

      sec4_title: '🔒 5. Complete freedom & privacy',
      sec4_p1:
        '432 Hz Smart DAC v10 runs 100% locally on your own device. No audio is ever uploaded, and there are no accounts, ads, or trackers. Once installed, it even works in airplane mode.',

      guide_cta_app: '▶ Open the 432 Hz Smart DAC App (v10)',
      guide_cta_home: '← Back to Home & Downloads'
    },

    de: {
      page_title_home: '432 Hz Smart DAC v10 — Reiner 432 Hz Musikplayer & Downloads',
      page_title_guide: 'Ausführliche Erklärung — 432 Hz Smart DAC v10, Beispielbild & DAC-Dongle',
      nav_home: '🏠 Start & Downloads',
      nav_app: '🎵 App-Vorschau',
      nav_guide: '📖 Ausführliche Erklärung',
      btn_translate: '🌍 Übersetzen',
      tr_title: '🌍 In jede Sprache weltweit übersetzen',
      tr_desc: 'Wähle oben direkt 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES oder 🇳🇱 NL (100% offline). Für jede andere Sprache (Italienisch, Portugiesisch, Polnisch, Arabisch, Japanisch usw.) nutze den Knopf unten:',
      tr_btn_web: '🌐 Diese Seite in meiner Sprache öffnen (Google Translate)',
      tr_local_note: '💡 Tipp: Sobald die Seite online ist, übersetzt dieser Knopf die gesamte Seite mit 1 Klick in jede Sprache. Im Browser funktioniert auch immer Rechtsklick → „Übersetzen“.',

      hero_badge: '✨ Version 10 • Reine 432 Hz Edition • 100% Offline & Kostenlos',
      hero_title: '432 Hz Smart DAC Player',
      hero_lead:
        'Ein reiner, ruhiger Musikplayer für Smartphone und Computer. Erkennt automatisch, ob Musik in 440 Hz oder bereits in 432 Hz gestimmt ist — stimmt 440 Hz warm auf 432 Hz ab und lässt 432 Hz, Heilfrequenzen und Sprache 100% unverändert (Direct 1:1).',

      concise_title: '⚡ Auf einen Blick — was diese App besonders und einzigartig macht',
      c1_title: '🤖 Automatische 440 / 432 Hz Erkennung',
      c1_desc: 'Misst still und gründlich über mehrere Stellen ab Titelbeginn im Hintergrund und verriegelt zuverlässig.',
      c2_title: '💎 Reiner Hardware-Pfad (Direct 1:1)',
      c2_desc: 'Keine unnötige Software-Verfärbung: Aufnahmen in 432 Hz bleiben 1:1 unverändert.',
      c3_title: '🎚️ 5-Band Equalizer & Feine Lautstärke',
      c3_desc: 'Klang fein anpassen mit 6 Presets oder Reglern — oder ausschalten für den reinsten Hardware-Pfad.',
      c4_title: '🔒 100% Offline, Privat & Werbefrei',
      c4_desc: 'Kein Konto, kein Tracking, keine Werbung. Deine Musik verlässt niemals dein eigenes Gerät.',

      cta_open_app: '▶ 432 Hz App öffnen & installieren (v10)',
      cta_read_guide: '📖 Ausführliche Erklärung, Beispielbild & DAC-Info',
      cta_downloads: '⬇️ Alle 4 Download-Formate ansehen',

      teaser_title: '✨ Highlight: Warum gewöhnlicher digitaler Klang oft „kühl und leblos“ wirkt',
      teaser_desc:
        'Viele feinhörige Menschen spüren, dass digitale Standardmusik ermüdend, hart oder emotionslos klingt. Lies unsere Erklärung inklusive anschaulichem Beispielbild und Infos zum Thema DAC-Dongle.',
      teaser_btn: 'Erklärung + Beispielbild ansehen →',

      dl_heading: '⬇️ Wähle dein gewünschtes Format (4 Optionen)',
      dl_sub:
        'Alle Versionen sind auf dem neuesten Stand v10.3 — mit stiller Messung vor dem Start, 5 eingebauten Testtracks, eigenen gespeicherten Playlists, 5-Band Equalizer und 5 Sprachen.',

      card1_tag: 'Empfohlen • Android & iPhone',
      card1_title: '1. Direkt als App installieren (Web-App)',
      card1_desc: 'Der einfachste und sicherste Weg für Android und iPhone. Mit einem Tipp auf dem Startbildschirm — danach 100% offline mit eigenem Symbol.',
      card1_li1: 'Android (Firefox / Chrome): tippe auf ⋮ → App installieren',
      card1_li2: 'iPhone / iPad (Safari): tippe auf Teilen → Zum Home-Bildschirm',
      card1_li3: 'Immer die neueste v10.3 mit 5 Testtracks, eigenen Playlists & 5 Sprachen',
      card1_btn: '🚀 App öffnen & installieren (v10.3)',

      card2_tag: 'Universell • Jedes Gerät',
      card2_title: '2. Einzelne Offline-Datei (.html)',
      card2_desc: 'Der komplette v10.3 Player inklusive eingebauter Erklärung in einer einzigen kleinen Datei (~153 KB).',
      card2_li1: 'Läuft direkt im Browser auf Android, iPhone, Windows, Mac und Linux',
      card2_li2: '100% eigenständig — kein Internet und keine Installation nötig',
      card2_li3: 'Enthält 5 Testtracks, eigene Playlists, 5-Band EQ & alle 5 Sprachen',
      card2_btn: '⬇️ 432Hz_Smart_DAC_v10_Offline.html herunterladen',

      card3_tag: 'Computer • Windows, Mac & Linux',
      card3_title: '3. Computer-Pakete (.zip)',
      card3_desc: 'Fertige v10.3 Pakete für Laptop oder Desktop — Windows/Mac Startpaket oder Linux Mint Desktop Edition (.m3u8 Playlists + System-DAC).',
      card3_li1: 'Windows / Mac: entpacken und per Doppelklick starten (mit 5 Testtracks & Playlists)',
      card3_li2: 'Linux Mint / Ubuntu: v10.3 Desktop-App (1.0x 432 Hz MP3/FLAC/WAV + .m3u8) + PipeWire DAC',
      card3_btn_win: '💻 Windows & Mac Paket (.zip)',
      card3_btn_lin: '🐧 Linux PC Paket (.zip)',

      card4_tag: 'Android Extra • App & YouTube',
      card4_title: '4. Android-App (.apk) & Firefox YouTube-Skript',
      card4_desc: 'Auf Android installierst du die neueste v10.3 direkt über Option 1 (Vollbild-App, 100% offline, ohne Warnmeldung).',
      card4_li1: 'Keine Sicherheitswarnungen bei Installation über Option 1 (v10.3)',
      card4_li2: 'Extra: 432 Hz Skript für YouTube in Firefox Android (Violentmonkey)',
      card4_btn_app: '📱 Direkt auf Android installieren (Option 1)',
      card4_btn_yt: '📺 YouTube 432 Hz Skript (.user.js)',

      bf_title: '🌐 Unterschiede zwischen Browsern & gemeinsam verbessern',
      bf_intro: 'Da jeder Browser und jedes Gerät Audio etwas anders verarbeitet, kann es kleine Unterschiede bei der Wiedergabe geben:',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android):</strong> volle Unterstützung für die App, die 5 eingebauten Testtracks, den 5-Band Equalizer und geschmeidige 1.0x 432 Hz WAV-Wiedergabe.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac):</strong> auf iPhone/iPad steuert Apple die Lautstärke immer über die seitlichen Hardware-Tasten.',
      bf_li3: '<strong>Ältere Geräte oder andere Browser:</strong> fällt dir auf deinem Gerät oder Browser etwas beim Klang auf?',
      bf_invite: '🤝 <strong>Hilf uns, die App auch für deinen Browser zu optimieren!</strong> Schreib einfach unten einen Kommentar (gerne mit Gerät und Browser) — ich schaue es mir mit meinem KI-Assistenten an und verbessere es gerne für dich!',
      cmt_title: '💬 Kommentare, Fragen & Feedback',
      cmt_desc: 'Teile unten gerne deine Höreindrücke, Fragen oder Vorschläge in deiner eigenen Sprache — jede Nachricht hilft uns, die App für dein Gerät und deinen Browser weiter zu verbessern.',

      footer_text: '432 Hz Smart DAC v10 • Frei, 100% offline und ohne Werbung oder Datensammlung.',
      footer_collab: '✨ Mit Sorgfalt entstanden in Zusammenarbeit mit <strong>Antigravity AI</strong>, verbunden mit weiteren intelligenten KI-Anwendungen — gemeinsam entwickelt, um digitaler Musik wieder Wärme, Reinheit und Lebendigkeit zu schenken.',

      guide_badge: '📖 Hintergründe, Beispielbild, DAC-Dongle & Hör-Tipps',
      guide_title: 'Alles über den 432 Hz Smart DAC (v10)',
      guide_lead: 'Warum klingt Musik manchmal warm, räumlich und wohltuend — und ein anderes Mal hart, flach oder anstrengend? Hier erklären wir alle Zusammenhänge verständlich mit einem Beispielbild.',

      hl_badge: '✨ Kernerkenntnis • Highlight',
      hl_title: 'Warum gewöhnlicher digitaler Klang oft „kühl und leblos“ klingt',
      hl_intro: 'Musiker, Klangtherapeuten und aufmerksame Hörer bemerken sofort den Unterschied zwischen einem lebendigen Instrument und alltäglicher digitaler Wiedergabe. Sieh dir den visuellen Vergleich unten an:',
      visual_alt: 'Visueller Vergleich zwischen kühlem übersteuertem Digitalklang und warmem fließendem 432 Hz Klang',
      legend_cold: '<strong>🔴 Oben — Standard-Digitalklang:</strong> kantige Stufen, abgeschnittene Spitzen (Clipping) und fehlende Obertöne sorgen für Härte und Hörermüdung.',
      legend_warm: '<strong>🟢 Unten — Reiner 432 Hz Smart DAC Klang:</strong> geschmeidige, organische Wellen mit intakten Obertönen und freiem Raum unter dem Limit.',
      hl_p1_title: '1. Abgeschnittene Obertöne (MP3 & Streaming)',
      hl_p1_desc: 'Um Dateien klein zu halten, entfernen MP3 und Streamingdienste feinste Obertöne und natürlichen Raumklang.',
      hl_p2_title: '2. Plattgedrückte Dynamik & digitales Clipping',
      hl_p2_desc: 'Viele moderne Aufnahmen sind so extrem laut gemastert („Loudness War“), dass Spitzen bei 0 dBFS hart abgeschnitten werden und Knistern erzeugen.',
      hl_p3_title: '3. Grobe Software-Mixer & ungenaues Resampling',
      hl_p3_desc: 'Standard-Betriebssysteme leiten Audio oft durch mehrere Software-Stufen, wodurch feine Phasenbeziehungen verschmieren.',
      hl_p4_title: '4. Die hellere 440 Hz Norm vs. die Ruhe von 432 Hz',
      hl_p4_desc: 'A4 = 440 Hz liegt 31,77 Cent höher als A4 = 432 Hz. Viele Hörer empfinden 432 Hz als ruhiger, voller und organischer.',

      sec1_title: '🎵 1. Wie 440 Hz ↔ 432 Hz funktioniert — und warum 432 Hz immer 1:1 bleibt',
      sec1_p1: 'Musik in 440 Hz wird exakt im mathematischen Verhältnis 432 / 440 (-31,77 Cent) ohne künstliches Pitch-Shifting abgespielt — organisch und frei von digitalen Artefakten.',
      sec1_p2: 'Aufnahmen in 432 Hz, Klangschalen, Solfeggio-Frequenzen oder Sprache bleiben automatisch 100% unverändert (Direct 1:1).',

      sec2_title: '🛡️ 2. Die Technik von v10 (tiefere Mehrfach-Messung & Anti-Knister Schutz)',
      sec2_li1: '<strong>Längere, mehrstufige stille Hintergrund-Messung:</strong> v10 analysiert ein längeres Zeitfenster über mehrere Stellen ab Titelbeginn (bis zu 18 16.384-Punkt-Messungen mit Mehrheitsentscheid), damit ein kurzes Intro nicht fehlgedeutet wird.',
      sec2_li2: '<strong>Direkter Hardware-Pfad bei EQ Aus:</strong> Keine unnötige Software-Zwischenstufe auf dem Smartphone.',
      sec2_li3: '<strong>Anti-Knister Schutz (-2,5 dB Headroom & sanfte Begrenzung):</strong> Automatische exakte Kompensation über alle 5 EQ-Bänder plus 4× überabgetasteter Schutz gegen digitales Clipping.',
      sec2_li4: '<strong>Eingebauter 432 / 440 Hz Testgenerator:</strong> Überprüfe live mit eigenen Ohren, wie 432 Hz 1:1 bleibt und 440 Hz sauber auf 432 Hz abgestimmt wird.',

      dac_title: '🔌 3. Braucht man einen extra DAC-Dongle?',
      dac_lead: '<strong>Kurze Antwort: Nein, das ist nicht nötig!</strong> Der 432 Hz Smart DAC funktioniert sofort auf jedem Smartphone, Tablet oder Computer — über Lautsprecher, normale Kopfhörer oder Bluetooth.',
      dac_li1: '<strong>Wann lohnt sich ein USB-C DAC-Dongle?</strong> Viele neue Smartphones haben keinen 3,5-mm-Anschluss mehr. Mit einem kompakten <strong>USB-C auf 3,5 mm DAC-Dongle</strong> (ab ca. 10–35 €) nutzt du Kabelkopfhörer ohne Bluetooth-Kompression.',
      dac_li2: '<strong>Für Feinhörer & Klangarbeit:</strong> Bei FLAC/WAV-Dateien und Klangschalen sorgt ein guter USB-DAC (oder ein Smartphone mit integriertem Hi-Fi / Quad DAC) für einen noch ruhigeren Hintergrund und feinere Raumtiefe.',
      dac_li3: '<strong>Am PC oder Laptop:</strong> Der eingebaute Kopfhörerausgang reicht meist völlig aus; ein USB-DAC hilft vor allem, wenn empfindliche Kopfhörer leichtes Grundrauschen vom PC hörbar machen.',
      dac_analog_note: '✨ <strong>Digital vs. echtes Analog:</strong> Obwohl ein DAC im Kern ein Ersatz für echtes Analog bleibt, ist eine reine, gut abgestimmte Wiedergabe so natürlich und fließend, dass selbst sehr feinhörige Menschen keinen Unterschied bemerken.',

      sec3_title: '🎧 4. Praktische Tipps für den wärmsten Klang',
      sec3_li1: '<strong>FLAC oder WAV statt niedriger MP3-Bitrate:</strong> Verlustfreie Dateien bewahren alle Obertöne.',
      sec3_li2: '<strong>Kabelkopfhörer statt Bluetooth nutzen:</strong> Bluetooth komprimiert den Klang erneut.',
      sec3_li3: '<strong>Übersteuerte Quelldateien beachten:</strong> Bereits in der Aufnahme abgeschnittene Spitzen lassen sich nicht völlig rückgängig machen, aber v10 fügt keine neue Verzerrung hinzu.',
      sec3_li4: '<strong>Den 5-Band EQ dezent einsetzen:</strong> Kleine Korrekturen klingen am natürlichsten; EQ Aus bietet den reinsten 1:1 Pfad.',

      sec4_title: '🔒 5. Volle Freiheit & Privatsphäre',
      sec4_p1: '432 Hz Smart DAC v10 läuft 100% lokal auf deinem Gerät — ohne Konten, Werbung oder Tracker, sogar im Flugmodus.',

      guide_cta_app: '▶ 432 Hz Smart DAC App (v10) öffnen',
      guide_cta_home: '← Zurück zu Start & Downloads'
    },

    fr: {
      page_title_home: '432 Hz Smart DAC v10 — Lecteur 432 Hz Pur & Téléchargements',
      page_title_guide: 'Guide Complet — 432 Hz Smart DAC v10, Image d’Exemple & Dongle DAC',
      nav_home: '🏠 Accueil & Téléchargements',
      nav_app: '🎵 Aperçu de l’app',
      nav_guide: '📖 Guide Complet',
      btn_translate: '🌍 Traduire',
      tr_title: '🌍 Traduire dans toutes les langues du monde',
      tr_desc: 'Choisissez 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES ou 🇳🇱 NL ci-dessus (100% hors-ligne). Pour toute autre langue (italien, portugais, polonais, arabe, japonais…), utilisez le bouton ci-dessous :',
      tr_btn_web: '🌐 Ouvrir cette page dans ma langue (Google Translate)',
      tr_local_note: '💡 Astuce : une fois en ligne, ce bouton traduit tout le site en 1 clic dans n’importe quelle langue. Sur ordinateur ou téléphone, vous pouvez aussi utiliser Clic droit → « Traduire ».',

      hero_badge: '✨ Version 10 • Édition 432 Hz Pure • 100% Hors-ligne & Gratuit',
      hero_title: 'Lecteur 432 Hz Smart DAC',
      hero_lead:
        'Un lecteur musical pur et apaisant pour smartphone et ordinateur. Détecte automatiquement si un morceau est en 440 Hz ou déjà en 432 Hz — accorde chaleureusement le 440 Hz en 432 Hz tout en laissant le 432 Hz, les fréquences harmoniques et la voix 100% intacts (Direct 1:1).',

      concise_title: '⚡ En un coup d’œil — ce qui rend cette app spéciale et unique',
      c1_title: '🤖 Détection Automatique 440 / 432 Hz',
      c1_desc: 'Analyse silencieusement et en profondeur sur plusieurs points dès le début de chaque piste puis verrouille.',
      c2_title: '💎 Chemin Matériel Pur (Direct 1:1)',
      c2_desc: 'Aucune coloration logicielle inutile : les enregistrements déjà en 432 Hz restent parfaitement intacts.',
      c3_title: '🎚️ Égaliseur 5 Bandes & Volume Fin',
      c3_desc: 'Ajustez subtilement le timbre avec 6 préréglages ou curseurs — ou coupez l’EQ pour le chemin matériel le plus pur.',
      c4_title: '🔒 100% Hors-ligne, Privé & Sans Publicité',
      c4_desc: 'Aucun compte, aucun pistage, aucune publicité. Votre musique reste toujours sur votre appareil.',

      cta_open_app: '▶ Ouvrir & Installer l’App 432 Hz (v10)',
      cta_read_guide: '📖 Guide complet, image d’exemple & info dongle DAC',
      cta_downloads: '⬇️ Voir les 4 formats de téléchargement',

      teaser_title: '✨ À la une : Pourquoi l’audio numérique standard paraît souvent « froid et sans âme »',
      teaser_desc:
        'De nombreux musiciens et auditeurs sensibles trouvent le son numérique courant fatigant, dur ou plat. Découvrez notre guide complet avec une image comparative claire et tout savoir sur l’utilité d’un dongle DAC.',
      teaser_btn: 'Voir le guide + l’image d’exemple →',

      dl_heading: '⬇️ Choisissez votre format (4 options)',
      dl_sub: 'Toutes les versions sont à jour en v10.3 : analyse silencieuse avant lecture, 5 pistes de test intégrées, listes enregistrées, égaliseur 5 bandes et 5 langues.',

      card1_tag: 'Recommandé • Android & iPhone',
      card1_title: '1. Installer directement en tant qu’App (Web-App)',
      card1_desc: 'La solution la plus simple et la plus sûre sur Android et iPhone. Un seul clic l’ajoute à votre écran d’accueil — fonctionne ensuite 100% hors-ligne.',
      card1_li1: 'Android (Firefox / Chrome) : appuyez sur ⋮ → Installer l’application',
      card1_li2: 'iPhone / iPad (Safari) : appuyez sur Partager → Sur l’écran d’accueil',
      card1_li3: 'Toujours la dernière v10.3 avec 5 pistes de test, listes enregistrées & 5 langues',
      card1_btn: '🚀 Ouvrir & Installer l’App (v10.3)',

      card2_tag: 'Universel • Tout Appareil',
      card2_title: '2. Fichier Unique Hors-ligne (.html)',
      card2_desc: 'Tout le lecteur v10.3 + le guide intégré dans un seul petit fichier autonome (~153 Ko).',
      card2_li1: 'Fonctionne dans tout navigateur sur Android, iPhone, Windows, Mac et Linux',
      card2_li2: '100% autonome — sans internet ni installation',
      card2_li3: 'Inclut 5 pistes de test, listes enregistrées, EQ 5 bandes & 5 langues',
      card2_btn: '⬇️ Télécharger 432Hz_Smart_DAC_v10_Offline.html',

      card3_tag: 'Ordinateur • Windows, Mac & Linux',
      card3_title: '3. Packs Ordinateur (.zip)',
      card3_desc: 'Packs v10.3 prêts à l’emploi — pack Windows/Mac ou édition Bureau Linux Mint (listes .m3u8 + DAC système).',
      card3_li1: 'Windows / Mac : décompressez et double-cliquez (avec 5 pistes de test & listes)',
      card3_li2: 'Linux Mint / Ubuntu : app bureau v10.3 (MP3/FLAC/WAV 1.0x 432 Hz + .m3u8) + DAC PipeWire',
      card3_btn_win: '💻 Pack Windows & Mac (.zip)',
      card3_btn_lin: '🐧 Pack PC Linux (.zip)',

      card4_tag: 'Android Extra • App & YouTube',
      card4_title: '4. App Android (.apk) & Script YouTube Firefox',
      card4_desc: 'Sur Android, l’Option 1 installe directement la dernière v10.3 plein écran 100% hors-ligne sans alerte « source inconnue ».',
      card4_li1: 'Aucun avertissement de sécurité via l’Option 1 (v10.3)',
      card4_li2: 'Bonus : script 432 Hz pour YouTube sur Firefox Android (Violentmonkey)',
      card4_btn_app: '📱 Installer directement sur Android (Option 1)',
      card4_btn_yt: '📺 Script YouTube 432 Hz (.user.js)',

      bf_title: '🌐 Différences entre navigateurs & amélioration ensemble',
      bf_intro: 'Chaque navigateur et appareil traitant le son légèrement différemment, de petites nuances de lecture peuvent apparaître :',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android) :</strong> prise en charge complète de l’app, des 5 pistes de test intégrées, de l’égaliseur 5 bandes et de la lecture WAV 432 Hz fluide à 1.0x.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac) :</strong> sur iPhone/iPad, le volume reste toujours contrôlé par les boutons latéraux de l’appareil.',
      bf_li3: '<strong>Appareils plus anciens ou autres navigateurs :</strong> remarquez-vous quelque chose d’inhabituel sur votre navigateur ?',
      bf_invite: '🤝 <strong>Aidez-nous à améliorer l’app pour votre navigateur !</strong> Laissez un commentaire ci-dessous (en précisant votre appareil et navigateur) — je travaillerai volontiers avec mon assistant IA pour l’améliorer pour vous !',
      cmt_title: '💬 Commentaires, questions & retours',
      cmt_desc: 'N’hésitez pas à partager vos impressions d’écoute, questions ou suggestions ci-dessous dans votre propre langue — chaque message nous aide à améliorer l’app pour votre appareil et votre navigateur.',

      footer_text: '432 Hz Smart DAC v10 • Libre, 100% hors-ligne, sans publicité ni collecte de données.',
      footer_collab: '✨ Créé avec soin en collaboration avec <strong>Antigravity AI</strong>, associé à d’autres applications d’IA intelligentes — conçu ensemble pour redonner chaleur, pureté et vie à la musique numérique.',

      guide_badge: '📖 Comprendre le Son, Image d’Exemple & Dongle DAC',
      guide_title: 'Tout savoir sur le 432 Hz Smart DAC (v10)',
      guide_lead: 'Pourquoi la musique paraît-elle parfois chaleureuse et vivante — et d’autres fois dure ou fatigante ? Voici tous les aspects expliqués simplement avec une comparaison visuelle.',

      hl_badge: '✨ Point Essentiel • À la une',
      hl_title: 'Pourquoi l’audio numérique standard paraît souvent « froid et sans émotion »',
      hl_intro: 'Les musiciens, praticiens sonores et auditeurs attentifs ressentent immédiatement la différence entre un instrument vivant et une lecture numérique ordinaire. Voyez la différence ci-dessous :',
      visual_alt: 'Comparaison visuelle entre un son numérique écrêté et un son 432 Hz fluide et chaleureux',
      legend_cold: '<strong>🔴 Haut — Audio numérique standard :</strong> marches abruptes, crêtes coupées (écrêtage) et harmoniques absentes créent dureté et fatigue auditive.',
      legend_warm: '<strong>🟢 Bas — Son pur 432 Hz Smart DAC :</strong> ondes fluides et organiques avec harmoniques préservées et espace libre sous le plafond.',
      hl_p1_title: '1. Harmoniques supprimées (MP3 & streaming)',
      hl_p1_desc: 'Pour réduire la taille des fichiers, le MP3 et le streaming éliminent les harmoniques les plus fines et la réverbération naturelle.',
      hl_p2_title: '2. Dynamique écrasée & écrêtage numérique (clipping)',
      hl_p2_desc: 'De nombreux enregistrements modernes sont poussés si fort que les crêtes sont coupées à 0 dBFS, produisant des crépitements qui fatiguent l’oreille.',
      hl_p3_title: '3. Mixeurs logiciels grossiers & rééchantillonnage',
      hl_p3_desc: 'Les systèmes et navigateurs font souvent passer le son par plusieurs couches peu précises, brouillant les relations de phase.',
      hl_p4_title: '4. La norme 440 Hz plus tendue face au naturel du 432 Hz',
      hl_p4_desc: 'Le La 440 Hz est légèrement plus haut (31,77 cents) que le La 432 Hz, souvent ressenti comme plus rond et apaisant.',

      sec1_title: '🎵 1. Comment fonctionne le 440 Hz ↔ 432 Hz — et pourquoi le 432 Hz reste 1:1',
      sec1_p1: 'La musique en 440 Hz est ajustée selon le rapport mathématique exact 432 / 440 (-31,77 cents), de manière fluide et organique.',
      sec1_p2: 'Les enregistrements déjà en 432 Hz, bols chantants, fréquences solfeggio ou voix parlées restent automatiquement 100% intacts (Direct 1:1).',

      sec2_title: '🛡️ 2. Au cœur de la v10 (analyse multi-points & protection Anti-Crépitement)',
      sec2_li1: '<strong>Analyse silencieuse approfondie sur plusieurs points :</strong> v10 examine une fenêtre plus longue sur plusieurs segments dès le début du morceau (jusqu’à 18 mesures FFT 16 384 points par consensus) pour éviter toute erreur sur une intro douce.',
      sec2_li2: '<strong>Chemin matériel direct quand l’EQ est coupé :</strong> Aucun traitement superflu sur smartphone.',
      sec2_li3: '<strong>Protection Anti-Crépitement (-2,5 dB & plafond doux) :</strong> Compensation exacte des 5 bandes EQ et écrêteur doux suréchantillonné 4×.',
      sec2_li4: '<strong>Générateur de test 432 / 440 Hz intégré :</strong> Vérifiez en direct à l’oreille que le 432 Hz reste 1:1 et que le 440 Hz descend à 432 Hz.',

      dac_title: '🔌 3. Faut-il un dongle DAC externe ?',
      dac_lead: '<strong>Réponse courte : Non, ce n’est pas obligatoire !</strong> Le 432 Hz Smart DAC fonctionne immédiatement sur tout téléphone, tablette ou ordinateur — haut-parleurs, écouteurs ou Bluetooth.',
      dac_li1: '<strong>Quand un dongle DAC USB-C est-il un vrai plus ?</strong> Beaucoup de téléphones récents n’ont plus de prise jack 3,5 mm. Un petit <strong>dongle DAC USB-C vers 3,5 mm</strong> (dès ~10–35 €) permet un casque filaire sans recompression Bluetooth.',
      dac_li2: '<strong>Pour les oreilles exigeantes :</strong> Avec des fichiers FLAC/WAV ou des bols chantants, un bon DAC USB externe (ou un téléphone avec DAC Hi-Fi intégré) offre un silence de fond et une chaleur remarquables.',
      dac_li3: '<strong>Sur ordinateur :</strong> La sortie casque intégrée suffit généralement très bien ; un DAC USB aide surtout si vous entendez un léger souffle avec un casque sensible.',
      dac_analog_note: '✨ <strong>Numérique vs analogique pur :</strong> Bien qu’un DAC reste sur le plan technique un substitut à l’analogique pur, une restitution propre et soignée est si naturelle et fluide que même les personnes à l’ouïe très fine ne remarquent aucune différence.',

      sec3_title: '🎧 4. Conseils pratiques pour une écoute chaleureuse',
      sec3_li1: '<strong>Privilégiez le FLAC ou le WAV plutôt que les MP3 compressés :</strong> Toutes les harmoniques subtiles sont préservées.',
      sec3_li2: '<strong>Préférez un casque filaire au Bluetooth :</strong> Le Bluetooth recompresse le signal audio.',
      sec3_li3: '<strong>Attention aux fichiers déjà saturés :</strong> Si la source originale est déjà écrêtée, aucun lecteur ne peut effacer entièrement le défaut, mais la v10 n’ajoute aucune distorsion supplémentaire.',
      sec3_li4: '<strong>Utilisez l’EQ 5 bandes avec finesse :</strong> De légers réglages offrent le rendu le plus naturel ; coupez l’EQ pour la pureté 1:1.',

      sec4_title: '🔒 5. Liberté totale & vie privée',
      sec4_p1: '432 Hz Smart DAC v10 fonctionne 100% localement sur votre appareil — sans compte, publicité ni pistage, même en mode avion.',

      guide_cta_app: '▶ Ouvrir l’App 432 Hz Smart DAC (v10)',
      guide_cta_home: '← Retour à l’Accueil & Téléchargements'
    },

    es: {
      page_title_home: '432 Hz Smart DAC v10 — Reproductor 432 Hz Puro y Descargas',
      page_title_guide: 'Guía Completa — 432 Hz Smart DAC v10, Imagen de Ejemplo y Dongle DAC',
      nav_home: '🏠 Inicio y Descargas',
      nav_app: '🎵 Vista previa',
      nav_guide: '📖 Guía Completa',
      btn_translate: '🌍 Traducir',
      tr_title: '🌍 Traducir a cualquier idioma del mundo',
      tr_desc: 'Elige 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES o 🇳🇱 NL arriba (100% sin conexión). ¿Hablas otro idioma (italiano, portugués, polaco, árabe, japonés…)? Usa el botón de abajo:',
      tr_btn_web: '🌐 Abrir esta página en mi idioma (Google Translate)',
      tr_local_note: '💡 Consejo: una vez publicada en internet, este botón traduce todo el sitio con 1 clic a cualquier idioma. En cualquier PC o móvil también puedes hacer clic derecho → «Traducir».',

      hero_badge: '✨ Versión 10 • Edición 432 Hz Pura • 100% Sin Conexión y Gratis',
      hero_title: 'Reproductor 432 Hz Smart DAC',
      hero_lead:
        'Un reproductor musical puro y sereno para teléfono y ordenador. Detecta automáticamente si una grabación está en 440 Hz o ya en 432 Hz — afina cálidamente el 440 Hz a 432 Hz y deja el 432 Hz, frecuencias sanadoras y voz 100% intactos (Directo 1:1).',

      concise_title: '⚡ De un vistazo — qué hace a esta app especial y única',
      c1_title: '🤖 Detección Automática 440 / 432 Hz',
      c1_desc: 'Analiza en silencio y en profundidad varios puntos desde el inicio de cada pista y bloquea el ajuste con precisión.',
      c2_title: '💎 Ruta de Hardware Pura (Directo 1:1)',
      c2_desc: 'Sin coloración innecesaria: las grabaciones ya afinadas en 432 Hz pasan 1 a 1 sin alteración.',
      c3_title: '🎚️ Ecualizador de 5 Bandas y Volumen Fino',
      c3_desc: 'Ajusta el tono sutilmente con 6 perfiles o deslizadores — o apágalo para la ruta de hardware más pura.',
      c4_title: '🔒 100% Sin Conexión, Privado y Sin Anuncios',
      c4_desc: 'Sin cuentas, sin rastreo, sin publicidad. Tu música nunca sale de tu propio dispositivo.',

      cta_open_app: '▶ Abrir e Instalar App 432 Hz (v10)',
      cta_read_guide: '📖 Guía completa, imagen de ejemplo e info sobre dongle DAC',
      cta_downloads: '⬇️ Ver los 4 formatos de descarga',

      teaser_title: '✨ Destacado: Por qué el audio digital común suele sonar «frío y sin vida»',
      teaser_desc:
        'Muchos músicos y oyentes sensibles notan que el sonido digital cotidiano resulta áspero, plano o agotador. Consulta nuestra guía completa con una clara imagen de ejemplo y explicación sobre si necesitas o no un dongle DAC.',
      teaser_btn: 'Ver guía + imagen de ejemplo →',

      dl_heading: '⬇️ Elige tu formato preferido (4 opciones)',
      dl_sub: 'Todas las versiones están actualizadas a v10.3: análisis silencioso antes de empezar, 5 pistas de prueba integradas, listas guardadas, EQ de 5 bandas y 5 idiomas.',

      card1_tag: 'Recomendado • Android e iPhone',
      card1_title: '1. Instalar directamente como App (Web-App)',
      card1_desc: 'La forma más sencilla y segura en Android e iPhone. Con un toque se añade a tu pantalla de inicio y funciona 100% sin conexión.',
      card1_li1: 'Android (Firefox / Chrome): toca ⋮ → Instalar aplicación',
      card1_li2: 'iPhone / iPad (Safari): toca Compartir → Añadir a pantalla de inicio',
      card1_li3: 'Siempre la última v10.3 con 5 pistas de prueba, listas guardadas y 5 idiomas',
      card1_btn: '🚀 Abrir e Instalar App (v10.3)',

      card2_tag: 'Universal • Cualquier Dispositivo',
      card2_title: '2. Archivo Único Sin Conexión (.html)',
      card2_desc: 'El reproductor v10.3 completo más la guía integrada en un solo archivo ligero (~153 KB).',
      card2_li1: 'Funciona en cualquier navegador en Android, iPhone, Windows, Mac y Linux',
      card2_li2: '100% independiente — sin internet ni instalación',
      card2_li3: 'Incluye 5 pistas de prueba, listas guardadas, EQ de 5 bandas y 5 idiomas',
      card2_btn: '⬇️ Descargar 432Hz_Smart_DAC_v10_Offline.html',

      card3_tag: 'Ordenador • Windows, Mac y Linux',
      card3_title: '3. Paquetes para Ordenador (.zip)',
      card3_desc: 'Paquetes v10.3 listos para portátil o escritorio — paquete Windows/Mac o Edición Escritorio Linux Mint (listas .m3u8 + DAC sistema).',
      card3_li1: 'Windows / Mac: descomprimir y hacer doble clic (con 5 pistas de prueba y listas)',
      card3_li2: 'Linux Mint / Ubuntu: app escritorio v10.3 (MP3/FLAC/WAV 1.0x 432 Hz + .m3u8) + DAC PipeWire',
      card3_btn_win: '💻 Paquete Windows y Mac (.zip)',
      card3_btn_lin: '🐧 Paquete PC Linux (.zip)',

      card4_tag: 'Extra Android • App y YouTube',
      card4_title: '4. App Android (.apk) y Script YouTube para Firefox',
      card4_desc: 'En Android puedes instalar la última v10.3 al instante con la Opción 1 (app a pantalla completa, 100% sin conexión y sin avisos).',
      card4_li1: 'Sin advertencias de seguridad mediante la Opción 1 (v10.3)',
      card4_li2: 'Extra: script 432 Hz para YouTube en Firefox Android (Violentmonkey)',
      card4_btn_app: '📱 Instalar directamente en Android (Opción 1)',
      card4_btn_yt: '📺 Script YouTube 432 Hz (.user.js)',

      bf_title: '🌐 Diferencias entre navegadores y mejora continua',
      bf_intro: 'Como cada navegador y dispositivo procesa el audio de forma ligeramente distinta, puede haber pequeñas diferencias en la reproducción:',
      bf_li1: '<strong>Firefox, Chrome, Edge y Brave (PC y Android):</strong> soporte completo para la app, las 5 pistas de prueba integradas, el ecualizador de 5 bandas y la reproducción WAV 432 Hz fluida a 1.0x.',
      bf_li2: '<strong>Safari (iPhone, iPad y Mac):</strong> en iPhone y iPad el volumen siempre se regula con los botones físicos laterales del dispositivo.',
      bf_li3: '<strong>Dispositivos antiguos u otros navegadores:</strong> ¿notas alguna diferencia en tu navegador o equipo?',
      bf_invite: '🤝 <strong>¡Ayúdanos a mejorar la app también para tu navegador!</strong> Deja un comentario abajo (indicando tu dispositivo y navegador) y con mucho gusto lo revisaré junto a mi asistente de IA para mejorarlo para ti.',
      cmt_title: '💬 Comentarios, preguntas y sugerencias',
      cmt_desc: 'Comparte abajo tus impresiones de escucha, preguntas o sugerencias en tu propio idioma — cada mensaje nos ayuda a mejorar la app para tu dispositivo y navegador.',

      footer_text: '432 Hz Smart DAC v10 • Libre, 100% sin conexión y sin anuncios ni rastreo.',
      footer_collab: '✨ Creado con esmero en colaboración con <strong>Antigravity AI</strong>, conectado con otras aplicaciones inteligentes de IA — desarrollado juntos para devolver calidez, pureza y vida a la música digital.',

      guide_badge: '📖 Fundamentos, Imagen de Ejemplo y Dongle DAC',
      guide_title: 'Todo sobre el 432 Hz Smart DAC (v10)',
      guide_lead: '¿Por qué la música a veces se siente cálida y viva — y otras veces dura o agotadora? Aquí explicamos cada aspecto con una imagen comparativa clara.',

      hl_badge: '✨ Punto Clave • Destacado',
      hl_title: 'Por qué el audio digital estándar suele sonar «frío y sin sentimiento»',
      hl_intro: 'Músicos, terapeutas de sonido y oyentes atentos notan enseguida la diferencia entre un instrumento vivo y una reproducción digital corriente. Observa la comparación visual:',
      visual_alt: 'Comparación visual entre audio digital recortado y sonido 432 Hz cálido y fluido',
      legend_cold: '<strong>🔴 Arriba — Audio digital estándar:</strong> escalones bruscos, picos recortados contra el techo (clipping) y armónicos perdidos generan dureza y fatiga.',
      legend_warm: '<strong>🟢 Abajo — Sonido puro 432 Hz Smart DAC:</strong> ondas orgánicas fluidas con armónicos intactos y margen libre bajo el techo.',
      hl_p1_title: '1. Armónicos recortados (MP3 y streaming)',
      hl_p1_desc: 'Para reducir el tamaño, el MP3 y el streaming eliminan los armónicos más sutiles y la reverberación natural.',
      hl_p2_title: '2. Dinámica aplastada y recorte digital (clipping)',
      hl_p2_desc: 'Muchas grabaciones modernas se masterizan tan fuerte que las crestas se cortan en 0 dBFS, creando chasquidos que fatigan el oído.',
      hl_p3_title: '3. Mezcladores de software bruscos y remuestreo',
      hl_p3_desc: 'Los sistemas y navegadores pasan el audio por múltiples etapas de baja precisión que apagan la calidez natural.',
      hl_p4_title: '4. La norma 440 Hz más tensa frente a la calma de 432 Hz',
      hl_p4_desc: 'La afinación A4 = 440 Hz es ligeramente más alta (31,77 cents) que A4 = 432 Hz, percibido como más cálido y orgánico.',

      sec1_title: '🎵 1. Cómo funciona 440 Hz ↔ 432 Hz — y por qué 432 Hz siempre queda 1:1',
      sec1_p1: 'La música en 440 Hz se ajusta con la proporción exacta 432 / 440 (-31,77 cents), de forma fluida y orgánica.',
      sec1_p2: 'Las grabaciones que ya están en 432 Hz, cuencos, frecuencias solfeggio o voz hablada se mantienen 100% intactas (Directo 1:1).',

      sec2_title: '🛡️ 2. Por dentro de la v10 (análisis multipunto y protección Anti-Chasquidos)',
      sec2_li1: '<strong>Análisis silencioso más largo en varios puntos:</strong> v10 analiza una ventana más amplia desde el inicio en hasta 18 segmentos FFT de 16.384 puntos con votación por consenso, evitando errores en intros suaves.',
      sec2_li2: '<strong>Ruta de hardware directa con EQ apagado:</strong> Sin procesamiento innecesario en el teléfono.',
      sec2_li3: '<strong>Protección Anti-Chasquidos (-2,5 dB y limitador suave):</strong> Compensación exacta de las 5 bandas EQ y techo suave sobremuestreado 4×.',
      sec2_li4: '<strong>Generador de prueba 432 / 440 Hz integrado:</strong> Comprueba en vivo que 432 Hz sigue 1:1 y 440 Hz baja a 432 Hz.',

      dac_title: '🔌 3. ¿Necesitas un dongle DAC externo?',
      dac_lead: '<strong>Respuesta corta: ¡No es obligatorio!</strong> El 432 Hz Smart DAC funciona al instante en cualquier móvil, tablet u ordenador — con altavoces, auriculares normales o Bluetooth.',
      dac_li1: '<strong>¿Cuándo merece la pena un dongle DAC USB-C?</strong> Muchos móviles nuevos ya no tienen conector de 3,5 mm. Un pequeño <strong>dongle DAC USB-C a 3,5 mm</strong> (desde ~10–35 €) permite usar auriculares con cable evitando la compresión Bluetooth.',
      dac_li2: '<strong>Para oídos exigentes y sonoterapia:</strong> Con archivos FLAC/WAV o cuencos tibetanos, un buen DAC USB externo (o un móvil con DAC Hi-Fi integrado) ofrece un fondo más silencioso y mayor calidez.',
      dac_li3: '<strong>En ordenador o portátil:</strong> La salida de auriculares integrada suele bastar; un DAC USB ayuda sobre todo si notas un leve siseo eléctrico con auriculares sensibles.',
      dac_analog_note: '✨ <strong>Digital frente a analógico puro:</strong> Aunque un DAC es en esencia un sustituto del sonido analógico puro, una reproducción limpia y cuidada resulta tan natural y fluida que incluso personas con un oído muy fino no notan la diferencia.',

      sec3_title: '🎧 4. Consejos prácticos para el sonido más cálido',
      sec3_li1: '<strong>Elige FLAC o WAV frente a MP3 muy comprimido:</strong> Conservan todos los armónicos naturales.',
      sec3_li2: '<strong>Usa auriculares con cable frente a Bluetooth si puedes:</strong> Bluetooth vuelve a comprimir el audio.',
      sec3_li3: '<strong>Cuidado con grabaciones ya saturadas de origen:</strong> Si el archivo original ya viene recortado, ningún reproductor puede borrarlo del todo, pero v10 garantiza no añadir distorsión extra.',
      sec3_li4: '<strong>Usa el EQ de 5 bandas con suavidad:</strong> Pequeños ajustes suenan más naturales; apaga el EQ para la pureza 1:1.',

      sec4_title: '🔒 5. Libertad total y privacidad',
      sec4_p1: '432 Hz Smart DAC v10 funciona 100% en tu propio dispositivo — sin cuentas, anuncios ni rastreadores, incluso en modo avión.',

      guide_cta_app: '▶ Abrir la App 432 Hz Smart DAC (v10)',
      guide_cta_home: '← Volver a Inicio y Descargas'
    }
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.includes(qLang)) {
        try { localStorage.setItem(STORAGE_KEY, qLang); } catch (e) {}
        return qLang;
      }
    } catch (e) {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (e) {}
    const nav = (navigator.language || 'en').toLowerCase().slice(0, 2);
    return SUPPORTED.includes(nav) ? nav : 'en';
  }

  let currentLang = detectInitialLang();

  function updateTranslateLink() {
    const webBtn = document.getElementById('globalTranslateWebBtn');
    const localNote = document.getElementById('globalTranslateLocalNote');
    if (!webBtn) return;
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    const isLocalHost = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
    if (isHttp && !isLocalHost) {
      webBtn.href = 'https://translate.google.com/translate?sl=auto&tl=auto&u=' + encodeURIComponent(window.location.href);
      webBtn.style.display = 'inline-flex';
      if (localNote) localNote.style.display = 'none';
    } else {
      webBtn.style.display = 'none';
      if (localNote) localNote.style.display = 'block';
    }
  }

  let giscusMounted = false;

  function syncGiscusLanguage(lang) {
    const slot = document.getElementById('giscus-comments-slot');
    if (!slot) return;
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    if (!isHttp) {
      if (!giscusMounted) {
        giscusMounted = true;
        slot.innerHTML =
          '<div style="padding:12px 14px;border-radius:10px;background:rgba(15,23,42,0.75);border:1px dashed #334155;color:#94a3b8;font-size:0.86rem;">' +
          '💬 Het live Giscus-reactieveld (<strong>Healthy-Hz-and-Vibes/432hz-smart-dac</strong>) wordt automatisch geladen zodra de pagina online staat op GitHub Pages of Netlify.' +
          '</div>';
      }
      return;
    }

    if (!giscusMounted) {
      giscusMounted = true;
      const script = document.createElement('script');
      script.src = 'https://giscus.app/client.js';
      script.setAttribute('data-repo', 'Healthy-Hz-and-Vibes/432hz-smart-dac');
      script.setAttribute('data-repo-id', 'R_kgDOWDaxsw');
      script.setAttribute('data-category', 'General');
      script.setAttribute('data-category-id', 'DIC_kwDOWDaxs84DMcAt');
      script.setAttribute('data-mapping', 'specific');
      script.setAttribute('data-term', '432hz-smart-dac-reacties');
      script.setAttribute('data-strict', '0');
      script.setAttribute('data-reactions-enabled', '1');
      script.setAttribute('data-emit-metadata', '0');
      script.setAttribute('data-input-position', 'bottom');
      script.setAttribute('data-theme', 'dark');
      script.setAttribute('data-lang', lang || 'en');
      script.setAttribute('crossorigin', 'anonymous');
      script.async = true;
      slot.innerHTML = '';
      slot.appendChild(script);
      return;
    }

    const iframe = slot.querySelector('iframe.giscus-frame');
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage(
          { giscus: { setConfig: { lang: lang || 'en' } } },
          'https://giscus.app'
        );
      } catch (e) {}
    }
  }

  function applyLanguage(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;

    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    const titleKey = document.body.getAttribute('data-title-key');
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const k = el.getAttribute('data-i18n-alt');
      if (dict[k] !== undefined) el.setAttribute('alt', dict[k]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    updateTranslateLink();
    syncGiscusLanguage(lang);
  }

  window.setSiteLanguage = applyLanguage;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
    });
    const trBtn = document.getElementById('translateToggleBtn');
    const trPop = document.getElementById('translatePopover');
    if (trBtn && trPop) {
      trBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        trPop.classList.toggle('open');
      });
      document.addEventListener('click', (e) => {
        if (!trPop.contains(e.target) && e.target !== trBtn) {
          trPop.classList.remove('open');
        }
      });
    }
    applyLanguage(currentLang);
  });
})();
