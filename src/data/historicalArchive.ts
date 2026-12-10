import type {
  GlossaryEntry,
  HistoricalIndicator,
  PrimarySource,
  QuizQuestion,
  ThematicAxis,
  ThematicDossier,
  TimelineEvent,
} from '../types/history';

export const AXIS_LABELS: Record<ThematicAxis, string> = {
  politica: 'Politica e Impero',
  economia: 'Economia e Industria',
  cultura: 'Cultura, Arte e Letteratura',
  societa: 'Movimenti e Vita Quotidiana',
};

export const HERO_PLATE = {
  src: '/src/assets/images/hero_victorian_madrid_diptych_1796913987921.jpg',
  alt: 'Dittico architettonico tra il Crystal Palace di Londra e i palazzi di Madrid e Barcellona nel secondo Ottocento',
  caption:
    'Fig. 0 — Tavola introduttiva: il ferro e il vetro del Crystal Palace vittoriano (1851) a confronto con l’architettura pubblica di Madrid e il ferro battuto del Modernisme catalano.',
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'eta-vittoriana',
    term: 'Età vittoriana matura (1850–1901)',
    country: 'uk',
    period: '1850–1901',
    definition:
      'Fase centrale e finale del regno della regina Vittoria, caratterizzata dal culmine della potenza industriale e navale britannica, dalla stabilità bipartitica (Conservatori e Liberali) e da un rigido codice morale borghese.',
  },
  {
    id: 'reform-acts',
    term: 'Reform Acts (1867 e 1884)',
    country: 'uk',
    period: '1867–1884',
    definition:
      'Leggi elettorali che ampliarono progressivamente il suffragio maschile nel Regno Unito senza rivoluzioni violente: nel 1867 agli operai specializzati urbani, nel 1884 ai lavoratori agricoli.',
  },
  {
    id: 'home-rule',
    term: 'Home Rule irlandese',
    country: 'uk',
    period: '1870–1900',
    definition:
      'Movimento politico volto a ottenere l’autogoverno parlamentare dell’Irlanda all’interno del Regno Unito. I progetti di legge proposti da Gladstone (1886 e 1893) spaccarono il Partito Liberale.',
  },
  {
    id: 'fabian-society',
    term: 'Fabian Society',
    country: 'uk',
    period: '1884',
    definition:
      'Circolo intellettuale socialista britannico (tra i fondatori Sidney e Beatrice Webb, George Bernard Shaw) favorevole a riforme graduali, municipalizzazione dei servizi e partecipazione parlamentare anziché rivoluzione.',
  },
  {
    id: 'arts-and-crafts',
    term: 'Movimento Arts & Crafts',
    country: 'uk',
    period: '1860–1900',
    definition:
      'Corrente artistica e di design guidata da William Morris e ispirata a John Ruskin, che rivalutava il lavoro artigianale e la qualità estetica degli oggetti quotidiani contro la serialità industriale.',
  },
  {
    id: 'la-gloriosa',
    term: 'La Gloriosa (Rivoluzione del 1868)',
    country: 'spagna',
    period: 'Settembre 1868',
    definition:
      'Sollevazione militare e popolare guidata dai generali Prim e Serrano e dall’ammiraglio Topete che depose la regina Isabella II, inaugurando il Sessennio Democratico.',
  },
  {
    id: 'sexenio-democratico',
    term: 'Sexenio Democrático',
    country: 'spagna',
    period: '1868–1874',
    definition:
      'Turbolento sessennio compreso tra la caduta di Isabella II e la Restaurazione borbonica: incluse la Costituzione del 1869, il breve regno di Amedeo I di Savoia e la Prima Repubblica Spagnola (1873–1874).',
  },
  {
    id: 'restauracion',
    term: 'Restauración borbonica',
    country: 'spagna',
    period: '1874–1923',
    definition:
      'Sistema politico architettato da Antonio Cánovas del Castillo con il ritorno dei Borboni (Alfonso XII) e la Costituzione del 1876, pensato per garantire stabilità dopo decenni di pronunciamenti militari.',
  },
  {
    id: 'turno-pacifico',
    term: 'Turno pacífico e caciquismo',
    country: 'spagna',
    period: '1876–1900',
    definition:
      'Alternanza concordata al governo tra Partito Conservatore (Cánovas) e Partito Liberale (Sagasta), resa possibile dal controllo clientelare dei voti nelle province da parte dei notabili locali (caciques) e dai brogli (pucherazo).',
  },
  {
    id: 'desastre-98',
    term: 'El Desastre del ’98',
    country: 'spagna',
    period: '1898',
    definition:
      'Sconfitta militare nella guerra ispano-americana e perdita degli ultimi possedimenti coloniali (Cuba, Porto Rico, Filippine). Segnò una crisi d’identità nazionale profonda per l’intera società spagnola.',
  },
  {
    id: 'regeneracionismo',
    term: 'Regeneracionismo e Generación del ’98',
    country: 'spagna',
    period: '1898–1905',
    definition:
      'Correnti di pensiero riformista (Joaquín Costa) e letterarie (Unamuno, Baroja, Azorín, Machado) che, dopo il 1898, interrogarono le cause della decadenza spagnola chiedendo istruzione, irrigazione agricola ed europeizzazione.',
  },
  {
    id: 'desamortizacion',
    term: 'Desamortización di Madoz',
    country: 'spagna',
    period: '1855',
    definition:
      'Legge che mise all’asta le terre appartenenti ai comuni e allo Stato (dopo quelle ecclesiastiche di Mendizábal): risanò in parte il debito pubblico ma concentrò ulteriormente la proprietà terriera nelle mani dell’oligarchia agraria.',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'uk-1851',
    year: 1851,
    decadeBucket: '1850-1869',
    country: 'uk',
    axis: 'economia',
    title: 'La Great Exhibition al Crystal Palace',
    subtitle: 'Londra espone il primato industriale del mondo',
    summary:
      'Inaugurata da Vittoria e Alberto a Hyde Park, l’esposizione universale accoglie sei milioni di visitatori sotto una struttura prefabbricata in ferro e vetro.',
    analysis:
      'Il Crystal Palace sancisce visivamente il sorpasso dell’industria meccanizzata britannica sull’Europa continentale. Oltre alla celebrazione tecnica, l’evento inaugura l’età del libero scambio (dopo l’abrogazione delle Corn Laws nel 1846) e l’urbanizzazione maggioritaria: proprio il censimento del 1851 registra per la prima volta una popolazione inglese più urbana che rurale.',
    protagonists: ['Principe Alberto', 'Joseph Paxton', 'Henry Cole'],
    parallelNote:
      'Nello stesso anno la Spagna firma il Concordato con la Santa Sede (1851) sotto il governo moderato di Bravo Murillo, consolidando il peso politico del cattolicesimo conservatore.',
    glossaryIds: ['eta-vittoriana'],
  },
  {
    id: 'es-1854',
    year: 1854,
    decadeBucket: '1850-1869',
    country: 'spagna',
    axis: 'politica',
    title: 'La Vicalvarada e il Bienio Progresista',
    subtitle: 'Svolta liberale e nuove leggi su terre e ferrovie',
    summary:
      'Un pronunciamento militare guidato da O’Donnell si trasforma in mobilitazione urbana progressista, portando al potere Baldomero Espartero fino al 1856.',
    analysis:
      'Il Bienio Progresista tenta di modernizzare le infrastrutture e le finanze statali attraverso due provvedimenti strutturali del 1855: la Ley General de Ferrocarriles, che attira capitali francesi e britannici per costruire la rete su scartamento largo, e la Desamortización generale di Pascual Madoz, che privatizza terre municipali privando però molti contadini degli usi civici.',
    protagonists: ['Baldomero Espartero', 'Leopoldo O’Donnell', 'Pascual Madoz'],
    parallelNote:
      'Mentre in Spagna l’esercito arbitra ancora il cambio di governo, il Regno Unito gestisce le crisi della Guerra di Crimea (1854–1856) attraverso il dibattito parlamentare e la stampa.',
    glossaryIds: ['desamortizacion'],
  },
  {
    id: 'uk-1858',
    year: 1858,
    decadeBucket: '1850-1869',
    country: 'uk',
    axis: 'politica',
    title: 'Government of India Act',
    subtitle: 'Passaggio dell’India alla Corona britannica',
    summary:
      'Dopo la rivolta indiana del 1857, Londra scioglie il dominio politico della Compagnia delle Indie Orientali e istituisce il Raj britannico.',
    analysis:
      'Il trasferimento diretto dell’amministrazione alla Corona trasforma il subcontinente indiano nel fulcro strategico, commerciale e militare dell’Impero britannico. L’India fornisce materie prime, mercato per il cotone del Lancashire e un esercito coloniale impiegato in Asia e Africa.',
    protagonists: ['Lord Palmerston', 'Lord Canning', 'Regina Vittoria'],
    parallelNote:
      'La Spagna di O’Donnell (Unión Liberal, 1858–1863) cerca invece prestigio con spedizioni limitate (guerra d’Africa 1859–1860, Cocincina), prive però di basi economiche paragonabili.',
    glossaryIds: ['eta-vittoriana'],
  },
  {
    id: 'uk-1859',
    year: 1859,
    decadeBucket: '1850-1869',
    country: 'uk',
    axis: 'cultura',
    title: 'Darwin pubblica L’origine delle specie',
    subtitle: 'Rivoluzione scientifica e crisi delle certezze vittoriane',
    summary:
      'Nel medesimo anno escono On the Origin of Species di Charles Darwin e On Liberty di John Stuart Mill, ridefinendo scienza e pensiero liberale.',
    analysis:
      'L’evoluzionismo per selezione naturale scardina la teologia naturale dominante nella cultura inglese e apre intensi dibattiti tra fede e scienza (Thomas Henry Huxley contro Samuel Wilberforce). Contemporaneamente, Mill teorizza la tutela delle minoranze e dell’individuo contro il conformismo della maggioranza.',
    protagonists: ['Charles Darwin', 'John Stuart Mill', 'Thomas Henry Huxley'],
    parallelNote:
      'A Barcellona, nel 1859, viene approvato il Piano Cerdà per l’ampliamento razionale della città (Eixample), primo grande laboratorio urbanistico igienista della Spagna ottocentesca.',
    glossaryIds: ['eta-vittoriana'],
  },
  {
    id: 'es-1859',
    year: 1859,
    decadeBucket: '1850-1869',
    country: 'spagna',
    axis: 'societa',
    title: 'Il Piano Cerdà per Barcellona',
    subtitle: 'Nasce l’Eixample dopo l’abbattimento delle mura',
    summary:
      'L’ingegnere Ildefons Cerdà progetta una griglia ortogonale con isolati smussati, cortili interni ventilati e servizi equamente distribuiti.',
    analysis:
      'Barcellona, compressa entro le mura militari fino al 1854 e già cuore dell’industria tessile spagnola, diventa il laboratorio di una nuova disciplina: l’urbanistica moderna. Sebbene la speculazione edilizia ne alteri i volumi previsti, l’Eixample accoglie la nuova borghesia industriale e prepara la fioritura del Modernisme.',
    protagonists: ['Ildefons Cerdà'],
    parallelNote:
      'Negli stessi anni a Londra (1858–1865) Joseph Bazalgette costruisce la rete fognaria moderna lungo gli Embankments del Tamigi dopo il "Great Stink" del 1858.',
    glossaryIds: [],
  },
  {
    id: 'uk-1867',
    year: 1867,
    decadeBucket: '1850-1869',
    country: 'uk',
    axis: 'politica',
    title: 'Second Reform Act',
    subtitle: 'Il voto si apre agli operai specializzati delle città',
    summary:
      'Il governo conservatore di Derby e Benjamin Disraeli approva una riforma che porta l’elettorato maschile da circa uno a due milioni di votanti.',
    analysis:
      'Consapevole delle pressioni popolari della Reform League, Disraeli compie un "salto nel buio" per integrare la classe operaia urbana qualificata nelle istituzioni parlamentari ed evitare moti rivoluzionari. Nello stesso 1867, il British North America Act inaugura la formula del Dominion federale in Canada.',
    protagonists: ['Benjamin Disraeli', 'Conte di Derby', 'John Bright'],
    parallelNote:
      'Mentre il Regno Unito allarga la rappresentanza dall’interno, la Spagna di Isabella II chiude gli spazi politici con governi autoritari, precipitando verso la rivoluzione del 1868.',
    glossaryIds: ['reform-acts'],
  },
  {
    id: 'es-1868',
    year: 1868,
    decadeBucket: '1850-1869',
    country: 'spagna',
    axis: 'politica',
    title: 'La Gloriosa e la caduta di Isabella II',
    subtitle: 'Inizia il Sessennio Democratico',
    summary:
      'La rivolta guidata da Prim e Serrano a Cadice sconfigge le truppe realiste ad Alcolea; la regina fugge in Francia e si apre la stagione democratica.',
    analysis:
      'Crisi finanziaria del 1866, carovita, autoritarismo di Narváez e scandali di corte saldano progressisti, unionisti e democratici nel Patto di Ostenda. La Costituzione del 1869 sancisce per la prima volta in Spagna il suffragio universale maschile e la libertà di culto, ma l’insurrezione cubana (Grito de Yara, ottobre 1868) complica subito il quadro fiscale e militare.',
    protagonists: ['Juan Prim', 'Francisco Serrano', 'Isabella II'],
    parallelNote:
      'Nel 1868 William Gladstone diventa primo ministro britannico avviando il "Grande Ministero" di riforme civili, scolastiche e sindacali.',
    glossaryIds: ['la-gloriosa', 'sexenio-democratico'],
  },
  {
    id: 'uk-1870',
    year: 1870,
    decadeBucket: '1870-1889',
    country: 'uk',
    axis: 'societa',
    title: 'Education Act e riconoscimento delle Trade Unions',
    subtitle: 'Scuola elementare pubblica e diritti sindacali',
    summary:
      'Tra il 1870 e il 1871 il governo Gladstone istituisce gli School Boards pubblici e riconosce giuridicamente i sindacati operai.',
    analysis:
      'Il Forster’s Education Act colma il ritardo britannico rispetto a Prussia e Francia istituendo scuole elementari laiche locali accanto a quelle confessionali. Con il Trade Union Act del 1871 e il successivo Conspiracy and Protection of Property Act del 1875, l’azione sindacale pacifica e i picchetti vengono legalizzati.',
    protagonists: ['William Ewart Gladstone', 'William Edward Forster'],
    parallelNote:
      'In Spagna nello stesso 1870 si tiene a Barcellona il primo congresso della Federación Regional Española dell’Internazionale (FRE-AIT), segnato dall’impronta anarchica di Bakunin portata da Giuseppe Fanelli.',
    glossaryIds: ['eta-vittoriana'],
  },
  {
    id: 'es-1873',
    year: 1873,
    decadeBucket: '1870-1889',
    country: 'spagna',
    axis: 'politica',
    title: 'La Prima Repubblica Spagnola',
    subtitle: 'Undici mesi di speranze federaliste e crisi multiple',
    summary:
      'Dopo l’abdicazione di Amedeo I di Savoia, le Cortes proclamano la Repubblica l’11 febbraio 1873, tra conflitti carlisti e rivolte cantonaliste.',
    analysis:
      'Senza una solida base borghese o militare repubblicana, la Repubblica si frantuma tra federalisti intransigenti (rivolta del Cantone di Cartagena) e unitari, cambiando quattro presidenti (Figueras, Pi i Margall, Salmerón, Castelar). Il colpo del generale Pavía nel gennaio 1874 e il pronunciamento di Martínez Campos a dicembre pongono fine all’esperimento.',
    protagonists: ['Francesc Pi i Margall', 'Emilio Castelar', 'Amedeo I'],
    parallelNote:
      'Nel 1873 l’economia britannica entra nella fase di rallentamento dei prezzi nota come Grande Depressione (1873–1896), pur conservando una stabilità politica assoluta.',
    glossaryIds: ['sexenio-democratico'],
  },
  {
    id: 'es-1876',
    year: 1876,
    decadeBucket: '1870-1889',
    country: 'spagna',
    axis: 'politica',
    title: 'Costituzione del 1876 e Sistema di Cánovas',
    subtitle: 'Nasce la Restauración e il turno pacífico',
    summary:
      'Tornato Alfonso XII sul trono, Antonio Cánovas del Castillo costruisce un regime parlamentare bipartitico basato sull’alternanza concordata.',
    analysis:
      'La Costituzione del 1876 affida la sovranità condivisa al Re e alle Cortes. Per evitare nuovi colpi di Stato militari, Cánovas e il leader liberale Práxedes Mateo Sagasta concordano il "turno pacífico": il re affida il mandato al partito di turno, che poi vince le elezioni tramite i governatori civili e i caciques locali. La pace interna è raggiunta al prezzo della finzione democratica.',
    protagonists: ['Antonio Cánovas del Castillo', 'Práxedes Mateo Sagasta', 'Alfonso XII'],
    parallelNote:
      'Anche il Regno Unito vive un bipartitismo alternato (Disraeli e Gladstone), ma fondato su elezioni competitive reali con voto segreto dal 1872.',
    glossaryIds: ['restauracion', 'turno-pacifico'],
  },
  {
    id: 'uk-1876',
    year: 1876,
    decadeBucket: '1870-1889',
    country: 'uk',
    axis: 'politica',
    title: 'Vittoria Imperatrice d’India e Nuovo Imperialismo',
    subtitle: 'Dal libero scambio informale alla competizione coloniale',
    summary:
      'Disraeli acquista le azioni del Canale di Suez (1875) e promuove il Royal Titles Act (1876), proiettando la monarchia britannica su scala imperiale.',
    analysis:
      'Di fronte all’ascesa industriale di Germania e Stati Uniti e alla pressione sulle rotte orientali, Londra passa a un imperialismo attivo e popolare: occupazione dell’Egitto nel 1882 e rapida spartizione dell’Africa negli anni Ottanta (Cecil Rhodes, rotta dal Capo al Cairo).',
    protagonists: ['Benjamin Disraeli', 'Regina Vittoria', 'Cecil Rhodes'],
    parallelNote:
      'La Spagna, ormai potenza secondaria, chiude nel 1878 la prima guerra di Cuba (Pace di Zanjón) con riforme promesse ma mai pienamente applicate.',
    glossaryIds: ['eta-vittoriana'],
  },
  {
    id: 'es-1879',
    year: 1879,
    decadeBucket: '1870-1889',
    country: 'spagna',
    axis: 'societa',
    title: 'Fondazione del PSOE e ascesa dell’anarchismo',
    subtitle: 'Movimento operaio spagnolo tra Madrid e Barcellona',
    summary:
      'Il tipografo Pablo Iglesias fonda a Madrid il Partido Socialista Obrero Español; intanto l’anarchismo si radica tra operai catalani e braccianti andalusi.',
    analysis:
      'A differenza del sindacalismo pragmatico britannico, il movimento operaio spagnolo nasce diviso e spesso escluso dalle istituzioni della Restaurazione. Il socialismo marxista del PSOE cresce lentamente nei distretti minerari baschi e asturiani e a Madrid, mentre la corrente libertaria e anarcosindacalista diventa maggioritaria in Catalogna e nelle campagne meridionali.',
    protagonists: ['Pablo Iglesias', 'Anselmo Lorenzo'],
    parallelNote:
      'Nel Regno Unito il socialismo prende forma soprattutto gradualista e intellettuale (Social Democratic Federation 1881, Fabian Society 1884) e sindacale ("New Unionism" del 1889).',
    glossaryIds: ['restauracion'],
  },
  {
    id: 'uk-1884',
    year: 1884,
    decadeBucket: '1870-1889',
    country: 'uk',
    axis: 'societa',
    title: 'Third Reform Act e Fabian Society',
    subtitle: 'Voto alle campagne e riformismo sociale',
    summary:
      'Gladstone estende il suffragio ai lavoratori agricoli, portando al voto circa il 60% degli uomini adulti; nello stesso anno nasce la Fabian Society.',
    analysis:
      'La politica britannica entra nell’era della società di massa. Mentre i fabiani elaborano progetti di welfare municipale e imposte progressive, lo sciopero delle fiammiferaie del 1888 e dei portuali londinesi del 1889 ("New Unionism") organizza per la prima volta i lavoratori non qualificati.',
    protagonists: ['William Ewart Gladstone', 'Beatrice Webb', 'Sidney Webb', 'Annie Besant'],
    parallelNote:
      'In Spagna il suffragio universale maschile viene reintrodotto solo nel 1890 da Sagasta, ma neutralizzato nella pratica dal meccanismo del caciquismo.',
    glossaryIds: ['reform-acts', 'fabian-society'],
  },
  {
    id: 'es-1884',
    year: 1884,
    decadeBucket: '1870-1889',
    country: 'spagna',
    axis: 'cultura',
    title: 'La Regenta di Clarín e il Realismo spagnolo',
    subtitle: 'Critica morale della provincia e della Restaurazione',
    summary:
      'Leopoldo Alas "Clarín" pubblica La Regenta (1884–1885), mentre Benito Pérez Galdós costruisce il grande affresco della Madrid borghese.',
    analysis:
      'Negli stessi anni di Fortunata y Jacinta (1887) di Galdós, la letteratura spagnola raggiunge una statura europea analizzando l’ipocrisia provinciale, il peso del clero e la fragilità della borghesia nazionale. Sulla costa catalana intanto prende slancio la Renaixença e il Modernisme, visibile nell’Esposizione Universale di Barcellona del 1888.',
    protagonists: ['Leopoldo Alas "Clarín"', 'Benito Pérez Galdós', 'Antoni Gaudí'],
    parallelNote:
      'Nel Regno Unito il romanzo tardo-vittoriano vira dal realismo morale di George Eliot al pessimismo rurale di Thomas Hardy (Tess dei d’Urberville, 1891) e all’estetismo di Oscar Wilde.',
    glossaryIds: ['restauracion'],
  },
  {
    id: 'uk-1886',
    year: 1886,
    decadeBucket: '1870-1889',
    country: 'uk',
    axis: 'politica',
    title: 'Crisi dell’Home Rule irlandese',
    subtitle: 'La questione nazionale spacca il Partito Liberale',
    summary:
      'Il primo disegno di legge di Gladstone per un Parlamento autonomo a Dublino viene bocciato, aprendo vent’anni di egemonia conservatrice.',
    analysis:
      'La questione agraria e nazionale in Irlanda (guidata dalla Land League e da Charles Stewart Parnell) rappresenta la più profonda faglia interna dello Stato britannico ottocentesco. Il rifiuto unionista porta alla scissione di Joseph Chamberlain e consolida il blocco conservatore di Lord Salisbury fino ai primi anni del Novecento.',
    protagonists: ['William Ewart Gladstone', 'Charles Stewart Parnell', 'Joseph Chamberlain'],
    parallelNote:
      'Parallelamente, in Spagna emergono negli anni Ottanta e Novanta i nazionalismi periferici: il catalanismo politico (Bases de Manresa, 1892) e il nazionalismo basco di Sabino Arana (1895).',
    glossaryIds: ['home-rule'],
  },
  {
    id: 'uk-1891',
    year: 1891,
    decadeBucket: '1890-1900',
    country: 'uk',
    axis: 'cultura',
    title: 'Kelmscott Press, Estetismo e Fin de Siècle',
    subtitle: 'Tra artigianato utopico di Morris e crisi decadente',
    summary:
      'William Morris fonda la Kelmscott Press e pubblica News from Nowhere, mentre Oscar Wilde pubblica Il ritratto di Dorian Gray.',
    analysis:
      'La cultura britannica di fine secolo si divide tra il progetto etico-sociale dell’Arts & Crafts (riconciliare lavoro, natura e bellezza contro l’alienazione industriale) e l’estetismo decadente che mette a nudo le ipocrisie della rispettabilità vittoriana (processo Wilde del 1895).',
    protagonists: ['William Morris', 'Oscar Wilde', 'Thomas Hardy', 'Aubrey Beardsley'],
    parallelNote:
      'In Catalogna il Modernisme di Gaudí e Domènech i Montaner fonde ferro, ceramica e tradizione artigianale in dialogo ideale con Ruskin e Morris.',
    glossaryIds: ['arts-and-crafts'],
  },
  {
    id: 'es-1898',
    year: 1898,
    decadeBucket: '1890-1900',
    country: 'spagna',
    axis: 'politica',
    title: 'El Desastre del ’98',
    subtitle: 'Perdita di Cuba, Porto Rico e Filippine',
    summary:
      'Dopo l’affondamento del Maine all’Avana, gli Stati Uniti sconfiggono rapidamente la flotta spagnola; il Trattato di Parigi chiude l’impero oltremare.',
    analysis:
      'Più che un tracollo economico immediato — il rimpatrio di capitali dalle Antille finanzia anzi nuove banche spagnole — il 1898 è un trauma morale e culturale irreversibile. Scatena la critica radicale al sistema della Restaurazione da parte dei regeneracionistas (Joaquín Costa) e degli scrittori della Generación del ’98.',
    protagonists: ['Práxedes Mateo Sagasta', 'Joaquín Costa', 'Miguel de Unamuno'],
    parallelNote:
      'Nel 1897 il Regno Unito celebra il Giubileo di Diamante della regina Vittoria come apice dell’impero globale, ma già nel 1899 la Guerra Boera in Sudafrica ne mostra i limiti militari e morali.',
    glossaryIds: ['desastre-98', 'regeneracionismo'],
  },
  {
    id: 'uk-1899',
    year: 1899,
    decadeBucket: '1890-1900',
    country: 'uk',
    axis: 'politica',
    title: 'Guerra Boera e nascita del Labour (1900)',
    subtitle: 'Crepuscolo vittoriano e svolta sociale del nuovo secolo',
    summary:
      'Il conflitto in Sudafrica rivela la precarietà fisica delle reclute operaie; nel febbraio 1900 i sindacati fondano il Labour Representation Committee.',
    analysis:
      'Le inchieste sociali di Charles Booth a Londra (1889–1903) e Seebohm Rowntree a York (1901) dimostrano che circa un terzo della popolazione urbana vive in povertà. L’allarme sull’"efficienza nazionale" durante la Guerra Boera spinge il Regno Unito oltre il laissez-faire vittoriano verso le riforme sociali del primo Novecento.',
    protagonists: ['Keir Hardie', 'Charles Booth', 'Lord Salisbury'],
    parallelNote:
      'Entrambi i Paesi entrano nel Novecento interrogandosi sul proprio modello nazionale: la Spagna cercando la "rigenerazione" dopo la perdita coloniale, la Gran Bretagna riformando lo Stato sociale per sostenere il primato.',
    glossaryIds: ['eta-vittoriana', 'fabian-society'],
  },
];

