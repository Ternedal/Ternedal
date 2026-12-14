# Ternedals projektside

Åbn `dist/index.html` i en browser. Siden kræver hverken installation, byggetrin eller GitHub-token. Alternativt kan den køres med `python -m http.server 8000 --directory dist --bind 127.0.0.1`.

## Kataloget

- Vedligehold de offentlige projektbeskrivelser i `dist/projects.js`. De tre første projekter vises på forsiden. Søgning og filtre omfatter hele kataloget.
- Brug projektets nøjagtige GitHub-navn i `repo`. Kontrollér, at projektet er offentligt og egnet til omtale.
- `group` bestemmer filteret. Genbrug en eksisterende værdi for at samle beslægtede projekter.
- `cover` vælger en WebP-fil i `dist/assets/` uden filendelsen. Uden den bruges den geometriske tegning fra `art`.
- `site` er et valgfrit link til projektets egen hjemmeside. Undlad private projekter, endpoints og nøgler.

## Eksempler og grafik

Eksemplerne i `dist/demos.js` og visionen i `dist/site.js` bruger `repo` som nøgle. Ved omdøbning eller fjernelse af et projekt skal du også tjekke disse referencer. Direkte links bruger `#demo/Kaliv`, `#demo/SkyPlayer-Engine` og `#demo/VoiceRig`. Eksemplerne er selvstændige illustrationer. De kontakter ingen produkttjenester.

- Kaliv viser fiktive noter med faste spørgsmål og svar.
- SkyPlayer Engine viser en tegnet scene i to projektioner.
- VoiceRig afspiller en syntetisk vokal med Web Audio efter et klik. Eksemplet optager ingen lyd.

Landskabet i visionsafsnittet tegnes lokalt af `dist/landscape.js`. Forsidemotivet og projektbillederne er AI-genererede illustrationer. Skrifttypen Manrope er pakket lokalt som WOFF med et begrænset tegnsæt. Se `dist/assets/Manrope-OFL.txt` for licensen.

## Før en eventuel udgivelse

1. Kontrollér kataloget på mobil og desktop. Kombinér et filter med en søgning, og nulstil en tom resultatliste.
2. Åbn et projekt med tastaturet. Kontrollér links og luk dialogen med Escape. Åbn en demo fra projektkortet, og genindlæs dens direkte link.
3. Afprøv visningsskift, billedvinkel og lyd. Kontrollér også de tre eksempler i visionen.
4. Gennemgå beskrivelserne mod projekternes egne sider. Kataloget henter ikke automatisk ændringer fra GitHub.

Kun indholdet af `dist/` skal serveres. Der er intet udgivelsesworkflow i dette udkast.
