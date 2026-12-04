# Arvutitark.ee testprojekt (Cypress)

5 otsast lõpuni (E2E) testi veebipoele https://arvutitark.ee.

## Käivitamine

Vaja on Node.js-i.

```bash
npm install
npm run cy:open      # visuaalne Test Runner (soovitatav demoks)
npm test             # kõik testid käsurealt
npm run test:chrome  # Chrome'is
```

## Testid

| Fail | Mida kontrollib | Cypressi võimalus |
|---|---|---|
| 01-avaleht | pealkiri, otsingukast, kategooriad | assertion'id, `beforeEach`, fixture |
| 02-otsing | otsing, URL ja tulemused | kasutaja tegevused (`type`), URL-i kontroll |
| 03-ostukorv | toote lisamine ostukorvi | `cy.intercept` + `cy.wait`, aliased, dünaamilised andmed |
| 04-vorgu-mock | "tulemusi pole" teade | serveri vastuse muutmine (stub) |
| 05-mobiil | mobiilivaate menüü | `cy.viewport`, `cy.screenshot` |

Lisaks: omad käsud `cy.visitShop()` ja `.hydrated()`, automaatne ootamine, korduskatsed (`retries`),
video ja ekraanipildid (kaustad `cypress/videos`, `cypress/screenshots`).

## Demoks

Käivita `npm run cy:open`, vali **E2E Testing**, brauser ja testifail.
Vasakul käskude nimekirjas saab hiirega liikudes vaadata lehe seisu igal sammul (time travel).

## Tähelepanu

- Testid käivad **päris poe** vastu. Kui leht muutub, võivad valijad vajada uuendamist.
- Ostukorvi test loob serveris päris ostukorvi, kuid **tellimust ega makset ei tehta**.
  Ära käivita teste tihti ega korduvalt tsüklis.
- Analüütika, reklaam ja vestlusaken on testide ajal blokeeritud (`blockHosts`).
