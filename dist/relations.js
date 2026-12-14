// One entry per pair, read in both directions. Only implemented links are solid.
const relations = [
  ['Kaliv', 'ModelRig', 'bruger', 'ModelRig kører modellerne og finder dokumenter på den computer, Kaliv er forbundet til.'],
  ['Kaliv', 'VoiceRig', 'bruger', 'Kaliv kan læse svar højt med en stemmeprofil, du har lavet i VoiceRig.'],
  ['Kaliv', 'SkyPlayer-Engine', 'bruger', 'Kaliv VR bruger SkyPlayer Engine til at vise film på en virtuel skærm eller i 360°.'],
  ['Kaliv', 'BodyRig', 'tema', 'BodyRig beskriver en figurs udseende og bevægelser. Målet er, at Kaliv får en genkendelig figur i VR.'],
  ['Kaliv', 'VisionRig', 'tema', 'VisionRig beskriver, hvad et kamera ser. Det giver Kaliv mulighed for at arbejde med placering og afstand.'],
  ['ModelRig', 'VoiceRig', 'bruger', 'ModelRig kan bruge en profil fra VoiceRig, når det omsætter tekst til tale.'],
  ['ModelRig', 'VisionRig', 'bruger', 'ModelRig modtager observationer om objekter fra VisionRig. Selve billedstrømmen bliver hos VisionRig.'],
  ['ModelRig', 'LanguageRig', 'tema', 'LanguageRig træner og sammenligner sprogmodeller. ModelRig kører modeller i samtaler. Værktøjerne installeres hver for sig.'],
  ['ModelRig', 'KalivNexus', 'tema', 'KalivNexus undersøger, hvordan man kan gennemgå værktøjer, før de tages i brug. Prototypen er endnu ikke koblet til ModelRig.'],
  ['LanguageRig', 'Kaliv', 'tema', 'I Kaliv kan du spørge til en bog. I LanguageRig kan tekster bruges til videre træning. Søgning og træning er to forskellige opgaver.'],
  ['KalivNexus', 'KalivHub-Receiver', 'tema', 'Begge handler om, hvem der må gøre hvad. KalivNexus lader dig gennemgå værktøjer. På skærmen bestemmer afsenderen, om du må betjene enheder.'],
  ['SkyPlayer-Engine', 'BodyRig', 'tema', 'To dele af en virtuel scene. SkyPlayer Engine viser videoen, mens BodyRig beregner, hvordan en figur bevæger sig.'],
  ['VisionRig', 'BodyRig', 'tema', 'VisionRig måler placeringer i den fysiske verden. BodyRig arbejder med bevægelse i en digital krop.']
];
