// Archivio di Furiosa: registro delle novità e impostazioni.
// Per ogni aggiornamento aggiungi una voce IN CIMA all'elenco NOVITA.
// «k» collega la riga a una scheda (es. 'png:lila', 'luogo:larasha', 'mondo:sei-madri', 'ogg:pendente', 'pg:rei', 'otto')
// oppure a una pagina (es. '#cronaca-15', '#zaino', '#mondo'). Le voci collegate a una scheda ricevono il segno «Nuovo».

var CONFIG = {
  // Statistiche anonime: crea un account gratuito su goatcounter.com e scrivi qui il tuo indirizzo,
  // per esempio 'https://furiosa.goatcounter.com'. Vuoto = nessuna statistica.
  goatcounter: ''
};

var NOVITA = [
  {
    data: '2026-12-20',
    titolo: 'Nuovi ritratti e nuove vedute',
    testo: "Gli Otto Raggi di Kesper hanno finalmente un volto ciascuno, e Tresil si mostra in due vedute nuove: dal mare e dalle scale della Città Vecchia.",
    voci: [
      { testo: 'Il cammino: il viaggio giorno per giorno, da Tresil al tempio', k: '#cammino' },
      { testo: 'Le immagini si ingrandiscono: basta toccare la foto di una scheda, o «Guarda l\'immagine» nelle sessioni e nelle pagine dei personaggi', k: '#cronaca-15' },
      { testo: 'Sfondi più luminosi: ogni immagine si vede meglio dietro le pagine', k: '#cronaca-3' },
      { testo: 'Fonte Verde, la notte della processione', k: 'luogo:fonte-verde' },
      { testo: 'L\'albero nero, nuovo fra i luoghi', k: 'luogo:albero-nero' },
      { testo: 'Il villaggio dei villici, all\'alba', k: 'luogo:villaggio' },
      { testo: 'Nello Zaino: i guanti di Berta, la catena di Rei, l\'inchiostro dello specchietto', k: 'ogg:guanti-di-berta' },
      { testo: 'Gli Otto Raggi, uno per uno: Ados, Kaf, Refistas, Berer, Elia e Theris', k: 'otto:ados' },
      { testo: 'Wvrewvrol, gran cavaliere della verità raggiante', k: 'png:wvrewvrol' },
      { testo: 'La Rosa Storta', k: 'luogo:rosa-storta' },
      { testo: 'Tresil, dal mare', k: 'luogo:tresil' },
      { testo: 'Il frammento di Refistas', k: 'ogg:frammento-refistas' },
      { testo: 'Il colosso dei pozzi', k: 'png:il-colosso-dei-pozzi-il-lortone' },
      { testo: 'L\'Ostrica Bianca, vista dal porto', k: 'luogo:ostrica-bianca' },
      { testo: 'Pozdefer e le sue terme', k: 'luogo:pozdefer' },
      { testo: 'Le Sei Madri e Kaelvaran', k: 'mondo:sei-madri' },
      { testo: 'Una scena nuova per la notte del Lortone', k: '#cronaca-6' },
      { testo: 'Whilliam, un ritratto nuovo', k: 'png:whilliam' },
      { testo: 'Il suonatore cieco, un ritratto nuovo', k: 'png:il-suonatore-cieco' },
      { testo: 'Furiosa', k: 'mondo:furiosa' },
      { testo: 'I frammenti', k: 'mondo:frammenti' },
      { testo: 'Luoghi nuovi: il Corvo Impiccato', k: 'luogo:corvo-impiccato' },
      { testo: 'Il campo dei lupi muti', k: 'luogo:campo-dei-lupi-muti' },
      { testo: 'Il tabernacolo e il ponte di legno', k: 'luogo:tabernacolo' },
      { testo: 'La sala del cristallo', k: 'luogo:sala-del-cristallo' },
      { testo: 'Ogni sessione della Cronaca ha ora la sua scena: dalla piazzetta della croce a Letizia che canta', k: '#cronaca-0' },
    ]
  },
  {
    data: '2026-12-19',
    titolo: 'Il nuovo archivio',
    testo: "L'archivio dei giocatori cambia veste: si consulta anche dal telefono, si mette a schermo intero e si può installare sulla schermata Home. Ogni sessione ha la sua scena, ogni persona e ogni luogo la sua scheda.",
    voci: [
      { testo: 'La Cronaca: le sedici sessioni una dopo l\'altra', k: '#cronaca-15' },
      { testo: 'Nuove illustrazioni dei luoghi, da Larasha alla casa nel meleto', k: 'luogo:larasha' },
      { testo: 'I ritratti delle persone incontrate, da Raffa a Maeve', k: 'png:raffa' },
      { testo: 'Gli Otto Raggi di Kesper', k: 'otto' },
      { testo: 'Lila', k: 'png:lila' },
      { testo: 'Il mondo: le Sei Madri e i quattro popoli', k: 'mondo:sei-madri' },
      { testo: 'Lo Zaino, con gli oggetti speciali', k: '#zaino' }
    ]
  }
];