export const THEMATIC_DOSSIERS: ThematicDossier[] = [
  {
    id: 'politica',
    indexLabel: '01 / POLITICA E IMPERO',
    title: 'Stabilità costituzionale contro crisi di regime',
    subtitle:
      'Il parlamentarismo bipartitico e l’apogeo imperiale britannico a confronto con i pronunciamenti militari, la Restaurazione e la perdita coloniale spagnola.',
    plateImage: '/src/assets/images/plate_politics_empire_crisis_1796913987617.jpg',
    plateCaption:
      'Fig. 1 — Architetture del potere parlamentare: l’aula neogotica di Westminster e il portico neoclassico del Congreso de los Diputados a Madrid.',
    centralThesis:
      'Tra il 1850 e il 1900 il Regno Unito integra gradualmente nuovi strati sociali mediante riforme elettorali dall’alto (Reform Acts), consolidando un impero mondiale. La Spagna oscilla invece tra rivoluzione democratica e restaurazione oligarchica, giungendo al 1898 priva di stabilità rappresentativa e dei propri residui imperiali.',
    ukNarrative: {
      heading: 'Regno Unito: riformismo parlamentare e Pax Britannica',
      paragraphs: [
        'Nella seconda metà dell’Ottocento il Regno Unito evita ogni frattura rivoluzionaria grazie alla flessibilità del sistema di Westminster. L’alternanza tra Benjamin Disraeli (Conservatori) e William Ewart Gladstone (Liberali) trasforma la competizione elettorale in un confronto su riforme amministrative, diritto di voto e politica estera.',
        'I Reform Acts del 1867 e del 1884 estendono il diritto di voto fino a includere operai urbani e braccianti agricoli maschi, mentre il Ballot Act del 1872 garantisce la segretezza dell’urna. L’unica frattura strutturale irrisolta resta la questione irlandese: i tentativi di Gladstone di concedere l’Home Rule dividono il Partito Liberale e alimentano la mobilitazione nazionalista in Irlanda.',
        'Sul piano esterno, dopo il passaggio diretto dell’India alla Corona (1858) e l’apertura del Canale di Suez (1869), Londra passa dal libero scambio informale al "Nuovo Imperialismo", controllando circa un quarto delle terre emerse al momento del Giubileo di Diamante (1897), prima che la guerra boera (1899) ne evidenzi i costi umani ed economici.',
      ],
    },
    spagnaNarrative: {
      heading: 'Spagna: dal Sessennio Democratico al sistema del turno pacífico',
      paragraphs: [
        'La Spagna del secondo Ottocento attraversa una lunga ricerca di legittimità costituzionale. Dopo il regno di Isabella II, scosso da pronunciamenti militari e crisi economiche, la rivoluzione del 1868 ("La Gloriosa") apre il Sessennio Democratico: la Costituzione del 1869 introduce il suffragio universale maschile e ampie libertà civili, ma falliscono sia la monarchia parlamentare di Amedeo di Savoia sia la Prima Repubblica del 1873–1874, schiacciata tra guerra carlista, cantonalismo e guerra di Cuba.',
        'Nel 1874 la Restaurazione borbonica orchestrata da Antonio Cánovas del Castillo costruisce finalmente una tregua civile duratura con la Costituzione del 1876. La stabilità poggia però su un accordo dall’alto tra Conservatori (Cánovas) e Liberali (Sagasta): il "turno pacífico", garantito da elezioni pilotate dal Ministero dell’Interno tramite il caciquismo rurale.',
        'Quando nel 1898 gli Stati Uniti annientano le flotte spagnole a Cavite e Santiago di Cuba, il Trattato di Parigi priva Madrid di Cuba, Porto Rico e Filippine. Il "Desastre" mette a nudo la finzione oligarchica della Restaurazione e alimenta i regionalismi catalano e basco.',
      ],
    },
    comparisonMatrix: [
      {
        dimension: 'Forma istituzionale',
        uk: 'Monarchia parlamentare continua; sovranità di fatto concentrata ai Comuni',
        spagna: 'Alternanza di regimi: regno di Isabella II, monarchia democratica, I Repubblica, Restaurazione',
      },
      {
        dimension: 'Suffragio e voto',
        uk: 'Allargamento graduale reale (1867, 1884); voto segreto dal 1872',
        spagna: 'Suffragio universale maschile nel 1869 e 1890, ma svuotato da brogli e caciquismo',
      },
      {
        dimension: 'Ruolo dell’esercito',
        uk: 'Subordinato al potere civile e impiegato nell’espansione imperiale',
        spagna: 'Attore politico diretto tramite i pronunciamientos fino al 1874',
      },
      {
        dimension: 'Questione territoriale interna',
        uk: 'Movimento irlandese per l’Home Rule e riforma agraria in Irlanda',
        spagna: 'Guerre carliste (fino al 1876) e ascesa dei nazionalismi catalano e basco',
      },
      {
        dimension: 'Traiettoria coloniale',
        uk: 'Apogeo dell’Impero britannico (India, Suez, spartizione dell’Africa)',
        spagna: 'Perdita definitiva di Cuba, Porto Rico e Filippine nel Desastre del 1898',
      },
    ],
    keyFigures: [
      {
        name: 'William Ewart Gladstone',
        years: '1809–1898',
        country: 'uk',
        role: 'Leader liberale e quattro volte Primo Ministro',
        contribution:
          'Promosse l’istruzione pubblica (1870), il voto segreto (1872), il Third Reform Act (1884) e due progetti di autonomia per l’Irlanda.',
      },
      {
        name: 'Benjamin Disraeli',
        years: '1804–1881',
        country: 'uk',
        role: 'Leader conservatore e Primo Ministro',
        contribution:
          'Guidò il Second Reform Act (1867), l’acquisto delle azioni del Canale di Suez e la proclamazione imperiale di Vittoria in India (1876).',
      },
      {
        name: 'Antonio Cánovas del Castillo',
        years: '1828–1897',
        country: 'spagna',
        role: 'Statista conservatore, architetto della Restauración',
        contribution:
          'Disegnò la Costituzione del 1876 e il sistema bipartitico del turno pacífico, chiudendo l’epoca dei colpi di Stato militari.',
      },
      {
        name: 'Juan Prim',
        years: '1814–1870',
        country: 'spagna',
        role: 'Generale progressista e capo del governo provvisorio',
        contribution:
          'Protagonista della rivoluzione del 1868 e artefice della Costituzione democratica del 1869; assassinato prima dell’arrivo di Amedeo I.',
      },
    ],
    studyTakeaway:
      'In sede d’esame o tesina, ricorda che entrambi i Paesi adottano un sistema bipartitico dopo il 1870: nel Regno Unito però il ricambio elettorale è competitivo e progressivamente democratico, mentre nella Spagna della Restaurazione il turno è gestito dall’alto per neutralizzare le opposizioni repubblicane e operaie.',
  },
  {
    id: 'economia',
    indexLabel: '02 / ECONOMIA E INDUSTRIA',
    title: 'Officina del mondo e sviluppo duale',
    subtitle:
      'La maturità industriale e finanziaria della Gran Bretagna di fronte all’industrializzazione periferica e al peso del latifondo in Spagna.',
    plateImage: '/src/assets/images/plate_economy_railways_industry_1796913987906.jpg',
    plateCaption:
      'Fig. 2 — Infrastrutture e fabbriche: viadotti ferroviari in ghisa e ciminiere tessili tra estuario atlantico e porti industriali mediterranei.',
    centralThesis:
      'Nel 1850 il divario economico tra Regno Unito e Spagna è abissale. Londra consolida la leadership commerciale e finanziaria globale pur subendo dopo il 1873 la concorrenza di Germania e USA; Madrid conosce invece una modernizzazione incompleta, trainata da ferrovie costruite con capitali esteri e concentrata in Catalogna e nei Paesi Baschi.',
    ukNarrative: {
      heading: 'Regno Unito: apogeo vittoriano, libero scambio e sfida di fine secolo',
      paragraphs: [
        'Intorno al 1850–1870 il Regno Unito produce circa la metà del ferro e del cotone lavorato del pianeta, dispone della più fitta rete ferroviaria e della prima marina mercantile mondiale. La scelta del libero scambio (Free Trade) garantisce grano e materie prime a basso costo per la popolazione urbana.',
        'Dalla metà degli anni Settanta (la "Grande Depressione" dei prezzi, 1873–1896), il crollo dei noli marittimi e il grano americano e russo mettono in crisi l’agricoltura britannica, mentre Germania e Stati Uniti superano l’industria inglese nei settori chimico, elettrico e siderurgico della Seconda Rivoluzione Industriale.',
        'Ciononostante, la City di Londra resta il cuore finanziario del globo: i capitali britannici finanziano ferrovie e infrastrutture in tutto il mondo (inclusa la Spagna e l’America Latina), compensando con rendite finanziarie, assicurazioni e noli navali il deficit commerciale sulle merci.',
      ],
    },
    spagnaNarrative: {
      heading: 'Spagna: ferrovie, questione agraria e isole industriali',
      paragraphs: [
        'La Spagna entra nella seconda metà dell’Ottocento con un’economia prevalentemente agricola a bassa produttività, frenata dal latifondo meridionale e dalla scarsità di investimenti idraulici. La Desamortización di Madoz (1855) e la legge ferroviaria dello stesso anno attirano capitali francesi e britannici, collegando le città ma favorendo l’importazione di materiale ferroviario straniero più che l’industria locale.',
        'La crescita industriale moderna si concentra in due poli periferici: l’industria tessile cotoniera in Catalogna (protetta da dazi doganali rafforzati soprattutto dal 1891) e la siderurgia nei Paesi Baschi (Biscaglia), alimentata dall’esportazione di minerale di ferro verso le acciaierie britanniche in cambio di carbone gallese.',
        'La fillossera negli anni Ottanta colpisce i vigneti, mentre la crisi agraria internazionale spinge i proprietari castigliani e gli industriali catalani a chiedere il protezionismo del 1891. Paradossalmente, dopo il 1898 il rimpatrio di capitali da Cuba stimola la nascita della grande banca nazionale spagnola (Banco Hispano Americano, Banco de Vizcaya).',
      ],
    },
    comparisonMatrix: [
      {
        dimension: 'Settore trainante',
        uk: 'Tessile, carbone, siderurgia, cantieristica e finanza internazionale (City)',
        spagna: 'Agricoltura tradizionale; poli industriali in Catalogna (tessile) e Biscaglia (siderurgia)',
      },
      {
        dimension: 'Politica commerciale',
        uk: 'Libero scambio rigoroso fino a fine secolo nonostante la pressione protezionista',
        spagna: 'Oscillazione tra apertura (tariffa Figuerola 1869) e svolta protezionista (1891)',
      },
      {
        dimension: 'Finanziamento infrastrutture',
        uk: 'Capitali interni e forte esportazione di investimenti all’estero',
        spagna: 'Dipendenza da capitali stranieri (francesi, belgi e britannici) in ferrovie e miniere',
      },
      {
        dimension: 'Struttura agraria',
        uk: 'Agricoltura capitalistica ridimensionata dopo il 1873 dal grano americano',
        spagna: 'Latifondo in Andalusia/Estremadura, minifondo al Nord; scarsa meccanizzazione',
      },
      {
        dimension: 'Sistema monetario',
        uk: 'Sterlina cardine del Gold Standard internazionale',
        spagna: 'Introduzione della peseta (1868) fuori dal sistema aureo rigido a fine secolo',
      },
    ],
    keyFigures: [
      {
        name: 'Joseph Paxton',
        years: '1803–1865',
        country: 'uk',
        role: 'Architetto e progettista del Crystal Palace',
        contribution:
          'Con la serra modulare in ghisa e vetro del 1851 diede forma simbolica alla produzione standardizzata industriale britannica.',
      },
      {
        name: 'Walter Bagehot',
        years: '1826–1877',
        country: 'uk',
        role: 'Economista e direttore di The Economist',
        contribution:
          'Nel trattato Lombard Street (1873) definì il ruolo moderno della Banca d’Inghilterra come prestatore di ultima istanza.',
      },
      {
        name: 'Pascual Madoz',
        years: '1806–1870',
        country: 'spagna',
        role: 'Ministro delle Finanze del Bienio Progresista',
        contribution:
          'Firmò la legge di Desamortización generale del 1855, trasformando profondamente la proprietà fondiaria e finanziando il debito pubblico.',
      },
      {
        name: 'Ramón de la Sota',
        years: '1857–1936',
        country: 'spagna',
        role: 'Armatore e imprenditore basco',
        contribution:
          'Simbolo del decollo industriale di Bilbao basato sull’export di ferro verso la Gran Bretagna e sulla cantieristica navale.',
      },
    ],
    studyTakeaway:
      'Un legame economico diretto univa i due Paesi: le miniere di ferro basche e di rame del Río Tinto (Andalusia) erano in larga parte orientate al mercato britannico, dimostrando come la Spagna funzionasse spesso da periferia estrattiva per l’industria del Regno Unito.',
  },
  {
    id: 'cultura',
    indexLabel: '03 / CULTURA, ARTE E LETTERATURA',
    title: 'Dal realismo morale alle inquietudini di fine secolo',
    subtitle:
      'Preraffaelliti, romanzo vittoriano e Arts & Crafts in dialogo ideale con Galdós, Clarín, il Modernisme catalano e la Generación del ’98.',
    plateImage: '/src/assets/images/plate_culture_arts_modernisme_1796913988498.jpg',
    plateCaption:
      'Fig. 3 — Dialogo estetico di fine Ottocento: motivi tessili botanici del movimento Arts & Crafts accanto al ferro battuto e al trencadís ceramico catalano.',
    centralThesis:
      'In entrambi i Paesi la letteratura e l’arte reagiscono alle tensioni della modernità. Nel Regno Unito la critica investe l’alienazione della metropoli industriale e l’ipocrisia vittoriana; in Spagna la narrativa realista smaschera la mediocrità della Restaurazione, finché il trauma del 1898 apre la stagione modernista e filosofica.',
    ukNarrative: {
      heading: 'Regno Unito: dal romanzo sociale vittoriano all’estetismo fin-de-siècle',
      paragraphs: [
        'Tra gli anni Cinquanta e Settanta il romanzo britannico esplora le contraddizioni del progresso: Charles Dickens in Hard Times (1854) e Bleak House denuncia lo sfruttamento industriale e la burocrazia, mentre George Eliot (Middlemarch, 1871) scava nella vita morale della provincia in trasformazione.',
        'Nelle arti visive e nel pensiero estetico, i Preraffaelliti (Dante Gabriel Rossetti, John Everett Millais) e il teorico John Ruskin contestano la bruttezza delle città industriali. Da questa radice nasce l’Arts & Crafts di William Morris, che tenta di riunificare arte e lavoro artigianale in chiave socialista.',
        'Negli anni Novanta l’ottimismo vittoriano lascia spazio al disincanto: Thomas Hardy descrive la fine della civiltà rurale, Robert Louis Stevenson e Bram Stoker sondano il doppio interiore e le ansie imperiali, mentre Oscar Wilde rovescia con ironia la morale borghese nel nome dell’arte per l’arte.',
      ],
    },
    spagnaNarrative: {
      heading: 'Spagna: grande stagione realista, Modernisme catalano e Generación del ’98',
      paragraphs: [
        'Dopo la rivoluzione del 1868 la Spagna conosce un’età d’oro del romanzo realista e naturalista paragonabile a quella francese e inglese. Benito Pérez Galdós nei monumentali Episodios Nacionales e in Fortunata y Jacinta (1887) racconta la storia viva di Madrid, mentre Leopoldo Alas "Clarín" firma con La Regenta (1884–1885) un’impietosa anatomia del potere clericale e borghese.',
        'In Catalogna la crescita economica borghese sostiene la Renaixença linguistica e il Modernisme: architetti come Antoni Gaudí (Casa Vicens, Palau Güell, Sagrada Família) e Lluís Domènech i Montaner fondono nuove tecnologie in ferro, strutture organiche e tradizione artigianale ceramica, entrando in sintonia con l’Arts & Crafts europeo.',
        'Dopo il 1898, gli intellettuali della Generación del ’98 (Miguel de Unamuno, Pío Baroja, Azorín, Antonio Machado, Ramón del Valle-Inclán) abbandonano la retorica imperiale e interrogano l’anima della Castiglia e l’arretratezza nazionale attraverso il saggio filosofico e una lingua asciutta e moderna.',
      ],
    },
    comparisonMatrix: [
      {
        dimension: 'Romanzo dominante',
        uk: 'Realismo morale e sociale (Dickens, Eliot, Hardy) fino al gotico urbano (Stevenson)',
        spagna: 'Realismo storico e psicologico (Galdós, Clarín, Emilia Pardo Bazán)',
      },
      {
        dimension: 'Architettura e arti applicate',
        uk: 'Neogotico pubblico (Westminster), ferro-vetro e Arts & Crafts di William Morris',
        spagna: 'Eclettismo madrileno e fioritura del Modernisme catalano (Gaudí, Domènech i Montaner)',
      },
      {
        dimension: 'Rapporto con l’industrializzazione',
        uk: 'Critica dell’alienazione meccanica e rimpianto artigianale',
        spagna: 'Contrasto tra provincia immobile e modernità industriale catalana',
      },
      {
        dimension: 'Svolta di fine secolo',
        uk: 'Estetismo e crisi delle certezze vittoriane (Wilde, The Yellow Book)',
        spagna: 'Crisi esistenziale e civile della Generación del ’98 dopo la perdita di Cuba',
      },
      {
        dimension: 'Scienza e istruzione superiore',
        uk: 'Rivoluzione darwiniana (1859) e riforma delle università civiche (Redbrick)',
        spagna: 'Institución Libre de Enseñanza (1876, Giner de los Ríos) per una pedagogia laica',
      },
    ],
    keyFigures: [
      {
        name: 'William Morris',
        years: '1834–1896',
        country: 'uk',
        role: 'Designer, scrittore e attivista socialista',
        contribution:
          'Fondatore del movimento Arts & Crafts e della Kelmscott Press; legò la riforma del gusto estetico alla critica del capitalismo industriale.',
      },
      {
        name: 'Charles Dickens',
        years: '1812–1870',
        country: 'uk',
        role: 'Romanziere e cronista della società vittoriana',
        contribution:
          'Con Tempi difficili (1854) e Grandi speranze (1861) rese visibili alla classe media i costi umani dell’utilitarismo industriale.',
      },
      {
        name: 'Benito Pérez Galdós',
        years: '1843–1920',
        country: 'spagna',
        role: 'Massimo romanziere del Realismo spagnolo',
        contribution:
          'Ricostruì la storia spagnola dell’Ottocento negli Episodios Nacionales e ritrasse la società madrilena in Fortunata y Jacinta.',
      },
      {
        name: 'Antoni Gaudí',
        years: '1852–1926',
        country: 'spagna',
        role: 'Architetto protagonista del Modernisme catalano',
        contribution:
          'Tra gli anni Ottanta e Novanta elaborò un linguaggio architettonico organico capace di unire statica innovativa, ferro battuto e ceramica.',
      },
    ],
    studyTakeaway:
      'Confronta l’impatto del 1876 in ambito educativo e culturale: mentre in Inghilterra le università si aprono progressivamente alle scienze sperimentali e ai non anglicani, in Spagna Francisco Giner de los Ríos fonda l’Institución Libre de Enseñanza, fucina laica da cui passeranno molti protagonisti del 1898 e del Novecento.',
  },
  {
    id: 'societa',
    indexLabel: '04 / MOVIMENTI E VITA QUOTIDIANA',
    title: 'Trade Unions riformiste e conflitto sociale iberico',
    subtitle:
      'L’integrazione sindacale, il suffragismo e le metropoli inglesi rispetto alla frattura tra anarchismo, socialismo e questione contadina in Spagna.',
    plateImage: '/src/assets/images/plate_society_labor_everyday_1796913989411.jpg',
    plateCaption:
      'Fig. 4 — Spazi pubblici e organizzazione del lavoro: sale di lettura e stampa sindacale vittoriana accanto ai viali e alle botteghe della Barcellona di fine Ottocento.',
    centralThesis:
      'Entrambi i Paesi vedono nascere una società urbana moderna e nuove organizzazioni del lavoro. Nel Regno Unito il movimento operaio sceglie la contrattazione legale, il mutuo soccorso e infine la via parlamentare laburista; in Spagna la chiusura oligarchica della Restaurazione favorisce il radicamento dell’anarchismo rivoluzionario accanto al PSOE.',
    ukNarrative: {
      heading: 'Regno Unito: dal New Model Unionism alla nascita del Labour',
      paragraphs: [
        'Dopo il tramonto del cartismo (1848), l’operaio britannico specializzato si organizza nelle Trade Unions di mestiere, riconosciute dal Trade Union Act del 1871. Alla fine degli anni Ottanta il "New Unionism" (sciopero delle fiammiferaie alla Bryant & May nel 1888 e grande sciopero dei portuali di Londra nel 1889) estende la sindacalizzazione ai lavoratori generici.',
        'La vita quotidiana nelle città industriali cambia profondamente tra il 1863 (apertura della prima metropolitana di Londra) e il 1890: salari reali in crescita media grazie ai cibi d’importazione a buon mercato, biblioteche pubbliche, diffusione del calcio professionistico (Football League, 1888) e della stampa popolare.',
        'Tuttavia le inchieste sociologiche di Charles Booth (Life and Labour of the People in London) mostrano una sacca persistente di povertà estrema nell’East End. Parallelamente crescono i movimenti per i diritti delle donne: i Married Women’s Property Acts (1870 e 1882) riconoscono autonomia patrimoniale alle donne sposate e la NUWSS di Millicent Fawcett (1897) unifica la campagna per il suffragio.',
      ],
    },
    spagnaNarrative: {
      heading: 'Spagna: tra questione agraria, PSOE e movimento libertario',
      paragraphs: [
        'In Spagna le condizioni di vita restano segnate da forti disuguaglianze regionali: l’analfabetismo supera ancora il 60% nel 1887 e nelle campagne meridionali milioni di braccianti (jornaleros) lavorano stagionalmente a salari di sussistenza.',
        'Questo divario spiega la biforcazione del movimento operaio: a Madrid e nel Nord industriale prevale il socialismo marxista gradualista del PSOE (1879) e del sindacato UGT (1888), guidati da Pablo Iglesias; in Catalogna e Andalusia si impone invece l’anarchismo, capace di mobilitare sia gli operai tessili barcellonesi sia i contadini senza terra.',
        'Negli anni Novanta Barcellona e Madrid si dotano di illuminazione elettrica, tram e grandi esposizioni, ma la tensione sociale esplode in scioperi duri e attentati anarchici (come al Teatro del Liceu nel 1893 e l’assassinio di Cánovas nel 1897), affrontati dallo Stato con lo stato d’assedio e solo tardive leggi sociali (legge sugli infortuni sul lavoro del 1900).',
      ],
    },
    comparisonMatrix: [
      {
        dimension: 'Modello sindacale prevalente',
        uk: 'Trade Unions legali dal 1871; New Unionism di massa nel 1889',
        spagna: 'Biforcazione tra UGT socialista (1888) e forte corrente anarchica',
      },
      {
        dimension: 'Partito dei lavoratori',
        uk: 'ILP (1893) e Labour Representation Committee (1900) nato dai sindacati',
        spagna: 'PSOE fondato nel 1879 (primo deputato solo nel 1910)',
      },
      {
        dimension: 'Istruzione e alfabetizzazione',
        uk: 'Education Act (1870) e obbligo scolastico; alfabetizzazione sopra l’85% a fine secolo',
        spagna: 'Legge Moyano (1857) sottofinanziata; analfabetismo attorno al 56% nel 1900',
      },
      {
        dimension: 'Condizione femminile e diritti',
        uk: 'Autonomia patrimoniale (1870/1882) e movimento suffragista organizzato (NUWSS 1897)',
        spagna: 'Ruolo familiare rigido nel Código Civil (1889); prime voci femministe isolate (Concepción Arenal, Pardo Bazán)',
      },
      {
        dimension: 'Trasformazione urbana',
        uk: 'Metropolitana di Londra (1863), rete fognaria di Bazalgette, sobborghi ferroviari',
        spagna: 'Piano Cerdà a Barcellona (1859) ed ensanche a Madrid; urbanizzazione ancora minoritaria',
      },
    ],
    keyFigures: [
      {
        name: 'Keir Hardie',
        years: '1856–1915',
        country: 'uk',
        role: 'Minatore scozzese e fondatore dell’ILP',
        contribution:
          'Eletto ai Comuni nel 1892, promosse l’alleanza tra sindacati e socialisti che portò alla nascita del futuro Partito Laburista nel 1900.',
      },
      {
        name: 'Millicent Garrett Fawcett',
        years: '1847–1929',
        country: 'uk',
        role: 'Leader del movimento suffragista costituzionale',
        contribution:
          'Unificò nel 1897 le società suffragiste nella National Union of Women’s Suffrage Societies (NUWSS).',
      },
      {
        name: 'Pablo Iglesias',
        years: '1850–1925',
        country: 'spagna',
        role: 'Fondatore del PSOE e dell’UGT',
        contribution:
          'Organizzò il socialismo operaio spagnolo su basi disciplinate e parlamentari, separandolo nettamente dalla tradizione anarchica.',
      },
      {
        name: 'Concepción Arenal',
        years: '1820–1893',
        country: 'spagna',
        role: 'Giurista, scrittrice e riformatrice sociale',
        contribution:
          'Pioniera della riforma carceraria e dell’istruzione femminile in Spagna, denunciò la marginalità giuridica e sociale delle donne.',
      },
    ],
    studyTakeaway:
      'Il confronto sui tassi di alfabetizzazione spiega gran parte della distanza politica e sindacale: dove la stampa quotidiana e le scuole serali raggiungevano milioni di lavoratori (Regno Unito), il riformismo sindacale trovava terreno fertile; dove la scuola restava carente e il sistema elettorale chiuso (Spagna), prevalevano strategie di rottura diretta.',
  },
];

