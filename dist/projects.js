// The order here is also the default order in the catalogue.
const projects = [
  {
    name: 'Kaliv', repo: 'Kaliv', cover: 'focus-0', page: 'kaliv.html', site: 'https://kaliv.dk/', group: 'Lokal AI', art: 'orbit',
    summary: 'En personlig AI, du kan tale med på dansk fra din computer, telefon eller i VR.',
    detail: 'Kaliv bruger ModelRig på din egen computer. Du kan stille spørgsmål til dine dokumenter og skifte mellem Windows, Android og Quest. På projektsiden kan du se, hvilke funktioner der er afprøvet på de enkelte enheder.'
  },
  {
    name: 'SkyPlayer Engine', repo: 'SkyPlayer-Engine', cover: 'focus-1', page: 'skyplayer.html', group: 'Medier og VR', art: 'frames',
    summary: 'En videoafspiller til VR, der kan vise både flad og sfærisk video.',
    detail: 'Motoren er en Unity-pakke til Android og Quest. Den håndterer afspilning og projektion med OpenXR, mens den enkelte app bestemmer, hvordan du vælger video og styrer afspilleren. Kaliv VR bruger pakken.'
  },
  {
    name: 'VoiceRig', repo: 'VoiceRig', cover: 'focus-2', page: 'voicerig.html', group: 'Lokal AI', art: 'sound',
    summary: 'Lav en lokal stemmeprofil til Kaliv ud fra korte lyd- eller videoklip.',
    detail: 'VoiceRig finder den relevante taler i klippene og bygger en profil på Windows. ModelRig kan derefter bruge profilen til at læse svar højt. Talegenkendelsen ligger i ModelRig.'
  },
  {
    name: 'ModelRig', repo: 'ModelRig', cover: 'modelrig', group: 'Lokal AI', art: 'stack',
    summary: 'Det lokale system bag Kalivs modeller, hukommelse og værktøjer.',
    detail: 'ModelRig forbinder Kalivs klienter med sprogmodeller via Ollama. Det håndterer også søgning i dokumenter, talegenkendelse og brugerens godkendelse af handlinger. Der findes en valgfri skyfunktion.'
  },
  {
    name: 'KalivHub Receiver', repo: 'KalivHub-Receiver', cover: 'receiver', group: 'Hjemmet', art: 'rings',
    summary: 'Vis udvalgte oplysninger fra Home Assistant på en skærm med Google Cast.',
    detail: 'Modtageren viser den tilstand, som KalivHub sender til skærmen. Den kontakter ikke selv Home Assistant. Som udgangspunkt kan du kun se oplysningerne. Afsenderen kan aktivere betjening.'
  },
  {
    name: 'VisionRig', repo: 'VisionRig', cover: 'visionrig', group: 'Lokal AI', art: 'iris',
    summary: 'Omsæt billeder fra kameraer og sensorer til observationer, Kaliv kan arbejde med.',
    detail: 'VisionRig beskriver blandt andet objekter, positioner og indbyrdes afstande. ModelRig modtager strukturerede observationer i stedet for den rå billedstrøm og fortolker, hvad de betyder.'
  },
  {
    name: 'BodyRig', repo: 'BodyRig', cover: 'bodyrig', group: 'Medier og VR', art: 'shape',
    summary: 'Giv Kalivs digitale figur en kropsprofil og et genkendeligt bevægelsesmønster.',
    detail: 'BodyRig samler oplysninger om udseende og bevægelse i en profil og beregner figurens bevægelser. Klienten i eksempelvis VR tegner derefter figuren ud fra de beregninger.'
  },
  {
    name: 'LanguageRig', repo: 'LanguageRig', cover: 'languagerig', group: 'Lokal AI', art: 'pages',
    summary: 'Træn en dansk sprogmodel videre på bøger i EPUB- og PDF-format.',
    detail: 'Med dette kommandolinjeværktøj kan du udvælge materiale, opdele datasæt efter værk og sammenligne modeller før og efter træning. Modulet installeres separat fra ModelRig.'
  },
  {
    name: 'KalivNexus', repo: 'KalivNexus', cover: 'nexus', group: 'Lokal AI', art: 'nodes',
    summary: 'En prototype til at finde og gennemgå API’er og værktøjer lokalt.',
    detail: 'KalivNexus samler beskrivelser af API’er og MCP-værktøjer i et søgbart katalog. Man kan gennemgå og godkende dem manuelt. Prototypen er endnu ikke integreret i ModelRig.'
  }
];
