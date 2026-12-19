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
