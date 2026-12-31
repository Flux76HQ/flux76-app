# flux76.app — Flux76 apps-promotiesite

Statische promotiesite voor de apps van [Flux76](https://flux76.com). De homepage geeft een
rustig overzicht van alle apps. Iedere app krijgt een eigen promotiepagina: **DiscVault** voor
iPhone en iPad, en **Colors of the Day** voor iPhone.

- **Techniek:** statische HTML met gedeelde CSS en JavaScript, zonder build-stap.
- **Talen:** dezelfde 20 locales als discvault.eu, met de bestaande DiscVault-vertalingen
  onder `assets/locales/` en de Colors of the Day-teksten onder
  `assets/locales/colors-of-the-day/`. De Colors of the Day-pagina heeft daarnaast de talen van
  de App Store-vermelding die de site nog niet had: `hr`, `pt-BR`, `ro`, `ru`, `sk` en `sl`
  (26 in totaal; `pt` is Europees-Portugees). Homepage en DiscVault houden hun 20.
- **Taal kiezen via de link:** `?lang=<code>` opent een pagina in die taal, bijvoorbeeld
  `https://flux76.app/colors-of-the-day/?lang=hr` als marketing-URL in de Kroatische
  App Store-vermelding. Zo'n link wordt niet onthouden; alleen een taal die de bezoeker zelf in
  het menu kiest wel, en een pagina zonder die taal overschrijft die keuze niet.
- **Weergave:** Light / Dark / System, lokaal onthouden in de browser.
- **Hosting:** GitHub Pages — zie [`DEPLOY.md`](DEPLOY.md).

## Lokaal bekijken
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structuur
```
index.html                      # rustig overzicht van alle apps
discvault/index.html            # DiscVault-promotiepagina
colors-of-the-day/index.html    # Colors of the Day-promotiepagina
pwas/index.html                 # overzicht van de zelf te hosten web-apps (PWA): MealieShopper, HitRadar, Doorbell Map, 3D Print Pricing
privacy/                        # privacy op de website zelf (Engels; nl/ is de Nederlandse versie), met Runlight
colors-of-the-day/privacy/      # privacybeleid (Engels; nl/ is de Nederlandse versie)
coreborn/index.html             # Coreborn-promotiepagina (Engels; nl/ is de Nederlandse versie)
coreborn/privacy/               # Coreborn-privacybeleid (Engels; nl/ is de Nederlandse versie)
flowercascade/                  # Flower Cascade: binnenkort-pagina en privacybeleid, elk in en, nl, de, fr, es, it (en in de hoofdmap, rest in submap)
assets/flowercascade.css        # Flower Cascade-vormgeving (altijd donker, systeemlettertypen)
assets/img/flowercascade/       # Flower Cascade-icoon (uit de app-repo, beta) en per taal (en, nl, de, fr, es, it) hero, mobile, campaign, daily, worlds (webp) en social.jpg (1200×630)
shoviqclassic/                  # Shoviq Classic: binnenkort- en hulppagina en privacybeleid (Engels; nl/ is de Nederlandse versie)
assets/shoviqclassic.css        # Shoviq Classic-vormgeving (altijd licht, systeemlettertypen)
assets/img/shoviqclassic/       # Shoviq Classic-icoon en spelbeeld (hero.jpg)
budgetvault/bank/               # terugkeer van de bank naar de app Budget Kluis (BudgetVault): vast adres, zonder Runlight
zeroalibi/                      # Zero Alibi: binnenkort-pagina en privacybeleid (privacy/) in en (hoofdmap), nl, de, fr
assets/zeroalibi.css, .js       # Zero Alibi-vormgeving (altijd donker), binnenkomende berichten en voicemailspeler
assets/img/zeroalibi/           # Zero Alibi-logo, icoon, zaakbeelden (webp) en per taal share-<taal>.jpg (deelafbeelding, 1200×630); mensen zijn AI-beelden
assets/media/zeroalibi/         # teaser (Nederlands) en voicemail uit de game
assets/fonts/caprasimo/         # Caprasimo (SIL OFL), zelf gehost voor Zero Alibi
assets/site.css                 # gedeelde responsieve vormgeving
assets/colors-of-the-day.css    # Colors of the Day-vormgeving (eigen designsysteem)
assets/coreborn.css             # Coreborn-vormgeving (altijd donker, systeemlettertypen)
assets/img/coreborn/            # Coreborn-appicoon, screenshots en deelafbeelding (og.jpg, 1200×630)
assets/site.js                  # taal- en weergavevoorkeuren
assets/locales/                 # gedeelde DiscVault-locales (20 talen)
assets/locales/colors-of-the-day/ # Colors of the Day-teksten (20 talen)
assets/locales/pwas/            # teksten van de web-appspagina (en, nl; andere talen vallen terug op en)
assets/img/pwas/                # app-iconen van de web-apps
assets/fonts/manrope/           # Manrope (SIL OFL), zelf gehost voor Colors of the Day
assets/img/colors-of-the-day/   # appicoon, merkteken (licht/donker) en social preview
favicon.svg, og-image.png       # merk-assets (uit flux76.com)
CNAME                           # flux76.app
assets/img/discvault-icon.png   # officieel DiscVault-appicoon
assets/img/discvault-library.png # aangeleverd transparant DiscVault-productbeeld
assets/img/flux76-lockup-*.svg  # officiële Flux76-lockups
assets/img/flux76-mark.svg      # compacte Flux76-markering voor mobiel
assets/img/app-store-badge-*.svg # officiële Apple-badges voor alle 20 talen
assets/img/discvault-og.png      # DiscVault social preview (1200×630)
assets/img/telefoon/web/        # geoptimaliseerde screenshots voor het web
.github/workflows/pages.yml     # auto-deploy naar GitHub Pages
llms.txt                        # compacte Engelse productfeiten voor AI-systemen
sitemap.xml                     # canonieke URLs met lastmod
```

## Screenshots
De DiscVault-pagina toont één aangeleverd transparant productbeeld:
`assets/img/discvault-library.png`.

**Een screenshot vervangen of toevoegen:**
- Lever een geoptimaliseerde PNG met transparante achtergrond aan.
- Pas de `<img class="product-screenshot">` in `discvault/index.html` aan.
- De afbeelding bevat al een iPhone-frame en alfakanaal; de gedeelde CSS behoudt
  de transparantie en voegt alleen een alpha-aware slagschaduw toe.

De App Store-link gebruikt de live DiscVault-listing met ID `6788772918`.

## Colors of the Day

De pagina `colors-of-the-day/` volgt het **Color of the Day-designsysteem** (werktitel van de
app), niet het Flux76-palet:

- **Neutraal kader.** Alle interface-elementen zijn grijs (`surface`, `surface-raised`, `ink`,
  `ink-muted`, `control`). Kleur verschijnt alleen als spelkleur (doel, keuze, gesplitste cirkel)
  en in het merkteken. `assets/colors-of-the-day.css` zet de gedeelde site-variabelen om naar
  deze tokens, zodat ook header en footer op deze pagina neutraal worden.
- **Licht en donker** volgen dezelfde keuze als de rest van de site; de deelkaart is altijd donker.
- **Lettertype:** Manrope, zelf gehost (geen verzoeken naar Google Fonts).
- **Beelden:** `icon.png` (512 px, uit `AppIcon-1024.png`), `mark-light.webp` / `mark-dark.webp`
  (uit `Mark-light.png` / `Mark-dark.png`) en `og.png` (1200 × 630). Het merkteken wordt nooit
  nagetekend; de gesplitste cirkels, timerring en kleurkiezer op de pagina zijn HTML/CSS.

### Privacybeleid

Het privacybeleid staat op twee vaste adressen, zoals App Store Connect ze per taal vraagt:

| App Store Connect-taal | Privacy Policy URL |
|---|---|
| English (U.S.) | `https://flux76.app/colors-of-the-day/privacy` |
| Dutch | `https://flux76.app/colors-of-the-day/privacy/nl` |

GitHub Pages stuurt beide adressen zonder slash door naar de map met slash. De pagina's zijn
statisch en per taal geschreven (geen vertaling via JavaScript); `site.js` laat taal en
taalvoorkeur op deze pagina's met rust.

De tekst komt uit `docs/privacy-policy.md` op de `beta`-branch van
`Flux76HQ/ios_color-of-the-day` (Nederlands en Engels, laatst bijgewerkt 24 november 2026, voor
versie 1.2 met de wereldranglijsten en het verborgen Pro). De vier invulplekken zijn ingevuld:
publicatiedatum 24 november 2026, bedrijfsgegevens "Flux76, Nederland" (geen adres of
KvK-nummer), Supabase-regio Ierland, en `support@flux76.com` (het feedbackadres in de app).
De pagina's worden met een script uit dat bestand gemaakt; pas dus eerst `docs/privacy-policy.md`
in de app-repo aan en neem de tekst daarna letterlijk over.

Getoetst aan de code op `beta`: de app stuurt na een gespeelde dag alleen dagnummer, dagtotaal en
een willekeurige installatiecode (UUID in de Keychain, zodat een herinstallatie niet als nieuwe
speler telt) naar de Supabase-functie `submit_score`; die slaat geen IP-adres op. Voor de
wereldranglijsten stuurt de app dagnummer, dagscore, weekpunten, beste reeks en beste dag zonder
code; voor de verdeling van de dag alleen een reeks dagnummers. Rijen met de code worden na
400 dagen verwijderd. Met
iCloud-synchronisatie aan (standaard, uit te zetten op het infoscherm) staat de speelgeschiedenis
ook in de eigen iCloud van de speler; Flux76 kan daar niet bij. Game Center krijgt dagtotaal en
beste reeks. Uitdaging-links staan in de app nog uit (`challengeLinkBase = nil`).

**Verandert de app hierin (andere gegevens, een andere server of regio, accounts, Pro-aankoop),
werk dan eerst dit beleid bij**, in beide talen, met een nieuwe datum, en pas het App
Privacy-label in App Store Connect aan.

### App Store

Colors of the Day staat sinds 22 november 2026 gratis in de App Store: <https://apps.apple.com/app/colors-of-the-day/id6832338459>
(Apple ID `6832338459`, versie 1.0, iOS 17 of nieuwer, alleen iPhone, Engels en Nederlands).

- De pagina toont de officiële App Store-badge in de taal van de bezoeker, net als DiscVault
  (`.store-link`/`.store-badge`; `site.js` wisselt de badge per taal). Het label voor
  schermlezers is `store_aria`, vertaald in de 20 talen.
- `<meta name="apple-itunes-app">` toont in Safari op iPhone de Smart App Banner.
- Het feitenblok (`facts_text`) zegt "gratis in de App Store, voor iPhone met iOS 17 of nieuwer";
  de homepagekaart toont "iPhone · Gratis" (`home_platform`).
- De structured data (`MobileApplication`) heeft versie, minimale iOS-versie, prijs en de
  App Store-link. Werk `softwareVersion`, `dateModified` en `llms.txt` bij bij een nieuwe versie.

### Uitdaging-links (`/colors-of-the-day/c/`)

Een gedeelde score uit de app linkt naar `https://flux76.app/colors-of-the-day/c/?d=<dag>&s=<a>-<b>-<c>-<d>-<e>`.

- De pagina (`colors-of-the-day/c/index.html` met `assets/challenge.js`) leest alleen de link: het dagnummer
  (dag 0 is 30 november 2026, puzzelnummer = dag + 20) en de vijf rondescores. Ze toont de score, de App Store-knop,
  en voor de dag van vandaag een knop die de app opent (`colorday://`). Er wordt niets verstuurd of bewaard.
  De regels voor een geldige link zijn die van de app (`Challenge.swift`).
- `.well-known/apple-app-site-association` zorgt dat iOS zulke links direct in de app opent. Let op:
  `actions/upload-pages-artifact@v3` neemt deze map mee; **v4 laat mappen met een punt weg**. Zet bij een upgrade
  naar v5 `include-hidden-files: true`, anders verdwijnt het bestand zonder foutmelding.
- Controle na het live zetten: `https://flux76.app/.well-known/apple-app-site-association` geeft het bestand, en
  `https://app-site-association.cdn-apple.com/a/v1/flux76.app` (Apple's cache, kan even duren) ook.
- De app moet daarna nog worden ingesteld (`AppInfo.challengeLinkBase` en de capability *Associated Domains*),
  zie de README van `ios_color-of-the-day`. Zet dat pas live nadat deze pagina live is.

## Budget Kluis (BudgetVault)

### Terugkeer van de bank (`/budgetvault/bank/`)

Wie in de app een bank koppelt via Enable Banking, komt na de bank terug op
`https://flux76.app/budgetvault/bank/`. Enable Banking stuurt alleen naar een https-adres, dus deze pagina
geeft het antwoord door aan de app.

**Dit adres mag nooit veranderen**, ook de laatste schuine streep niet. Iedereen die een bank koppelt, vult het
letterlijk in bij de eigen toepassing van Enable Banking. Verplaats of hernoem de map dus niet.

| Binnen | Naar de app |
|---|---|
| `?state=…&code=…` | `budgetvault://bank?state=…&code=…` |
| `?state=…&error=…` (elke fout) | `budgetvault://bank?state=…&error=refused` |
| iets anders | niets; de pagina zegt dat je in de app opnieuw moet beginnen |

- `state` is hooguit 256 tekens en `code` hooguit 2048. Een lege, dubbele of te lange waarde telt niet mee.
- De app controleert `state` zelf (`bankReturn` in `core/bank.js` van `Flux76HQ/BudgetVault`).
- De pagina haalt de gegevens meteen uit de adresbalk en de geschiedenis, en bewaart of verstuurt niets.
- **Hier staat bewust geen Runlight.** Neem ook geen andere bestanden op, van onszelf of van een ander: alles staat
  in het ene HTML-bestand. De pagina staat ook niet in `sitemap.xml`.
- Een Content-Security-Policy laat alleen het script en de stijl in dit bestand toe. Die worden herkend aan een hash.
  Vernieuw na elke wijziging beide hashes, anders toont de pagina alleen de tekst voor een kapotte link:

```bash
python3 - <<'EOF'
import base64, hashlib, re
path = "budgetvault/bank/index.html"
page = open(path, encoding="utf-8").read()
for tag in ("script", "style"):
    text = re.search(rf"<{tag}[^>]*>(.*?)</{tag}>", page, re.S)[1]
    digest = base64.b64encode(hashlib.sha256(text.encode()).digest()).decode()
    page = re.sub(rf"({tag}-src 'sha256-)[^']*", lambda m: m[1] + digest, page)
open(path, "w", encoding="utf-8").write(page)
EOF
```

GitHub Pages en Cloudflare zien het volledige adres van elk bezoek, dus ook de code. Of ze die bewaren, is vanuit deze
repository niet uit te sluiten. Zonder de privésleutel, die op de telefoon blijft, heeft een ander niets aan de code.