export const PRIMARY_SOURCES: PrimarySource[] = [
  {
    id: 'src-mill-1859',
    title: 'Sulla libertà individuale contro la tirannia della maggioranza',
    author: 'John Stuart Mill (On Liberty)',
    year: 1859,
    country: 'uk',
    axis: 'cultura',
    archiveRef: 'FONTE UK-01 · LONDRA, 1859',
    excerpt:
      '«La società può emettere ed esegue i propri mandati: e se emette mandati sbagliati invece di quelli giusti, o interferisce in questioni di cui non dovrebbe occuparsi, esercita una tirannia sociale più formidabile di molti tipi di oppressione politica, perché penetra più profondamente nei dettagli della vita quotidiana e asserve l’anima stessa.»',
    contextNote:
      'Pubblicato nell’apogeo della rispettabilità vittoriana, il saggio di Mill difende il dissenso intellettuale, la libertà di opinione e l’emancipazione femminile contro il conformismo sociale dell’opinione pubblica.',
    guidingQuestions: [
      'Perché Mill teme la "tirannia della maggioranza" anche all’interno di un sistema parlamentare libero?',
      'Quale nesso esiste tra questa riflessione e il dibattito vittoriano su darwinismo, religione e diritti delle donne?',
    ],
  },
  {
    id: 'src-gloriosa-1868',
    title: 'Manifesto della Rivoluzione di Settembre ("¡Viva España con honra!")',
    author: 'Giunta Rivoluzionaria di Cadice (Serrano, Prim, Topete)',
    year: 1868,
    country: 'spagna',
    axis: 'politica',
    archiveRef: 'FONTE ES-01 · CADICE, 19 SETTEMBRE 1868',
    excerpt:
      '«Spagnoli: la città di Cadice, messa in armi insieme a tutta la sua provincia e con l’appoggio dell’armata ancorata nel suo porto, dichiara solennemente che nega la sua obbedienza al governo che risiede a Madrid... Vogliamo che una legalità comune, creata da tutti, abbia piena e implacabile attuazione di fronte a tutti.»',
    contextNote:
      'Il proclama segna l’inizio de "La Gloriosa" e la cacciata della regina Isabella II, denunciando la corruzione di corte e invocando una legge fondamentale votata a suffragio universale maschile.',
    guidingQuestions: [
      'Quali ceti e quali istituzioni (esercito, marina, città) si fanno portavoce del cambiamento politico nel testo?',
      'Perché la promessa di "legalità comune creata da tutti" si scontrerà poi con le divisioni del Sessennio Democratico?',
    ],
  },
  {
    id: 'src-morris-1884',
    title: 'Arte, lavoro utile e fatica inutile',
    author: 'William Morris (Useful Work versus Useless Toil)',
    year: 1884,
    country: 'uk',
    axis: 'economia',
    archiveRef: 'FONTE UK-02 · LONDRA, 1884',
    excerpt:
      '«La maggioranza degli uomini lavora oggi semplicemente perché vi è costretta dalla fame; il frutto della loro fatica non è il piacere del creare, né la dignità della bottega, ma oggetti mediocri prodotti in fretta per il profitto di chi non tocca mai lo strumento di lavoro.»',
    contextNote:
      'Nel pieno della maturità industriale britannica e dell’ascesa della Fabian Society e dei primi circoli socialisti, Morris intreccia la tradizione estetica di Ruskin con la critica economica marxiana.',
    guidingQuestions: [
      'In che modo la critica di Morris si distingue dalla celebrazione industriale del Crystal Palace del 1851?',
      'Come si traduce questo ideale nella produzione concreta del movimento Arts & Crafts?',
    ],
  },
  {
    id: 'src-galdos-1887',
    title: 'La borghesia madrilena e i cambiamenti del secolo',
    author: 'Benito Pérez Galdós (Fortunata y Jacinta)',
    year: 1887,
    country: 'spagna',
    axis: 'societa',
    archiveRef: 'FONTE ES-02 · MADRID, 1887',
    excerpt:
      '«Sotto la pace apparente dei commerci e delle carrozze di Madrid, vecchie famiglie commercianti si mescolavano con impiegati appena nobilitati e politici di giornata, tutti convinti che il mondo girasse intorno ai propri affari, mentre nei quartieri bassi sopravviveva un’altra Spagna che nessuno leggeva nei giornali della Restaurazione.»',
    contextNote:
      'Il grande ciclo realista di Galdós fotografa la distanza tra la Madrid borghese integrata nel sistema della Restaurazione e i quartieri popolari esclusi dal benessere e dalla rappresentanza.',
    guidingQuestions: [
      'Quale immagine della mobilità sociale e delle disuguaglianze urbane emerge dal passo di Galdós?',
      'Quali analogie puoi individuare tra la Madrid di Galdós e la Londra di Charles Dickens o Charles Booth?',
    ],
  },
  {
    id: 'src-chamberlain-1897',
    title: 'Il vero concetto dell’Impero britannico',
    author: 'Joseph Chamberlain (Discorso al Royal Colonial Institute)',
    year: 1897,
    country: 'uk',
    axis: 'politica',
    archiveRef: 'FONTE UK-03 · LONDRA, 31 MARZO 1897',
    excerpt:
      '«Il tempo dei piccoli regni è passato; il futuro appartiene ai grandi imperi. Nel nostro senso di responsabilità verso milioni di sudditi d’oltremare e nell’unione dei nostri Dominions autonomi risiede non solo la sicurezza commerciale della Gran Bretagna, ma la sua missione civile nel mondo.»',
    contextNote:
      'Ministro delle Colonie nell’anno del Giubileo di Diamante, Chamberlain incarna la svolta dal liberalismo classico all’imperialismo costruttivo e alla ricerca di un’unione doganale imperiale.',
    guidingQuestions: [
      'Quale giustificazione economica e ideologica offre Chamberlain per giustificare l’espansione coloniale?',
      'Come entra in crisi questa sicurezza negli anni immediatamente successivi con la Guerra Boera?',
    ],
  },
  {
    id: 'src-costa-1901',
    title: 'Oligarchia, caciquismo e appello alla rigenerazione',
    author: 'Joaquín Costa (Oligarquía y caciquismo)',
    year: 1901,
    country: 'spagna',
    axis: 'politica',
    archiveRef: 'FONTE ES-03 · MADRID, 1901 (BILANCIO DEL ’98)',
    excerpt:
      '«Non abbiamo in Spagna un governo rappresentativo, ma un’oligarchia servita da caciques locali che distribuiscono favori, tasse e seggi parlamentari. Finché non daremo scuola e dispensa — istruzione moderna al popolo e acqua ai campi assetati — nessuna riforma di carta salverà la nazione dopo il 1898.»',
    contextNote:
      'Sintesi emblematica del movimento regeneracionista all’indomani del Desastre del ’98: la denuncia del sistema clientelare di Cánovas e Sagasta diventa programma di modernizzazione educativa e agraria.',
    guidingQuestions: [
      'Che cosa intende Costa con il celebre binomio "escuela y despensa" (scuola e dispensa)?',
      'Perché questa diagnosi fotografa il fallimento della modernizzazione spagnola rispetto al modello britannico?',
    ],
  },
];

