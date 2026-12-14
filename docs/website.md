# Ternedals projektside

Åbn `dist/index.html` i en browser. Siden kræver hverken installation, byggetrin eller GitHub-token. Alternativt kan den køres med `python -m http.server 8000 --directory dist --bind 127.0.0.1`.

## Kataloget

- Vedligehold de offentlige projektbeskrivelser i `dist/projects.js`. De tre første projekter vises på forsiden. Søgning og filtre omfatter hele kataloget.
- Brug projektets nøjagtige GitHub-navn i `repo`. Kontrollér, at projektet er offentligt og egnet til omtale.
- `group` bestemmer filteret. Genbrug en eksisterende værdi for at samle beslægtede projekter.
- `cover` vælger en WebP-fil i `dist/assets/` uden filendelsen. Hvert projekt har sit eget billede på 1024 × 512 pixels. Hold hovedmotivet tæt på midten og over teksten, så det også er synligt på smalle kort. Projektvinduet viser hele billedet. Hvis billedet ikke kan hentes, vises den geometriske tegning fra `art`.
- `site` er et valgfrit link til projektets egen hjemmeside. Undlad private projekter, endpoints og nøgler.

## Projektkort

`dist/kort.html#ModelRig` åbner kortet med ModelRig i centrum. Uden projektnavn vises Kaliv. Hvert valg får en adresse, så browserens tilbageknap følger den vej, man har taget gennem kortet. Vælg et projekt via listen, en planet eller teksten under Forbindelser.

Vedligehold hvert par én gang i `dist/relations.js`. Brug to `repo`-navne, forbindelsestypen og en sætning, som giver mening fra begge sider. Brug kun `bruger` (fuld streg) ved dokumenteret brug af den anden parts teknologi. Brug `tema` (stiplet streg) ved fagligt slægtskab, oprindelse og fremtidsidéer. Kortet viser et redaktionelt udvalg af forbindelser. Farve og størrelse angiver ingen modenhed eller prioritet.

Koden i `dist/himmel.js` tegner grafikken i browseren. Tekstlisten og projektvælgeren fungerer også uden Canvas. Kontrollér navne og linjer på en smal skærm, når du tilføjer forbindelser.

## Produktsider

Kaliv, VoiceRig og SkyPlayer Engine har hver sin HTML-fil i `dist/`. Redigér tekst, dato og kildelinks direkte i filen. Hold versionsoplysninger og status adskilt fra visionen. Brug en konkret kilde ved opdatering af status.

Når et projekt får en produktside, skal `page` i kataloget pege på filen, og sidens `data-product` skal svare til `repo`. Tilføj demoen med samme nøgle i `demos.js`. Forbind siden med rundvisningen via »Næste projekt«. Siderne deler `product.css`, `site.css` og menukoden i `common.js`. Linket `index.html#katalog` åbner hele kataloget. Projekter uden `page` vises i dialogvinduer.

## Eksempler og grafik

Eksemplerne i `dist/demos.js` og visionen i `dist/site.js` bruger `repo` som nøgle. Ved omdøbning eller fjernelse af et projekt skal du også tjekke disse referencer. Direkte links bruger `#demo/Kaliv`, `#demo/SkyPlayer-Engine` og `#demo/VoiceRig`. Eksemplerne er selvstændige illustrationer. De kontakter ingen produkttjenester.

- Kaliv viser fiktive noter med faste spørgsmål og svar.
- SkyPlayer Engine viser en tegnet scene i to projektioner.
- VoiceRig afspiller en syntetisk vokal med Web Audio efter et klik. Eksemplet optager ingen lyd.

Landskabet i visionsafsnittet tegnes lokalt af `dist/landscape.js`. Forsidemotivet og projektbillederne er AI-genererede illustrationer. Skrifttypen Manrope er pakket lokalt som WOFF med et begrænset tegnsæt. Se `dist/assets/Manrope-OFL.txt` for licensen.

## Før en eventuel udgivelse

Kør eventuelt `node tests/site.mjs` fra roden med Node.js 22 eller nyere. Testen kontrollerer lokale HTML-links, billedfiler, scripts, demoernes tilknytning, projektkortets forbindelser og rundvisningen. Eksterne kilder skal tjekkes særskilt.

1. Kontrollér kataloget på mobil og desktop. Kombinér et filter med en søgning, og nulstil en tom resultatliste.
2. Åbn en produktside med tastaturet, afprøv demoen, og gå tilbage til hele kataloget. Åbn et projekt uden produktside og luk dialogen med Escape. Genindlæs et direkte demolink.
3. Afprøv visningsskift, billedvinkel og lyd. Kontrollér også de tre eksempler i visionen.
4. Gennemgå beskrivelserne mod projekternes egne sider. Kataloget henter ikke automatisk ændringer fra GitHub.

Kun indholdet af `dist/` skal serveres. Der er intet udgivelsesworkflow i dette udkast.
