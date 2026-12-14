# Ternedals projektside

Åbn `dist/index.html` i en browser. Siden kræver hverken installation, byggetrin eller GitHub-token. Den kan også serveres lokalt med `python -m http.server 8000 --directory dist --bind 127.0.0.1`.

## Redigering

- Vedligehold de offentlige projektbeskrivelser i `dist/projects.js`. De tre første projekter vises på landskabet og i katalogets første visning. Søgning og filtre omfatter hele kataloget.
- Brug projektets nøjagtige GitHub-navn i `repo`. Tjek, at repoet er offentligt og egnet til omtale, inden du skriver en beskrivelse.
- `group` bestemmer filteret. Genbrug en eksisterende værdi for at samle beslægtede projekter.
- `art` vælger en tegning i `dist/site.js`. Landskabet tegnes separat af `dist/landscape.js`.
- Eksemplerne i afsnittet om visionen bruger `repo` som nøgle. Ved omdøbning eller fjernelse af et projekt skal du også tjekke `examples` i `dist/site.js`.
- `site` er et valgfrit link til projektets egen hjemmeside. Undlad private projekter, endpoints og nøgler.

## Før en eventuel udgivelse

1. Kontrollér kataloget på mobil og desktop. Prøv at kombinere et filter med en søgning og nulstille en tom resultatliste.
2. Test de tre genveje i landskabet samt eksemplerne for tale, dokumenter og VR. Åbn et projekt med tastaturet. Kontrollér linkene og luk med Escape.
3. Gennemgå beskrivelserne mod projekternes egne sider. Kataloget henter ikke automatisk ændringer fra GitHub.

Kun indholdet af `dist/` skal serveres. Der er intet udgivelsesworkflow i dette udkast.