export const HISTORICAL_INDICATORS: HistoricalIndicator[] = [
  {
    id: 'railways',
    title: 'Estensione della rete ferroviaria',
    unit: 'km',
    description:
      'Confronto tra l’infrastruttura ferroviaria britannica (già matura intorno al 1870) e il recupero spagnolo avviato dopo la legge del 1855.',
    methodologyNote:
      'Valori espressi in migliaia di chilometri approssimati sulla base delle serie storiche di B. R. Mitchell (European Historical Statistics) e A. Carreras & X. Tafunell.',
    points: [
      { year: 1850, uk: 9800, spagna: 28 },
      { year: 1860, uk: 14600, spagna: 1916 },
      { year: 1870, uk: 21500, spagna: 5475 },
      { year: 1880, uk: 25000, spagna: 7480 },
      { year: 1890, uk: 27800, spagna: 9980 },
      { year: 1900, uk: 30000, spagna: 13200 },
    ],
  },
  {
    id: 'literacy',
    title: 'Tasso di alfabetizzazione adulta',
    unit: '%',
    description:
      'Quota stimata della popolazione adulta capace di leggere e scrivere, riflesso diretto dell’investimento scolastico pubblico dopo il 1870.',
    methodologyNote:
      'Stime storiche comparate basate sui registri matrimoniali britannici e sui censimenti demografici spagnoli (1860, 1877, 1887, 1900).',
    points: [
      { year: 1850, uk: 62, spagna: 22 },
      { year: 1860, uk: 69, spagna: 25 },
      { year: 1870, uk: 76, spagna: 28 },
      { year: 1880, uk: 84, spagna: 33 },
      { year: 1890, uk: 91, spagna: 39 },
      { year: 1900, uk: 96, spagna: 44 },
    ],
  },
  {
    id: 'urbanization',
    title: 'Popolazione urbana (città > 10.000 ab.)',
    unit: '%',
    description:
      'Il Regno Unito supera il 50% di popolazione urbana già alla metà dell’Ottocento; la Spagna resta prevalentemente rurale fino al Novecento.',
    methodologyNote:
      'Indicatori comparati secondo le serie storiche demografiche europee di Paul Bairoch e censimenti nazionali decennali.',
    points: [
      { year: 1850, uk: 48, spagna: 16 },
      { year: 1860, uk: 55, spagna: 19 },
      { year: 1870, uk: 61, spagna: 21 },
      { year: 1880, uk: 67, spagna: 24 },
      { year: 1890, uk: 72, spagna: 27 },
      { year: 1900, uk: 77, spagna: 32 },
    ],
  },
  {
    id: 'gdp-index',
    title: 'Indice di produzione e reddito pro capite (UK 1850 = 100)',
    unit: 'indice',
    description:
      'Andamento relativo della ricchezza pro capite normalizzato rispetto al livello britannico del 1850 per leggere l’ampiezza del divario.',
    methodologyNote:
      'Elaborazione didattica normalizzata (Regno Unito 1850 = 100) a partire dalle serie Maddison Project in dollari internazionali costanti.',
    points: [
      { year: 1850, uk: 100, spagna: 46 },
      { year: 1860, uk: 116, spagna: 50 },
      { year: 1870, uk: 137, spagna: 52 },
      { year: 1880, uk: 150, spagna: 65 },
      { year: 1890, uk: 172, spagna: 70 },
      { year: 1900, uk: 193, spagna: 77 },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    axis: 'politica',
    question:
      'Quale meccanismo caratterizzava il funzionamento elettorale della Restaurazione spagnola ideata da Cánovas del Castillo (1876)?',
    options: [
      'Il turno pacífico tra Conservatori e Liberali sostenuto dal controllo dei caciques locali',
      'L’elezione diretta del Capo dello Stato a suffragio universale ogni quattro anni',
      'La presenza di un governo militare permanente presieduto dal re Alfonso XII',
      'Un sistema proporzionale puro con forte rappresentanza dei partiti operai',
    ],
    correctIndex: 0,
    explanation:
      'Il sistema canovista garantiva l’alternanza pacifica (turno pacífico) tra il Partito Conservatore di Cánovas e il Partito Liberale di Sagasta mediante accordi preliminari e manipolazione locale del voto (caciquismo).',
  },
  {
    id: 'q2',
    axis: 'politica',
    question:
      'Quale importante svolta elettorale fu approvata nel Regno Unito dal governo conservatore di Derby e Disraeli nel 1867?',
    options: [
      'L’introduzione del suffragio femminile amministrativo e politico nazionale',
      'Il Second Reform Act, che estese il voto agli operai specializzati delle città',
      'L’istituzione di un Parlamento autonomo per l’Irlanda a Dublino',
      'L’abolizione della Camera dei Lord',
    ],
    correctIndex: 1,
    explanation:
      'Con il Second Reform Act (1867), i conservatori di Disraeli raddoppiarono quasi il corpo elettorale maschile includendo gli operai qualificati dei centri urbani.',
  },
  {
    id: 'q3',
    axis: 'politica',
    question:
      'Che cosa provocò la scissione del Partito Liberale britannico guidato da William Ewart Gladstone nel 1886?',
    options: [
      'Il rifiuto di acquistare azioni del Canale di Suez',
      'La proposta di concedere l’Home Rule (autogoverno parlamentare) all’Irlanda',
      'La dichiarazione di guerra contro la Spagna per Gibilterra',
      'L’abolizione delle Corn Laws sul grano importato',
    ],
    correctIndex: 1,
    explanation:
      'Il primo disegno di legge sull’Home Rule irlandese spaccò i liberali: l’ala unionista di Joseph Chamberlain si alleò con i conservatori, aprendo una lunga fase di governo conservatore.',
  },
  {
    id: 'q4',
    axis: 'politica',
    question:
      'Quali territori perse definitivamente la Spagna in seguito al Trattato di Parigi del 1898 ("El Desastre")?',
    options: [
      'Marocco settentrionale, Isole Canarie e Guinea Equatoriale',
      'Cuba, Porto Rico, Filippine e Guam',
      'Messico, Perù e Filippine',
      'Cuba, Argentina e Sahara Occidentale',
    ],
    correctIndex: 1,
    explanation:
      'Con la sconfitta nella guerra ispano-americana del 1898, Madrid perse gli ultimi resti del suo impero oltremare nelle Antille e nel Pacifico (Cuba, Porto Rico, Filippine e Guam).',
  },
  {
    id: 'q5',
    axis: 'economia',
    question:
      'In quali aree della Spagna si concentrò principalmente la prima industrializzazione moderna nella seconda metà dell’Ottocento?',
    options: [
      'In Estremadura e Castiglia La Mancia, grazie alla meccanizzazione agricola',
      'In Catalogna (settore tessile) e nei Paesi Baschi (siderurgia e miniere di ferro)',
      'Esclusivamente attorno a Madrid e Siviglia per iniziativa statale',
      'In Galizia grazie all’industria chimica pesante',
    ],
    correctIndex: 1,
    explanation:
      'Lo sviluppo industriale spagnolo fu fortemente localizzato: il tessile cotoniero in Catalogna e la siderurgia in Biscaglia, mentre l’interno e il Sud restarono dominati dall’agricoltura latifondista.',
  },
  {
    id: 'q6',
    axis: 'economia',
    question:
      'Come reagì l’economia britannica alla cosiddetta "Grande Depressione" dei prezzi del 1873–1896?',
    options: [
      'Chiudendo le frontiere con dazi protezionistici superiori a quelli spagnoli',
      'Mantenendo il libero scambio e rafforzando il ruolo finanziario della City e i servizi marittimi',
      'Abbandonando il Gold Standard e svalutando la sterlina',
      'Nazionalizzando l’intera rete ferroviaria nel 1875',
    ],
    correctIndex: 1,
    explanation:
      'Pur perdendo terreno industriale relativo contro USA e Germania, il Regno Unito conservò il libero scambio e compensò la bilancia commerciale attraverso gli investimenti esteri, le banche della City e la marina mercantile.',
  },
  {
    id: 'q7',
    axis: 'economia',
    question:
      'Quale fu il duplice effetto della Ley General de Ferrocarriles e della Desamortización di Madoz (1855) in Spagna?',
    options: [
      'Realizzarono una riforma agraria egualitaria distribuendo terre ai braccianti',
      'Accelerarono la costruzione ferroviaria con capitali esteri ma concentrarono ulteriormente la proprietà fondiaria',
      'Impedirono ogni investimento francese o britannico in Spagna',
      'Eliminano il debito pubblico spagnolo nel giro di cinque anni',
    ],
    correctIndex: 1,
    explanation:
      'Le leggi del 1855 modernizzarono le comunicazioni attirando capitali stranieri (soprattutto francesi), ma la vendita dei beni comunali privò molti piccoli contadini delle terre collettive e rafforzò l’oligarchia terriera.',
  },
  {
    id: 'q8',
    axis: 'cultura',
    question:
      'Che cosa accomuna idealmente il movimento inglese Arts & Crafts (William Morris) e il Modernisme catalano (Antoni Gaudí, Domènech i Montaner)?',
    options: [
      'Il rifiuto assoluto dell’uso di materiali metallici in architettura',
      'La valorizzazione del lavoro artigianale, dei motivi naturali e della qualità estetica contro la produzione anonima di massa',
      'L’adesione esclusiva allo stile neoclassico imperiale romano',
      'La produzione di manifesti politici a favore della monarchia assoluta',
    ],
    correctIndex: 1,
    explanation:
      'Sia l’Arts & Crafts britannico sia il Modernisme catalano riscoprirono le arti decorative, il ferro battuto, il vetro e le forme organiche, trasformando l’artigianato in linguaggio moderno.',
  },
  {
    id: 'q9',
    axis: 'cultura',
    question:
      'Quali autori rappresentano rispettivamente i vertici del romanzo realista critico in Spagna e della narrativa critica di fine secolo nel Regno Unito?',
    options: [
      'Benito Pérez Galdós e Leopoldo Alas "Clarín" in Spagna; Charles Dickens, George Eliot e Thomas Hardy nel Regno Unito',
      'Miguel de Unamuno e Lorca in Spagna; John Milton e Byron nel Regno Unito',
      'Góngora e Quevedo in Spagna; William Morris e Kipling nel Regno Unito',
      'Joaquín Costa e Cánovas in Spagna; Disraeli e Gladstone nel Regno Unito',
    ],
    correctIndex: 0,
    explanation:
      'Galdós (Fortunata y Jacinta) e Clarín (La Regenta) costruiscono l’equivalente spagnolo del grande realismo sociale europeo di Dickens, Eliot e del tardo Hardy.',
  },
  {
    id: 'q10',
    axis: 'societa',
    question:
      'Quale legge diede il primo impulso organico all’istruzione elementare pubblica in Inghilterra e Galles?',
    options: [
      'La Legge Moyano del 1857',
      'Il Forster’s Education Act del 1870',
      'Il Trade Union Act del 1871',
      'Il Married Women’s Property Act del 1882',
    ],
    correctIndex: 1,
    explanation:
      'Approvato dal primo governo Gladstone nel 1870, il Forster’s Education Act istituì gli School Boards pubblici, portando in trent’anni l’alfabetizzazione britannica oltre il 95%.',
  },
  {
    id: 'q11',
    axis: 'societa',
    question:
      'Come si differenziò il movimento operaio spagnolo rispetto a quello britannico tra il 1870 e il 1900?',
    options: [
      'In Spagna fu vietata qualsiasi associazione fino al 1950',
      'In Spagna convivevano un socialismo marxista ancora minoritario (PSOE, 1879) e un forte movimento anarchico in Catalogna e Andalusia, mentre nel Regno Unito prevalsero Trade Unions legali e riformismo parlamentare',
      'Nel Regno Unito prevalse l’anarchismo rurale mentre in Spagna le Trade Unions ottennero la maggioranza in Parlamento nel 1888',
      'Non vi furono scioperi né organizzazioni sindacali nel Regno Unito fino al 1914',
    ],
    correctIndex: 1,
    explanation:
      'La forte esclusione politica della Restaurazione e il peso dei braccianti senza terra favorirono in Spagna il radicamento dell’anarchismo accanto al PSOE, al contrario dell’integrazione sindacale e laburista britannica.',
  },
  {
    id: 'q12',
    axis: 'societa',
    question:
      'Quale novità rappresenta la nascita della Fabian Society (1884) e poi del Labour Representation Committee (1900) nel Regno Unito?',
    options: [
      'L’adozione di un programma di insurrezione armata immediata',
      'La convergenza tra intellettuali riformisti e sindacati per costruire un partito politico dei lavoratori in Parlamento',
      'La difesa del laissez-faire economico assoluto senza intervento statale',
      'L’opposizione a ogni ampliamento del diritto di voto',
    ],
    correctIndex: 1,
    explanation:
      'Fabiani e Trade Unions diedero vita a un socialismo gradualista e costituzionale, gettando le basi del Partito Laburista britannico.',
  },
];
