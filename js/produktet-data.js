/* =========================================================
   MOBILERIA LEANDRA — Të dhënat e produkteve
   Një varg (array) me objekte. Faqet e katalogut, kategorive,
   detajeve dhe favoriteve i lexojnë produktet nga këtu.
   ========================================================= */

const KATEGORITE = {
  'kuzhina':       { emri: 'Kuzhina',               faqja: 'kuzhinat.html' },
  'dhoma-gjumi':   { emri: 'Dhoma gjumi',           faqja: 'dhomat-gjumit.html' },
  'dhoma-ndenjes': { emri: 'Dhoma ndenjes & interier', faqja: 'dhoma-ndenjes.html' }
};

const PRODUKTET = [
  {
    id: 1, emri: 'Kuzhinë moderne antracit', kat: 'kuzhina', img: 'img/kuzhina-antracit.jpg',
    materiali: 'MDF i llakuar mat, pllakë kuarci', ngjyra: 'Antracit / i zi',
    pershkrimi: 'Kuzhinë në formë L me vitrina të ndriçuara, sipërfaqe pune të errët dhe elektroshtëpiake të integruara. Ideale për hapësira moderne që kërkojnë elegancë dhe funksionalitet.',
    vecorite: ['Ndriçim LED nën dollapë', 'Vitrina me xham të tymosur', 'Mbyllje e butë (soft-close)', 'Elektroshtëpiake të integruara'],
    eRe: true
  },
  {
    id: 2, emri: 'Kuzhinë me ishull të zi', kat: 'kuzhina', img: 'img/kuzhina-ishull-zeze.jpg',
    materiali: 'Laminat premium, mermer artificial', ngjyra: 'E zezë / portokalli',
    pershkrimi: 'Kuzhinë e madhe me ishull qendror që shërben edhe si tavolinë ngrënieje. Detajet në ngjyrë portokalli i japin karakter hapësirës.',
    vecorite: ['Ishull qendror me ulëse', 'Kolona për furrë dhe mikrovalë', 'Panel mermeri mbi sipërfaqe', 'Doreza të fshehura'],
    eRe: false
  },
  {
    id: 3, emri: 'Kuzhinë e zezë mat', kat: 'kuzhina', img: 'img/kuzhina-zeze.jpg',
    materiali: 'MDF mat, dru natyral', ngjyra: 'E zezë / dru',
    pershkrimi: 'Kombinim i ngjyrës së zezë mat me raftet prej druri natyral. Dizajn minimal me ndriçim të ngrohtë.',
    vecorite: ['Rafte druri të hapura', 'Ndriçim i ngrohtë LED', 'Sipërfaqe rezistente ndaj gërvishtjeve'],
    eRe: true
  },
  {
    id: 4, emri: 'Kuzhinë e bardhë në L', kat: 'kuzhina', img: 'img/kuzhina-bardhe.jpg',
    materiali: 'Akrilik me shkëlqim të lartë', ngjyra: 'E bardhë / gri',
    pershkrimi: 'Kuzhinë e bardhë me shkëlqim, e kombinuar me sipërfaqe gri. Hapësira duket më e madhe dhe më e ndritshme.',
    vecorite: ['Front akrilik me shkëlqim', 'Dollapë deri në tavan', 'Sipërfaqe pune gri'],
    eRe: false
  },
  {
    id: 5, emri: 'Kuzhinë me ishull të bardhë', kat: 'kuzhina', img: 'img/kuzhina-ishull.jpg',
    materiali: 'Akrilik, kompakt laminat', ngjyra: 'E bardhë / gri e errët',
    pershkrimi: 'Kuzhinë me ishull, ulëse bari dhe frigorifer side-by-side të integruar në kolonat anësore.',
    vecorite: ['Ishull me ulëse bari', 'Llamba varëse mbi ishull', 'Vend për frigorifer të madh'],
    eRe: false
  },
  {
    id: 6, emri: 'Kuzhinë jeshile pastel', kat: 'kuzhina', img: 'img/kuzhina-jeshile.jpg',
    materiali: 'MDF i llakuar, dru lisi', ngjyra: 'Jeshile pastel / lis',
    pershkrimi: 'Kuzhinë e drejtë në ngjyrë jeshile pastel me detaje druri lisi. Freski dhe qetësi për çdo shtëpi.',
    vecorite: ['Ngjyrë sipas katalogut RAL', 'Doreza profil alumini', 'Kolonë për furrë'],
    eRe: true
  },
  {
    id: 7, emri: 'Dhomë gjumi Oslo', kat: 'dhoma-gjumi', img: 'img/dhome-gjumi-oslo.jpg',
    materiali: 'Dru i ngurtë, tapiceri pëlhure', ngjyra: 'Arrë / bezhë',
    pershkrimi: 'Krevat dopio me kokë të tapicuar në stil kapitoné dhe komodina anësore. Stil klasik-modern.',
    vecorite: ['Kokë krevati e tapicuar', 'Këmbë prej druri të ngurtë', 'Komodina me sirtar'],
    eRe: false
  },
  {
    id: 8, emri: 'Dhomë gjumi e bardhë luksoze', kat: 'dhoma-gjumi', img: 'img/dhome-gjumi-bardhe.jpg',
    materiali: 'Akrilik, eko-lëkurë', ngjyra: 'E bardhë',
    pershkrimi: 'Garderobë e madhe me shkëlqim dhe krevat i tapicuar me eko-lëkurë. Luks dhe hapësirë e madhe ruajtjeje.',
    vecorite: ['Garderobë me 6 dyer', 'Doreza vertikale', 'Krevat me hapësirë ruajtjeje'],
    eRe: false
  },
  {
    id: 9, emri: 'Garderobë gri me rafte', kat: 'dhoma-gjumi', img: 'img/garderobe-gri.jpg',
    materiali: 'Laminat gri, dru lisi', ngjyra: 'Gri e errët / lis',
    pershkrimi: 'Garderobë e lartë me rafte të hapura prej druri. Përshtatet si për dhomë gjumi ashtu edhe për hyrje.',
    vecorite: ['Rafte të hapura dekorative', 'Dyer pa doreza (push-to-open)', 'Lartësi deri në tavan'],
    eRe: true
  },
  {
    id: 10, emri: 'Ulëse këndore gri', kat: 'dhoma-ndenjes', img: 'img/ulese-kende.jpg',
    materiali: 'Pëlhurë rezistente, dru', ngjyra: 'Gri',
    pershkrimi: 'Ulëse këndore e rehatshme me tavolinë qendrore prej druri dhe metali.',
    vecorite: ['Jastëkë dekorativë', 'Pëlhurë që pastrohet lehtë', 'Bazë prej druri'],
    eRe: false
  },
  {
    id: 11, emri: 'Set ulësesh gri', kat: 'dhoma-ndenjes', img: 'img/ulese-gri.jpg',
    materiali: 'Pëlhurë, dru arre', ngjyra: 'Gri e çelët',
    pershkrimi: 'Set me ulëse treshe dhe dyshe me bazë druri, i përshtatshëm për dhoma të mëdha ndenjeje.',
    vecorite: ['Ulëse 3+2', 'Bazë arre', 'Jastëkë të lëvizshëm'],
    eRe: false
  },
  {
    id: 12, emri: 'Ulëse me mur tullash', kat: 'dhoma-ndenjes', img: 'img/ulese-tulla.jpg',
    materiali: 'Pëlhurë, metal', ngjyra: 'Gri / e verdhë',
    pershkrimi: 'Ulëse këndore e kombinuar me kolltuk në ngjyrë të verdhë dhe tavolinë qelqi.',
    vecorite: ['Kolltuk shtesë', 'Tavolinë me qelq', 'Stil industrial'],
    eRe: true
  },
  {
    id: 13, emri: 'Panel druri dekorativ', kat: 'dhoma-ndenjes', img: 'img/interier-panel-druri.jpg',
    materiali: 'Dru arre, MDF', ngjyra: 'Arrë',
    pershkrimi: 'Panel muri prej druri me prerje gjeometrike dhe ndriçim, që i jep jetë dhomës së ndenjes.',
    vecorite: ['Prerje gjeometrike', 'Ndriçim i integruar', 'Montim në mur'],
    eRe: false
  },
  {
    id: 14, emri: 'Hyrje me panel LED', kat: 'dhoma-ndenjes', img: 'img/hyrja-panel.jpg',
    materiali: 'MDF, dru, LED', ngjyra: 'Bezhë / dru',
    pershkrimi: 'Zgjidhje për korridor me panel druri vertikal, raft lundrues dhe ndriçim LED.',
    vecorite: ['Raft lundrues', 'Lamela druri vertikale', 'Shirit LED'],
    eRe: false
  },
  {
    id: 15, emri: 'Tavolinë ngrënieje arre', kat: 'dhoma-ndenjes', img: 'img/tavolina-ngrenie.jpg',
    materiali: 'Dru arre i ngurtë', ngjyra: 'Arrë e errët',
    pershkrimi: 'Tavolinë ngrënieje për 6 persona me karrige të tapicuara. E fortë dhe elegante.',
    vecorite: ['6 karrige të tapicuara', 'Dru i ngurtë', 'Përmasa sipas porosisë'],
    eRe: false
  }
];
