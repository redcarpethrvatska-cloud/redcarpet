import { serviceDetails } from './serviceDetails.js';

const project = (slug, label, detail) => ({ project: slug, label, detail });
const chair = serviceDetails['ciscenje-tapeciranih-stolica'].projects;
const chairPhoto = (index, label, detail) => {
  const [slug, filename, alt, , width, height] = chair[index];
  return { src: '/media/izvedeni-radovi/' + slug + '/' + filename, alt, width, height, project: slug, label, detail };
};
const mattress = serviceDetails['ciscenje-madraca-za-ustanove'];
const impregnation = serviceDetails['impregnacija-tekstila'];
const mattressPhoto = (index) => ({ ...mattress.photos[index], label: mattress.photos[index].caption });
const partnerPhoto = (src, alt, width, height, label, detail) => ({ src: '/media/kooperanti/' + src, alt, width, height, label, detail });
const hotel430 = project('dubinsko-ciscenje-tepisona-hotel-zagreb-430-m2', '430 m² hotelskih tepisona u Zagrebu', 'Čišćenje hodnika i komunikacijskih površina na jednoj hotelskoj etaži.');
const hotel500 = project('dubinsko-ciscenje-tepisona-konferencijske-dvorane-hotel-zagreb', '500 m² konferencijskih dvorana u Zagrebu', 'Dvije dvorane i pripadajući hodnici, približno 500 m².');
const hotel80 = project('kemijsko-ciscenje-tepisona-hotel-80-soba', 'Hotel s približno 80 soba', 'Čišćenje tepisona u sobama i hodnicima u četiri dana, u sklopu pripreme za kategorizaciju.');
const office400 = project('dubinsko-ciscenje-tepisona-poslovna-zgrada-istra', '400 m² poslovne zgrade u Istri', 'Uredi i hodnici na dva kata; radovi dokumentirani fotografijama i videom.');
const officeZagreb = partnerPhoto('ciscenje-tepisona-hodnik.webp', 'Radnik s opremom za dubinsko čišćenje tepisona u hodniku poslovne zgrade u Zagrebu', 560, 1200, 'Poslovna zgrada u Zagrebu', 'Čišćenje uredskih tepisona na dva kata poslovne zgrade.');
const conference550 = chairPhoto(3, '550 konferencijskih stolica u Opatiji', 'Čišćenje i zaštitna impregnacija tapeciranih sjedala.');
const restaurant300 = chairPhoto(1, '300 stolica i 30 m separea', 'Dubinsko čišćenje namještaja u hotelskom restoranu.');
const lobby = chairPhoto(0, 'Stolice u hotelskom predvorju', 'Čišćenje i impregnacija prikladnih tekstilnih presvlaka.');

const restaurantCarpets = project('dubinsko-ciscenje-tepisona-hotelski-restoran', 'Tepison u hotelskom restoranu', 'Dubinsko čišćenje podnih tekstilnih površina u prostoru za goste.');
const restaurantSeating = {
  ...project('stolice-hotelski-restoran', '300 stolica i 30 m separea', 'Organizirana izvedba dubinskog čišćenja tapeciranog namještaja u hotelskom restoranu.'),
  src:'/media/izvedeni-radovi/stolice-hotelski-restoran/stolice-hotelski-restoran-06.webp',
  alt:'Oprema Red Carpeta i redovi tapeciranih stolica u hotelskom restoranu tijekom čišćenja', width:1200, height:1600
};
const conferenceLovran = project('dubinsko-ciscenje-tepisona-hotelska-konferencijska-dvorana-hodnici', '300 m² konferencijske dvorane i hodnika u Lovranu', 'Pranje tepisona u dvorani i pripadajućim komunikacijskim površinama.');
const conferenceSeats = project('stolice-konferencijski-centar', '550 konferencijskih stolica i podovi', 'Stvaran primjer organizacije rada na velikoj količini tapeciranih sjedala.');
const auditoriumPhoto = (file, width, height, alt, label, detail) => ({ src:'/media/b2b/dvorane/' + file, width, height, alt, label, detail });
const auditorium = auditoriumPhoto('dvorana-ciscenje-tepisona.webp',1600,886,'Oprema za dubinsko čišćenje tepisona u dvorani s crvenim fiksnim tapeciranim sjedalima','Dvorana s fiksnim sjedalima','Stvarna fotografija radova u dvorani. Nije označena kao kino ili kazalište.');
const auditoriumWide = auditoriumPhoto('dvorana-fiksna-sjedala.webp',1600,747,'Redovi crvenih tapeciranih sjedala i prolazi s tepisonom u velikoj dvorani','Sjedala i prolazi u dvorani','Primjer tekstilnih površina usporedivih s gledalištima.');
const auditoriumEquipment = auditoriumPhoto('dvorana-ekstrakcijska-oprema.webp',747,1600,'Red Carpet ekstrakcijski stroj uz fiksno tapecirano sjedalo','Oprema uz fiksna sjedala','Prikaz radne opreme uz pristup sjedalima.');
const auditoriumStairs = auditoriumPhoto('dvorana-tepison-stepenice.webp',747,1600,'Crveni tepison uz tapecirana sjedala i stepenice dvorane','Stepenice i prolazi','Primjer obložene komunikacijske površine u dvorani.');
const cabinMethod = { src:'/images/profesionalno-ciscenje-tepisona-hotelska-soba-960.webp', width:960, height:540, alt:'Radnik Red Carpeta čisti ugrađeni tepison uz namještaj u hotelskoj sobi', label:'Primjer čišćenja tekstila u hotelskoj sobi', detail:'Stvarni hotelski projekt; prikaz pristupa manjoj tekstilnoj površini, a ne rada na plovilu.' };

const links = {
  carpets: ['Dubinsko čišćenje i pranje tepisona', '/dubinsko-ciscenje-tepisona/'],
  zagreb: ['Pranje tepisona u Zagrebu', '/dubinsko-ciscenje-tepisona-zagreb/'],
  chairs: ['Dubinsko čišćenje tapeciranih stolica', '/ciscenje-tapeciranih-stolica/'],
  mattresses: ['Čišćenje madraca za hotele i ustanove', '/ciscenje-madraca-za-ustanove/'],
  protect: ['Impregnacija i zaštita tekstila', '/impregnacija-tekstila/'],
  hotels: ['Dubinsko čišćenje hotelskih tekstilnih površina', '/ciscenje-hotela/'],
  care: ['Čišćenje tekstila u domovima za starije', '/ciscenje-domova-za-starije/'],
  schools: ['Čišćenje tekstila u vrtićima i školama', '/ciscenje-vrtica-i-skola/'],
  offices: ['Pranje uredskih tepisona i čišćenje namještaja', '/ciscenje-poslovnih-prostora/'],
  restaurants: ['Dubinsko čišćenje restorana i kafića', '/ciscenje-restorana-i-kafica/'],
  conferences: ['Čišćenje kongresnih i konferencijskih dvorana', '/ciscenje-konferencijskih-dvorana/'],
  cinemas: ['Čišćenje tapeciranih sjedala u kinima i kazalištima', '/ciscenje-kina-i-kazalista/'],
  vessels: ['Dubinsko čišćenje tekstila na brodovima i jahtama', '/ciscenje-brodova-i-jahti/'],
  partners: ['Kooperantska suradnja za servise čišćenja', '/suradnja-s-kooperantima/'],
};
const advice = {
  season:'dubinsko-ciscenje-hotelskih-tepisona-prije-sezone',
  drying:'koliko-traje-susenje-nakon-dubinskog-pranja',
  furniture:'znakovi-za-dubinsko-ciscenje-tapeciranog-namjestaja',
  prepare:'kako-pripremiti-poslovni-prostor-za-dubinsko-ciscenje',
  regular:'ugovorno-ciscenje-tepisona-poslovne-zgrade',
  price:'cijena-dubinskog-ciscenja-tepisona-po-m2-poslovni-objekti',
  contractor:'kako-odabrati-izvodaca-ciscenja-hotelskih-tepisona',
  conference:'profesionalno-ciscenje-konferencijskih-dvorana',
  chairs:'ciscenje-300-tapeciranih-stolica-hoteli-restorani',
};
const regions = 'Veće B2B projekte dogovaramo diljem Hrvatske, uključujući Zagreb, Istru, Kvarner i Dalmaciju. Termin, dolazak i organizaciju potvrđujemo prema opsegu posla.';
const noGuarantee = 'Potpuno uklanjanje svih mrlja ne možemo jamčiti. Rezultat ovisi o vrsti i starosti mrlje, vlaknima, prethodnim tretmanima i stanju materijala.';

export const b2bPages = {
  'ciscenje-hotela': {
    naturalPhotos:true,
    title: 'Dubinsko čišćenje tepisona i namještaja u hotelima',
    seoTitle: 'Dubinsko čišćenje hotela – tepisoni i namještaj',
    description: 'Dubinsko čišćenje hotelskih tepisona, stolica, fotelja i madraca u Zagrebu i diljem Hrvatske. Radovi po etažama, prije sezone ili izvan rada objekta.',
    audience: 'Hoteli, resorti i hotelske grupacije',
    intro: 'Red Carpet profesionalno dubinski čisti tepisone, tapecirani namještaj i veće količine madraca u hotelima i resortima. Organiziramo radove prema popunjenosti hotela, rasporedu događanja i vremenu potrebnom za sušenje, u Zagrebu i diljem Hrvatske.',
    hero: hotel430, gallery: [hotel80, hotel500, restaurant300, lobby],
    galleryTitle: 'Dokumentirani radovi u hotelima',
    scope: [
      ['Hotelske sobe i hodnici', 'Najopterećenije zone često su hodnici, ulazi u sobe i prostor uz dizala. Pregledavamo vrstu ugrađenog tepisona, prometne zone, rubove i mrlje. Kada materijal dopušta primjenjujemo ekstrakcijsko čišćenje i ispiranje, uz unaprijed dogovorene uvjete sušenja.'],
      ['Lobi, recepcija i hotelski restorani', 'U prostoru koji gosti stalno koriste važno je dogovoriti redoslijed čišćenja. Fotelje, sofe, stolice, separee i prikladne tekstilne podne obloge obrađujemo prema materijalu, izvan najprometnijih termina.'],
      ['Konferencijske dvorane i veće količine stolica', 'Kod konferencija i banketa planiramo čišćenje tepisona i tapeciranih sjedala prema rasporedu događanja. Broj stolica, modeli presvlaka i kvadratura evidentiraju se odvojeno kako bi ponuda imala jasan opseg.'],
      ['Madraci u smještajnim jedinicama', 'Veći broj madraca čistimo u dogovorenim skupinama soba. Procjenjujemo presvlaku, stanje, pristup i koje su strane dostupne. Madraci se ne vraćaju u uporabu dok se potpuno ne osuše.'],
    ],
    planningTitle: 'Radovi uz hotelsko poslovanje',
    planning: [
      ['Dogovor s housekeepingom', 'Prije ponude definiramo dostupne sobe, katove, hodnike, dvorane i termine koji odgovaraju rasporedu hotela.'],
      ['Procjena tekstila', 'Pregledavamo materijal, vidljiva oštećenja, mrlje, mjesta s izraženim prometom i mogućnost ventilacije.'],
      ['Etapna izvedba', 'Po potrebi radimo po katovima ili zonama, noću ili vikendom prema dogovoru, bez zatvaranja svih prostora istovremeno.'],
      ['Povratak prostora u uporabu', 'S odgovornom osobom dogovaramo provjeru izvedenog opsega i kada se očišćeni prostori mogu ponovno koristiti.'],
    ],
    pricingTitle: 'Cijena dubinskog čišćenja hotela',
    pricing: 'Za hotel izrađujemo ponudu prema kvadraturi tepisona, broju komada namještaja i madraca, stanju materijala, pristupu, lokaciji i terminu. Veće površine i količine možemo obuhvatiti u zajedničkoj ponudi. Za procjenu pripremite popis po zonama i fotografije reprezentativnih površina.',
    faq: [
      ['Radite li tijekom hotelske sezone?', 'Da, ako možemo dogovoriti dostupne zone i odgovarajuće vrijeme za sušenje. Za veći zahvat često je praktičan termin prije sezone ili pri nižoj popunjenosti.'],
      ['Možete li raditi noću ili vikendom?', 'Da, ovisno o opsegu i raspoloživosti tima. Raspored potvrđujemo prije izvedbe.'],
      ['Čistite li i hotelske stolice i madrace?', 'Da, za veće količine. Ponudu razdvajamo prema vrsti presvlake, dimenzijama i broju komada.'],
      ['Koliko traje sušenje tepisona?', 'Ovisi o materijalu, metodi, ventilaciji i temperaturi. Potrebno vrijeme dogovaramo prije ponovne uporabe zone.'],
      ['Mogu li se ukloniti sve mrlje?', noGuarantee],
      ['Radite li redovito održavanje za hotelske grupacije?', 'Možemo dogovoriti pojedinačne projekte ili plan periodičnog čišćenja za više objekata, prema opsegu i terminima.'],
    ], related: [links.carpets, links.chairs, links.mattresses, links.protect, links.restaurants, links.conferences, links.zagreb], advice:[advice.season, advice.contractor, advice.conference],
    inquiry: 'Pošaljite naziv hotela, lokaciju, kvadraturu po etažama, broj komada i termine kada su prostori dostupni.'
  },
  'ciscenje-domova-za-starije': {
    naturalPhotos:true,
    title: 'Dubinsko čišćenje namještaja i madraca u domovima za starije',
    seoTitle: 'Čišćenje namještaja u domovima za starije',
    description: 'Organizirano čišćenje fotelja, stolica, madraca i tepisona za domove za starije. Veće količine, etapni raspored i individualna B2B ponuda.',
    audience: 'Domovi za starije i smještajne ustanove',
    intro: 'Red Carpet izvodi dubinsko čišćenje veće količine tapeciranog namještaja, madraca i tepisona za domove za starije. Planiranje prilagođavamo radu ustanove, dostupnosti prostorija i mogućnostima sigurnog sušenja tekstila.',
    hero: { ...mattressPhoto(0), detail:'Primjer opreme i madraca u hotelskom objektu; nije fotografija doma za starije.' },
    gallery: [ { ...lobby, detail:'Primjer čišćenja tekstilnih presvlaka u hotelskom predvorju.' }, { ...mattressPhoto(1), detail:'Primjer madraca iz hotelskog objekta.' }, { ...office400, detail:'Primjer organizacije čišćenja veće tekstilne površine u poslovnoj zgradi.' } ],
    galleryTitle:'Primjeri izvedbe na usporedivim tekstilnim površinama',
    galleryNote:'Fotografije su iz stvarnih Red Carpet projekata u hotelima i poslovnim objektima; ne predstavljaju reference iz domova za starije.',
    scope: [
      ['Fotelje i stolice u zajedničkim prostorijama', 'Sjedalice, nasloni i rukonasloni zahtijevaju procjenu materijala i načina svakodnevnog korištenja. Čišćenje možemo rasporediti u manjim skupinama kako bi dio namještaja ostao dostupan korisnicima.'],
      ['Madraci i tekstilne presvlake u sobama', 'Prije rada dogovaramo količinu, dimenzije, dostupne strane i upute proizvođača. Ustanova planira rezervni ležaj ili drugi termin ako se madrac neće moći potpuno osušiti prije ponovne uporabe.'],
      ['Tepisoni i zajedničke komunikacije', 'Ako objekt ima ugrađene tepisone, radove planiramo po dostupnim prostorima. Posebno je važno unaprijed dogovoriti obilazak prolaza i pristup opremi, bez stvaranja prepreka u prometnim zonama.'],
    ],
    planningTitle:'Planiranje radova u aktivnoj ustanovi',
    planning: [
      ['Inventar po prostorijama', 'Odgovorna osoba priprema popis komada, materijala, kvadraturu i fotografije tipičnih površina.'],
      ['Dostupnost i uvjeti', 'Dogovaramo kada korisnici ne borave u zoni čišćenja, gdje se može pristupiti vodi i struji te kakva je ventilacija.'],
      ['Odabir metode', 'Postupak biramo prema deklaraciji i stanju materijala; ekstrakciju koristimo samo na prikladnim presvlakama.'],
      ['Sušenje i predaja', 'Očišćene površine vraćaju se u uporabu tek nakon odgovarajućeg sušenja. Dubinsko čišćenje ne zamjenjuje propisane postupke dezinfekcije ustanove.'],
    ],
    pricingTitle:'Ponuda za čišćenje namještaja i madraca u ustanovama',
    pricing:'Obračun ovisi o broju, veličini i vrsti komada, broju površina, zaprljanosti, kvadraturi tepisona i broju potrebnih termina. Popis po sobama i zajedničkim prostorima omogućuje precizniju ponudu i planiranje radnih zona.',
    faq:[
      ['Možete li raditi dok ustanova normalno radi?', 'Da, ako odgovorna osoba može osigurati privremeno slobodne zone i vrijeme za sušenje. Raspored se dogovara prema potrebama korisnika.'],
      ['Čistite li više madraca istodobno?', 'Opseg po etapi ovisi o dostupnosti soba, materijalu madraca i mogućnostima sušenja.'],
      ['Je li dubinsko čišćenje isto što i dezinfekcija?', 'Ne. Radi se o uklanjanju nečistoća iz prikladnih tekstilnih materijala. Ustanova nastavlja provoditi vlastite higijenske i dezinfekcijske protokole.'],
      ['Kada se namještaj može ponovno koristiti?', 'Nakon potpunog sušenja, prema postupku, ventilaciji i uvjetima prostora.'],
      ['Možete li ukloniti sve mrlje?', noGuarantee],
      ['Radite li izvan Kvarnera?', regions],
    ], related:[links.mattresses, links.chairs, links.carpets, links.protect], advice:[advice.furniture, advice.drying, advice.prepare],
    inquiry:'Pošaljite lokaciju ustanove, broj fotelja, stolica i madraca, kvadraturu tepisona te okvirno dostupne termine.'
  },
  'ciscenje-vrtica-i-skola': {
    naturalPhotos:true,
    title:'Dubinsko čišćenje tekstila u vrtićima i školama',
    seoTitle:'Dubinsko čišćenje tepisona u vrtićima i školama',
    description:'Čišćenje tepisona, tapeciranih klupa, stolica i prikladnih madraca za vrtiće i škole. Radovi izvan boravka djece i učenika, prema dogovoru.',
    audience:'Vrtići, škole i obrazovne ustanove',
    intro:'Profesionalno dubinsko čišćenje ugrađenih tepisona, tapeciranih stolica, klupa i prikladnih tekstilnih madraca namijenjeno je obrazovnim ustanovama. Opseg i termin dogovaramo tako da se čišćenje i sušenje mogu provesti izvan boravka djece i učenika.',
    hero:{ ...conference550, detail:'Primjer većeg broja tapeciranih sjedala u konferencijskoj dvorani, ne u školi.' },
    gallery:[{ ...office400, detail:'Primjer strojne obrade veće površine tepisona u poslovnoj zgradi.' }, { ...restaurant300, detail:'Primjer čišćenja većih količina namještaja u hotelskom restoranu.' }, { ...mattressPhoto(0), detail:'Primjer opreme za čišćenje madraca iz hotelskog objekta.' }],
    galleryTitle:'Primjeri čišćenja većih količina tekstila',
    galleryNote:'Prikazani stvarni radovi Red Carpeta iz drugih poslovnih objekata pokazuju način rada i kapacitete; nisu reference iz vrtića ili škola.',
    scope:[
      ['Tepisoni u igraonicama i učionicama', 'Procjenjujemo vrstu podne obloge, način ugradnje, vidljive mrlje i stanje podloge. Površine planiramo po prostorijama, a postupak prilagođavamo uputama za održavanje obloge.'],
      ['Tapecirane klupe, stolice i fotelje', 'Pregledavamo materijal presvlake i konstrukciju namještaja. Kod većih količina brojimo komade po modelu kako bi ustanova dobila jasan opseg i raspored čišćenja.'],
      ['Tekstilni madraci i podloge za odmor', 'Za prikladne materijale moguće je dogovoriti čišćenje većeg broja komada. Prije prihvaćanja posla provjeravamo oznake održavanja i uvjete u kojima se mogu potpuno osušiti.'],
    ],
    planningTitle:'Termini izvan boravka djece i učenika',
    planning:[
      ['Popis površina', 'Pošaljite broj komada, kvadrature, materijale i fotografije; navedite prostorije koje se mogu osloboditi.'],
      ['Raspored ustanove', 'Dogovaramo prozore tijekom praznika, vikenda ili izvan radnog vremena, prema opsegu i dostupnosti.'],
      ['Prilagođena obrada', 'Odabir postupka ovisi o materijalu i stanju. Ako materijal nije prikladan za mokru obradu, ne primjenjujemo je.'],
      ['Povratak opreme u uporabu', 'Namještaj i podne površine ostavljaju se da se osuše prije ponovnog boravka korisnika. Čišćenje ne zamjenjuje redovne higijenske protokole.'],
    ],
    pricingTitle:'Cijena čišćenja tekstila u obrazovnoj ustanovi',
    pricing:'Za ponudu su potrebni kvadratura ugrađenih tepisona, popis komada prema vrsti i dimenzijama, pristup prostorima, stanje materijala i željeni termin. Za veće ustanove možemo dogovoriti plan po učionicama, dvoranama ili odvojenim objektima.',
    faq:[
      ['Možete li doći tijekom školskih praznika?', 'Da, prema raspoloživosti i dogovorenom opsegu. Termin je najbolje planirati unaprijed.'],
      ['Radite li dok su djeca u prostoriji?', 'Ne planiramo obradu u zoni u kojoj se nalaze djeca. Pristup prostorijama i vrijeme sušenja usklađujemo s odgovornom osobom.'],
      ['Čistite li sve vrste podloga i madraca?', 'Ne nužno. Prvo provjeravamo materijal, upute proizvođača i prikladnost postupka.'],
      ['Je li potrebno premjestiti namještaj?', 'Dogovaramo koje površine trebaju biti slobodne i tko organizira pomicanje prije početka radova.'],
      ['Mogu li se ukloniti sve mrlje?', noGuarantee],
      ['Radite li s privatnim kućanstvima?', 'Ova ponuda namijenjena je ustanovama i poslovnim naručiteljima, a ne pojedinačnim kućnim narudžbama.'],
    ], related:[links.carpets, links.chairs, links.mattresses], advice:[advice.prepare, advice.drying, advice.furniture],
    inquiry:'Pošaljite naziv ustanove, lokaciju, kvadraturu ili broj komada te termine kada nema djece i učenika u prostoru.'
  },
  'ciscenje-poslovnih-prostora': {
    naturalPhotos:true,
    title:'Pranje uredskih tepisona i dubinsko čišćenje poslovnih prostora',
    seoTitle:'Pranje uredskih tepisona i čišćenje stolica',
    description:'Dubinsko čišćenje uredskih tepisona, stolica i fotelja za tvrtke, poslovne i upravne zgrade. Zagreb i Hrvatska. Termini izvan rada po dogovoru.',
    audience:'Uredi, upravne i poslovne zgrade',
    intro:'Specijalizirano pranje uredskih tepisona te dubinsko čišćenje većih količina uredskih i konferencijskih stolica. Za facility managere, upravitelje objekata i tvrtke organiziramo izvođenje po etažama ili zonama, izvan radnog vremena prema dogovoru.',
    hero:office400,
    gallery:[officeZagreb, hotel500, { ...conference550, detail:'Dokumentiran primjer organizacije čišćenja tapeciranih sjedala u konferencijskoj dvorani.' }],
    galleryTitle:'Poslovne površine i konferencijski prostori',
    galleryNote:'U upravnoj zgradi hotelskog lanca Red Carpet dokumentirao je čišćenje približno 800 m² tepisona na svim katovima; pogledajte projekt među poveznicama.',
    extraLinks:[['Čišćenje oko 800 m² tepisona u upravnoj zgradi', '/izvedeni-radovi/ciscenje-800-m2-tepisona-upravna-zgrada/']],
    scope:[
      ['Ugrađeni tepisoni u uredima i hodnicima', 'Uredi otvorenog tipa, radne sobe i komunikacije imaju različitu frekvenciju korištenja. Procjena uključuje dostupne kvadrature, vrstu tekstilne obloge, ostatke prethodnih tretmana i istrošene prometne zone.'],
      ['Uredske i konferencijske stolice', 'Čišćenje sjedala, naslona, fotelja i tapeciranih garnitura dogovaramo prema modelima i broju komada. Posebno provjeravamo koja vrsta presvlake dopušta ekstrakcijsku obradu.'],
      ['Recepcije i prostori za sastanke', 'U prostorima za klijente i sastanke urednost površina utječe na dojam o objektu. Raspored radova usklađujemo s korištenjem prostorija i pristupom namještaju.'],
      ['Planirano održavanje', 'Za poslovne zgrade s većim prometom možemo dogovoriti periodično dubinsko čišćenje ili zasebne zahvate na opterećenim zonama. To nije zamjena za svakodnevno održavanje ureda.'],
    ],
    planningTitle:'Manje prekida poslovanja',
    planning:[
      ['Popis etaža i komada', 'Definiramo kvadraturu po katovima, broj modela stolica, pristup prostorijama i stanje obloga.'],
      ['Dogovor s upraviteljem', 'Usklađujemo termin, dostupnost vode i struje, pristup opremi, mogućnost pomicanja namještaja i vrijeme sušenja.'],
      ['Čišćenje po zonama', 'Tepison obrađujemo prikladnim postupkom prema materijalu i stanju. Namještaj tretiramo zasebno.'],
      ['Ponovno korištenje', 'Odgovornoj osobi predajemo dogovorene očišćene zone uz upute o sušenju i održavanju.'],
    ],
    pricingTitle:'Cijena pranja uredskih tepisona po m²',
    pricing:'Ponuda za poslovne prostore ovisi o površini, vrsti i stanju tepisona, broju etaža, pristupu, broju komada namještaja te organizaciji radova. Kod većih kvadratura razdvajamo stavke za podne tekstilne površine i namještaj. Pošaljite tlocrt ili okvirni popis po katovima za usporedivu ponudu.',
    faq:[
      ['Radite li u poslovnim prostorima u Zagrebu?', 'Da. Za veće projekte radimo u Zagrebu i diljem Hrvatske.'],
      ['Možete li raditi vikendom ili nakon radnog vremena?', 'Da, prema dogovoru i dostupnosti. Po potrebi se radovi raspoređuju u etapama.'],
      ['Koliko traje sušenje tepisona?', 'Ovisi o vrsti obloge, metodi, ventilaciji i temperaturi. Potrebno vrijeme uvrštavamo u plan radova.'],
      ['Možemo li ugovoriti i čišćenje uredskih stolica?', 'Da, navedite broj komada po modelu i opseg presvlake, primjerice sjedalo i naslon.'],
      ['Ostaju li tragovi starih mrlja?', noGuarantee],
      ['Nudite li redovito održavanje?', 'Da, plan periodičnih zahvata dogovaramo prema prometu, stanju tekstila i raspoloživosti prostora.'],
    ], related:[links.carpets, links.zagreb, links.chairs, links.conferences, links.protect, links.partners], advice:[advice.regular, advice.prepare, advice.price],
    inquiry:'Pošaljite lokaciju, okvirnu kvadraturu po etažama, broj stolica i vrijeme kada se prostor može osloboditi.'
  },
  'ciscenje-madraca-za-ustanove': {
    naturalPhotos:true,
    title:mattress.title,
    seoTitle:'Dubinsko čišćenje madraca za hotele i ustanove',
    description:'Čišćenje većeg broja madraca za hotele, domove za starije i smještajne ustanove. Radovi po sobama i etažama, uz dogovor o sušenju i B2B ponudi.',
    audience:'Hoteli, domovi za starije i veći smještajni objekti',
    intro:mattress.intro + ' Usluga je namijenjena poslovnim naručiteljima s većim brojem komada, ne pojedinačnim privatnim narudžbama.',
    hero:mattressPhoto(0), gallery:[mattressPhoto(1),mattressPhoto(2)],
    galleryTitle:'Stvarne fotografije madraca i opreme',
    scope:[
      ...mattress.scope,
      ['Različite dimenzije i konstrukcije madraca','Jednokrevetni, dvokrevetni i drugi tipovi zahtijevaju zasebnu procjenu: nisu svi materijali prikladni za isti postupak. Potrebno je navesti postoje li zaštitne navlake, kakve su oznake održavanja i koje površine treba očistiti.'],
    ],
    planningTitle:'Organizacija čišćenja većeg broja madraca',
    planning:[
      ['Evidencija po sobama','Naručitelj dostavlja broj madraca po dimenzijama, vrsti, stanju i lokaciji soba.'],
      ['Pregled presvlaka','Provjeravamo oznake održavanja, konstrukciju, rubove, vidljive mrlje i dostupne strane. Ne obećavamo jedinstven postupak za sve madrace.'],
      ['Izvedba po grupama soba','Planiramo pristup i raspored prema popunjenosti. Dogovoreni postupak primjenjujemo prema kompatibilnosti materijala.'],
      ['Sušenje prije posteljine','Madrac mora biti potpuno suh prije vraćanja posteljine i ponovne uporabe. Trajanje ovisi o uvjetima i materijalu.'],
    ],
    pricingTitle:'Cijena čišćenja madraca po komadu',
    pricing:mattress.pricing + ' Ako se radovi dijele u više termina ili objekata, navedite to unaprijed. Ponudu određujemo prema stvarnom opsegu.',
    faq:[...mattress.faq, ['Možete li jamčiti uklanjanje svake mrlje?',noGuarantee], ['Je li dubinsko čišćenje dezinfekcija madraca?','Ne. Postupak je namijenjen uklanjanju nečistoća s prikladnog tekstila i nije zamjena za higijenske ili dezinfekcijske protokole objekta.'], ['Radite li s pojedinačnim privatnim narudžbama?','Red Carpet je usmjeren na veće B2B količine. Za individualnu ponudu navedite poslovni objekt i broj madraca.']],
    related:[links.hotels,links.care,links.schools,links.chairs], advice:[advice.drying,advice.furniture,advice.prepare],
    inquiry:'Pošaljite naziv i lokaciju objekta, broj madraca po dimenzijama, stanje presvlaka i dostupne sobe ili etaže.'
  },
  'impregnacija-tekstila': {
    naturalPhotos:true,
    title:'Impregnacija stolica i zaštita tapeciranog namještaja',
    seoTitle:'Impregnacija stolica i tekstila za poslovne objekte',
    description:'Zaštitna impregnacija tekstilnih presvlaka stolica, fotelja, klupa i garnitura za hotele, restorane i dvorane. Procjena tkanine i ponuda za veće količine.',
    audience:'Hoteli, restorani, konferencijski centri i poslovni objekti',
    intro:impregnation.intro + ' Namijenjena je većim količinama poslovnog namještaja; prikladnost tretmana utvrđujemo prema vrsti i uputama održavanja presvlake.',
    hero:conference550, gallery:[lobby,conference550],
    galleryTitle:'Izvedeni radovi impregnacije tekstila',
    scope:[...impregnation.scope, ['Održavanje zaštitno obrađenih presvlaka','Impregnacija nije zamjena za redovno čišćenje. Prolivenu tekućinu treba ukloniti što prije na način prikladan materijalu, a daljnje održavanje prilagoditi uputama proizvođača.']],
    planningTitle:'Kako planiramo zaštitnu impregnaciju',
    planning:[
      ['Utvrđivanje materijala','Pregledavamo vrstu tkanine, oznake održavanja i postojeće završne obrade.'],
      ['Odvojeno čišćenje','Ako presvlaka nije čista, najprije se dogovara prikladno čišćenje i potpuno sušenje.'],
      ['Zaštitna obrada','Kompatibilno sredstvo primjenjuje se na dogovorene tekstilne površine prema uputama za uporabu.'],
      ['Priprema za uporabu','Namještaj se vraća u uporabu prema uvjetima sušenja i uputama sredstva. Učinak i trajnost ovise o materijalu i korištenju.'],
    ],
    pricingTitle:'Cijena impregnacije stolica i namještaja',
    pricing:impregnation.pricing + ' Čišćenje i impregnacija mogu se iskazati kao zasebne stavke radi jasne usporedbe troškova. Za veće količine dogovaramo opseg po modelima, zonama i terminima.',
    faq:[...impregnation.faq, ['Štiti li tretman od svih mrlja?','Ne. Zaštitna obrada može usporiti upijanje određenih tekućina, ali ne jamči otpornost na svaku mrlju, habanje ili oštećenje.'], ['Može li se impregnirati novi namještaj?','Da, ako je tkanina kompatibilna sa sredstvom i proizvođač dopušta takvu obradu.'], ['Možemo li ugovoriti čišćenje i impregnaciju stotina stolica?','Da, ovisno o opsegu i raspoloživosti. Pogledajte dokumentirani projekt na 550 stolica u Opatiji.']],
    related:[links.chairs,links.hotels,links.restaurants,links.conferences,links.offices], advice:[advice.furniture,advice.chairs,advice.conference],
    inquiry:'Pošaljite broj i modele stolica ili fotelja, fotografije presvlaka, lokaciju i informaciju je li namještaj nov ili već u uporabi.'
  },
  'suradnja-s-kooperantima': {
    naturalPhotos:true,
    title:'Kooperantska suradnja za servise čišćenja tepisona',
    seoTitle:'Kooperanti za dubinsko čišćenje tepisona',
    description:'Red Carpet kao vanjski izvođač za servise čišćenja u Hrvatskoj. Vi ugovarate klijenta, mi preuzimamo specijalizirano čišćenje tepisona prema dogovoru.',
    audience:'Servisi čišćenja, praonice i tvrtke za održavanje objekata',
    intro:'Vi ugovarate posao. Mi ga izvršavamo. Red Carpet preuzima specijalizirano dubinsko čišćenje tepisona u hotelima, uredima i poslovnim objektima diljem Hrvatske, prema prethodno dogovorenim uvjetima kooperantske suradnje.',
    hero:partnerPhoto('dubinsko-ciscenje-tepisona-naslovna.webp','Red Carpet čisti tepison strojem u hodniku',940,788,'Profesionalno čišćenje tepisona na terenu'),
    gallery:[
      partnerPhoto('opatija-konferencijska-dvorana.webp','Oprema i radnik tijekom pranja tepisona u konferencijskoj dvorani hotela u Opatiji',1200,1200,'Konferencijska dvorana u Opatiji','Dubinsko pranje tepisona u hotelskoj konferencijskoj dvorani.'),
      partnerPhoto('opatija-hotel-ambasador.webp','Ekstrakcijski stroj na tepisonu konferencijske dvorane u Zagrebu',1200,1200,'Konferencijska dvorana u Zagrebu','Pranje tepisona profesionalnom opremom.'),
      partnerPhoto('tepison-konferencijska-dvorana.webp','Sala za domjenke hotelskog restorana s uzorkovanim tepisonom i opremom za čišćenje',1200,1006,'Sala za domjenke hotelskog restorana','Dubinsko pranje tepisona.'),
      officeZagreb,
    ],
    galleryTitle:'Primjeri poslova koje možemo preuzeti',
    scope:[
      ['Proširenje ponude bez ulaganja u opremu','Servis koji redovito održava poslovne objekte može preuzeti upit za specijalizirano čišćenje tepisona bez nabave i održavanja dodatnih strojeva. Red Carpet dolazi s vlastitom opremom za ugovoreni opseg.'],
      ['Velike površine i organizacija projekata','Preuzimamo dogovorene projekte čišćenja tepisona u hotelima, uredskim zgradama, konferencijskim dvoranama i drugim poslovnim prostorima. Kapacitet i rok potvrđujemo tek nakon procjene.'],
      ['Rad u ime kooperanta','Prema prethodnom dogovoru možemo raditi bez vlastitih poslovnih oznaka kao vaš vanjski izvođač. Vi zadržavate odnos s krajnjim klijentom. Način komunikacije i nastupa dogovaramo prije početka.'],
      ['Jasna podjela odgovornosti','Prije izvedbe potrebno je dogovoriti tko osigurava pristup, pripremu prostora i koordinaciju objekta te kako se potvrđuju opseg, eventualni dodatni radovi i završetak projekta.'],
    ],
    planningTitle:'Kako funkcionira kooperantska suradnja',
    planning:[
      ['Pošaljite podatke o projektu','Lokacija, vrsta objekta, kvadratura, fotografije, stanje tepisona i željeni termin.'],
      ['Dogovaramo uvjete','Utvrđujemo cijenu izvedbe, pristup, rokove, odgovornosti i način predstavljanja klijentu.'],
      ['Izvršavamo dogovoreni posao','Dolazimo s potrebnom specijaliziranom opremom i radimo prema dogovorenom opsegu i rasporedu.'],
      ['Potvrđujemo završetak','S kooperantom usklađujemo provjeru izvedenog opsega i uvjete ponovne uporabe prostora.'],
    ],
    pricingTitle:'Kako se određuje kooperantska cijena',
    pricing:'Cijena izvedbe dogovara se individualno prema kvadraturi, vrsti i stanju tepisona, lokaciji, pristupu, terminu i organizaciji. Kooperant samostalno određuje cijenu i potencijalnu maržu u ponudi krajnjem klijentu. Moguće je dogovoriti pojedinačni projekt ili kontinuiranu suradnju; ne obećavamo fiksnu cijenu bez procjene.',
    faq:[
      ['Radite li pod našim poslovnim imenom?','Da, prema prethodnom dogovoru možemo raditi bez vlastitih oznaka.'],
      ['Moramo li imati vlastitu opremu za pranje tepisona?','Ne, za dogovorene radove dolazimo s vlastitom specijaliziranom opremom.'],
      ['Možemo li ugovoriti samo jedan projekt?','Da, pojedinačni projekt ili kontinuirana suradnja mogu se dogovoriti prema kapacitetima i terminima.'],
      ['Kako se određuje cijena za kooperante?','Prema stvarnom opsegu, stanju površine, lokaciji, pristupu i terminu.'],
      ['Na kojem području radite?',regions],
      ['Možete li jamčiti potpuno uklanjanje svih mrlja?',noGuarantee],
    ],
    related:[links.carpets,links.hotels,links.offices,links.zagreb], advice:[advice.contractor,advice.regular,advice.price],
    inquiry:'Vodite servis čišćenja ili facility management tvrtku? Za razgovor o suradnji pošaljite podatke o tvrtki i vrsti poslova. Za konkretan projekt navedite lokaciju, kvadraturu i termin.',
    partner:true,
  },

  'ciscenje-restorana-i-kafica': {
    title:'Dubinsko čišćenje stolica i namještaja u restoranima i kafićima',
    seoTitle:'Dubinsko čišćenje restorana i kafića',
    description:'Profesionalno čišćenje tapeciranih stolica, separea, fotelja i tepisona u restoranima i kafićima. Zagreb, Kvarner, Istra, Dalmacija i cijela Hrvatska.',
    audience:'Restorani, kafići, barovi i ugostiteljski lanci',
    intro:'Red Carpet specijaliziran je za dubinsko čišćenje tapeciranih stolica, separea, fotelja i ugrađenih tepisona u restoranima i kafićima. Veće količine čistimo na lokaciji objekta, u dogovorenim terminima prije otvaranja, nakon zatvaranja ili tijekom planiranog zastoja.',
    naturalPhotos:true,
    hero:restaurantSeating,
    gallery:[restaurantCarpets, restaurant300, project('dubinsko-ciscenje-hotela-zagreb-restoran-recepcija-sofe','Namještaj i tekstilne površine u hotelu u Zagrebu','Hotelski restoran, lounge, recepcija i tapecirani namještaj.')],
    galleryTitle:'Stvarni radovi u ugostiteljskim objektima',
    scope:[
      ['Tapecirane stolice i barske stolice','Čistimo prikladne tekstilne sjedalice, naslone i rukonaslone. Kod svakodnevnog korištenja nakupljaju se nečistoće od hrane, pića i dodira. Prvo pregledavamo presvlaku, odabiremo odgovarajući postupak i po potrebi testiramo na manje vidljivom mjestu.'],
      ['Separei, klupe i lounge namještaj','Fiksne klupe i separei zahtijevaju pristup sjedalima, naslonima i rubovima. Obuhvat se određuje prema duljini, konstrukciji, materijalu i stanju presvlake. Posebnu pozornost posvećujemo najopterećenijim dijelovima.'],
      ['Ugrađeni tepisoni i podne tekstilne obloge','Ako se u prostoru za goste nalaze tepisoni, procjenjujemo prometne zone, vidljive mrlje i vrstu vlakana. Čišćenje tepisona može se povezati s radovima na namještaju u jednoj organiziranoj izvedbi.'],
      ['Zaštitna impregnacija','Nakon prikladnog čišćenja i potpunog sušenja moguće je dogovoriti impregnaciju kompatibilnih presvlaka. Usluga može usporiti upijanje određenih tekućina, ali nije zaštita od svih mrlja.'],
    ],
    planningTitle:'Radovi bez ometanja gostiju',
    planning:[
      ['Popis po modelima','Dogovaramo broj stolica i naslona, duljinu separea, površinu tepisona i fotografije presvlaka.'],
      ['Vrijeme za rad i sušenje','Usklađujemo termin s radnim vremenom i rasporedom rezervacija, a ne samo s trajanjem čišćenja.'],
      ['Pristup opremi','Naručitelj osigurava dogovoreni pristup, slobodne površine i uvjete za siguran rad.'],
      ['Odvajanje po zonama','Ako postoji dovoljno vremena, veće objekte možemo obrađivati po grupama namještaja ili sektorima.'],
    ],
    pricingTitle:'Cijena dubinskog čišćenja stolica u restoranima',
    pricing:'Ponuda se formira prema broju i vrsti stolica, duljini i obuhvatu separea, kvadraturi tepisona, zaprljanosti, pristupu, lokaciji i terminu. Stavke za čišćenje i impregnaciju mogu se prikazati odvojeno. Za više lokacija ugostiteljskog lanca pripremamo opseg po objektima.',
    faq:[
      ['Čistite li namještaj izravno u restoranu?','Da, za veće poslovne količine radimo na lokaciji objekta, uz dogovor o pristupu i terminima.'],
      ['Može li čišćenje biti nakon zatvaranja lokala?','Da, prema raspoloživosti i uvjetima koji omogućuju potpuno sušenje prije ponovnog korištenja.'],
      ['Možete li očistiti separee i fiksne klupe?','Da, ako su presvlake i konstrukcija prikladne za odabrani postupak. Potrebne su fotografije i duljina po segmentima.'],
      ['Uklanjate li masne mrlje, kavu i vino?',noGuarantee],
      ['Može li se nakon čišćenja impregnirati namještaj?','Da, ako je suha i čista presvlaka kompatibilna sa sredstvom. Impregnacija se može ugovoriti zasebno.'],
      ['Čistite li kuhinje, nape i ventilaciju?','Ova usluga namijenjena je tekstilnim površinama u ugostiteljskim objektima, a ne tehničkom čišćenju kuhinja ili ventilacijskih sustava.'],
    ],
    related:[links.chairs,links.protect,links.carpets,links.hotels,links.conferences],
    advice:[advice.chairs,advice.furniture,advice.drying],
    inquiry:'Pošaljite naziv i lokaciju objekta, broj stolica, duljinu separea, okvirnu kvadraturu tepisona i željeni termin izvan rada.',
    scopeExample:'npr. 80 stolica, 12 m separea, 60 m² tepisona',
    messageHint:'Vrsta presvlake, mrlje, raspored stolova, vrijeme kada nema gostiju…',
  },
  'ciscenje-konferencijskih-dvorana': {
    title:'Dubinsko čišćenje kongresnih centara i konferencijskih dvorana',
    seoTitle:'Dubinsko čišćenje konferencijskih dvorana',
    description:'Pranje tepisona i čišćenje velikih količina stolica u kongresnim centrima i konferencijskim dvoranama. Planiranje radova između događanja.',
    audience:'Kongresni centri, konferencijske i višenamjenske dvorane',
    intro:'Red Carpet izvodi profesionalno dubinsko čišćenje tepisona, konferencijskih stolica i tapeciranog namještaja u kongresnim centrima i konferencijskim dvoranama. Opseg planiramo prema broju dvorana, kvadraturi, rasporedu događanja i vremenu potrebnom za povratak prostora u uporabu.',
    naturalPhotos:true,
    hero:conferenceLovran,
    gallery:[hotel500,conferenceSeats,conference550],
    galleryTitle:'Dokumentirani kongresni i konferencijski projekti',
    scope:[
      ['Tepisoni u velikim dvoranama','Pregledavamo vrstu ugrađenog tepisona, rubove, prometne zone i mrlje nastale pri događanjima. Kod velikih površina važno je dogovoriti raspored pražnjenja dvorane, pristup opremi i prikladnu metodu obrade.'],
      ['Velike količine konferencijskih stolica','Broj sjedala i naslona evidentira se prema modelu presvlake. Stolice se mogu podijeliti u skupine radi obrade, kontrole obuhvata i sušenja. Fiksne i pomične stolice procjenjujemo odvojeno.'],
      ['Hodnici, predvorja i stepeništa','Podne tekstilne površine na ulazima i pristupima dvorani često su izrazito opterećene. Površine razdvajamo po zonama, uz dogovor o slobodnim prolazima i uvjetima za rad.'],
      ['Impregnacija i zaštita presvlaka','Nakon čišćenja kompatibilnih presvlaka i potpunog sušenja može se ugovoriti zaseban zaštitni tretman. To je osobito relevantno za bankete i prostore u kojima se poslužuje hrana i piće.'],
    ],
    planningTitle:'Čišćenje između kongresa i događanja',
    planning:[
      ['Raspored dvorana','Dogovaramo koje su dvorane i komunikacije slobodne, u kojim terminima i koliko vremena imamo za sušenje.'],
      ['Precizan obračun','Evidentiramo površinu tepisona po dvoranama, broj i modele stolica te dodatne tekstilne površine.'],
      ['Izvedba po cjelinama','Plan sastavljamo tako da se oprema, kretanje tima i radne zone mogu uskladiti s tehničkom službom objekta.'],
      ['Priprema za sljedeći događaj','Očišćeni prostor vraća se u uporabu kada su završeni dogovoreni radovi i osigurano primjereno sušenje.'],
    ],
    pricingTitle:'Cijena čišćenja konferencijskih dvorana',
    pricing:'Ponuda ovisi o kvadraturi, broju dvorana, broju sjedala, materijalu, stanju, pristupu, lokaciji i terminu. Tepisoni, stolice i impregnacija mogu se iskazati kao zasebne stavke radi usporedbe troškova. Za veće projekte pošaljite tlocrt, popis dvorana ili okvirne mjere.',
    faq:[
      ['Čistite li velike kongresne dvorane?','Da. Opseg potvrđujemo nakon procjene. Dokumentirani projekti uključuju konferencijske prostore od približno 300 i 500 m².'],
      ['Možete li očistiti stotine konferencijskih stolica?','Da, plan po skupinama ovisi o materijalu, broju komada, prostoru i mogućnostima sušenja.'],
      ['Možete li raditi između dva događanja?','Da, ako je na raspolaganju dovoljno vremena i za čišćenje i za sušenje. Termin potvrđujemo prema rasporedu.'],
      ['Trebamo li ukloniti sve stolice iz dvorane?','Dogovaramo pripremu i način premještanja. Fiksna sjedala i teško dostupne zone zahtijevaju posebnu procjenu.'],
      ['Obuhvaća li ponuda i hodnike sa stepenicama?','Da, kada su uključeni u dogovorenu kvadraturu i kada se može organizirati siguran pristup.'],
      ['Nudite li redovno održavanje nakon kongresa?','Moguće je dogovoriti plan periodičnog dubinskog čišćenja prema kalendaru događanja.'],
    ],
    related:[links.carpets,links.chairs,links.protect,links.hotels,links.cinemas,links.restaurants],
    advice:[advice.conference,advice.chairs,advice.prepare],
    inquiry:'Pošaljite lokaciju, broj i kvadraturu dvorana, broj stolica, kalendar događanja te dostupnost hodnika i stepeništa.',
    scopeExample:'npr. 2 dvorane, 500 m², 550 stolica',
    messageHint:'Dostupne dvorane, vrijeme između događanja, fiksna ili pomična sjedala, pristup opremi…',
  },
  'ciscenje-kina-i-kazalista': {
    title:'Dubinsko čišćenje sjedala i tepisona u kinima i kazalištima',
    seoTitle:'Dubinsko čišćenje kino i kazališnih sjedala',
    description:'Profesionalno čišćenje tapeciranih kino i kazališnih sjedala, tepisona i tekstilnih prolaza. Veće količine i rad po dvoranama.',
    audience:'Kina, kazališta, kulturni centri i gledališta',
    intro:'Za kina, kazališta i kulturne ustanove Red Carpet nudi dubinsko čišćenje tapeciranih sjedala, tepisona i drugih prikladnih tekstilnih površina. Kod fiksnih sjedala, redova i uskih prolaza način rada dogovaramo s upraviteljem dvorane prema materijalu i rasporedu projekcija ili predstava.',
    naturalPhotos:true,
    hero:auditorium,
    gallery:[auditoriumWide,auditoriumEquipment,auditoriumStairs],
    galleryTitle:'Stvarni primjeri čišćenja u dvorani s fiksnim sjedalima',
    galleryNote:'Fotografije prikazuju Red Carpet opremu i tekstilne površine u stvarnoj dvorani. Nisu predstavljene kao potvrđene reference konkretnog kina ili kazališta.',
    scope:[
      ['Sjedala u gledalištima','Tapecirana sjedala, nasloni i rukonasloni zahtijevaju procjenu presvlake, materijala i pristupa. Kod sklopivih i fiksno pričvršćenih sjedala posebno provjeravamo dostupnost, pričvršćenja i upute za održavanje.'],
      ['Tepisoni između redova i na prolazima','Uži prolazi, stepenice i rubovi gledališta zahtijevaju odgovarajuću opremu i redoslijed kojim se održava siguran pristup. Čišćenje se planira prema vrsti obloge i stanju podloge.'],
      ['Predvorja, foajei i lounge prostori','Za prikladne tapecirane klupe, fotelje i tekstilnu podnu oblogu dogovaramo zasebne stavke. Posebno procjenjujemo mrlje povezane s hranom i pićem te zone povećanog prometa.'],
      ['Periodično dubinsko održavanje','Učestalost zahvata ovisi o korištenju dvorane, broju posjetitelja, materijalu i svakodnevnom održavanju. Moguće je dogovoriti čišćenje pojedinih dvorana ili više lokacija prema zajedničkom rasporedu.'],
    ],
    planningTitle:'Organizacija čišćenja gledališta',
    planning:[
      ['Popis redova i sjedala','Pripremite broj sjedala po dvoranama, tip presvlake, fotografije redova te okvirnu kvadraturu prolaza.'],
      ['Koordinacija s tehničkom službom','Unaprijed dogovaramo pristup opremi, fiksna sjedala, radne zone i uvjete ventilacije.'],
      ['Etape između programa','Termin usklađujemo s projekcijama, predstavama i drugim događanjima.'],
      ['Sušenje prije publike','Sjedala i tepisoni ostaju izvan uporabe dok ne budu dovoljno suhi za sigurno korištenje prostora.'],
    ],
    pricingTitle:'Cijena čišćenja kino i kazališnih sjedala',
    pricing:'Ponuda ovisi o broju redova i sjedala, pristupu fiksnim konstrukcijama, vrsti presvlake, zaprljanosti, podnim tekstilnim površinama, terminu i lokaciji. Za multiplekse ili više dvorana obuhvat se razdvaja po dvoranama i planu rada.',
    faq:[
      ['Čistite li fiksna kino sjedala bez demontaže?','Možemo procijeniti čišćenje dostupnih tekstilnih dijelova na licu mjesta. Ovisi o konstrukciji i uputama proizvođača.'],
      ['Možete li očistiti sve redove u jednoj dvorani?','Opseg se određuje prema broju sjedala, stanju i vremenu dostupnom prije sljedećeg programa.'],
      ['Radite li noću, nakon zadnje projekcije ili predstave?','Da, prema dogovoru i dostupnosti te uz dovoljno vremena za sušenje.'],
      ['Čistite li i akustične obloge ili kazališne zavjese?','Takve materijale treba zasebno procijeniti prema deklaraciji, konstrukciji i dopuštenoj metodi. Nisu automatski uključeni u ponudu.'],
      ['Možete li ukloniti sve mrlje od hrane i pića?',noGuarantee],
      ['Može li se ugovoriti više dvorana kroz godinu?','Da, ovisno o opsegu, terminskom planu i lokacijama objekata.'],
    ],
    related:[links.chairs,links.carpets,links.conferences,links.protect],
    advice:[advice.furniture,advice.drying,advice.prepare],
    inquiry:'Pošaljite broj dvorana, broj fiksnih sjedala po dvorani, vrstu presvlake, okvirnu površinu tepisona i raspored programa.',
    scopeExample:'npr. 4 dvorane, 420 fiksnih sjedala',
    messageHint:'Vrsta i konstrukcija sjedala, pristup redovima i termin bez projekcija ili predstava…',
  },
  'ciscenje-brodova-i-jahti': {
    title:'Dubinsko čišćenje tepisona i namještaja na brodovima i jahtama',
    seoTitle:'Dubinsko čišćenje tepisona na brodovima i jahtama',
    description:'B2B čišćenje tepisona, prikladnih tekstilnih presvlaka i namještaja na brodovima i jahtama. Kvarner, Istra i Dalmacija, prema dogovoru u luci ili marini.',
    audience:'Charter tvrtke, upravitelji jahti, brodari i poslovni korisnici',
    intro:'Red Carpet nudi profesionalno dubinsko čišćenje tepisona i prikladnog tapeciranog namještaja za komercijalna plovila, charter flote i jahte. Prije prihvaćanja zahvata procjenjujemo vrstu tekstila, uvjete u luci ili marini, pristup opremi i mogućnost sušenja u zatvorenim prostorima.',
    naturalPhotos:true,
    hero:cabinMethod,
    heroRegionLabel:'JADRANSKA OBALA',
    heroRegions:['Rijeka i Opatija','Istra','Kvarner','Dalmacija'],
    coverageAreas:['Rijeka, Opatija i Kvarner','Istra i sjeverni Jadran','Dalmacija i druge jadranske luke prema dogovoru'],
    coverageText:'Radove na plovilima dogovaramo na jadranskoj obali, uz prethodnu potvrdu lokacije, dopuštenja za pristup i dostupnosti odgovarajućih uvjeta za izvedbu.',
    coverageLink:false,
    gallery:[{...hotel430,detail:'Dokumentiran primjer pranja tepisona u hotelskom hodniku, a ne na brodu.'},{...lobby,detail:'Primjer čišćenja i zaštite tekstilnih presvlaka u hotelskom predvorju.'}, {...restaurant300,detail:'Primjer organizacije čišćenja tapeciranih sjedala u poslovnom objektu.'}],
    galleryTitle:'Primjeri metoda i opreme Red Carpeta',
    galleryNote:'Prikazani stvarni radovi služe kao primjeri obrade tepisona i presvlaka u poslovnim prostorima. Nisu fotografije s broda ili jahte.',
    scope:[
      ['Tepisoni u kabinama, salonima i hodnicima','Kod tekstilnih podova na plovilima najprije provjeravamo materijal, način ugradnje, podlogu i mogućnost odgovarajućeg sušenja. Postupak biramo tek nakon procjene prikladnosti za konkretno plovilo.'],
      ['Tapecirane sofe, fotelje i sjedala','Ovisno o presvlaci i deklaraciji, možemo ponuditi čišćenje tekstilnih dijelova salonskog namještaja, klupa i sjedala. Osjetljive tkanine, koža i materijali s posebnim završnim premazima traže zasebnu procjenu.'],
      ['Planirani radovi na vezu','Pristup opreme i radne zone usklađujemo s posadom, upraviteljem i pravilima marine ili luke. Dogovaraju se voda, napajanje, ventilacija te dopušteni način zbrinjavanja vode iz postupka čišćenja.'],
      ['Priprema plovila za sezonu ili primopredaju','Za charter operatere i upravitelje plovila termin je najbolje planirati u razdoblju kada je plovilo dostupno dovoljno dugo za čišćenje i potpuno sušenje tekstila. Opseg se može dogovoriti po kabinama i salonima.'],
    ],
    planningTitle:'Dogovor s upraviteljem plovila',
    planning:[
      ['Lokacija i tip plovila','Potrebni su marina ili luka, tip plovila, broj kabina, okvirna površina tepisona i popis namještaja.'],
      ['Pristup i dopuštenja','Odgovorna osoba potvrđuje pristup, uvjete kretanja opreme i pravila objekta. Ne primjenjujemo postupak bez prikladnih uvjeta.'],
      ['Odabir metode','Procjenjujemo presvlake, podne obloge i ventilaciju te dogovaramo obuhvat čišćenja.'],
      ['Sušenje i primopredaja','Radove planiramo uz dovoljno vremena da se očišćeni tekstil osuši prije ponovnog korištenja plovila.'],
    ],
    pricingTitle:'Cijena dubinskog čišćenja tekstila na plovilima',
    pricing:'Cijena ovisi o materijalu, okvirnoj kvadraturi, broju komada, broju kabina, pristupu plovilu, lokaciji, dostupnosti opreme i željenom terminu. Za flote ili više plovila možemo pripremiti individualni plan po lokacijama i terminima. Potvrđena ponuda slijedi nakon procjene izvedivosti.',
    faq:[
      ['Dolazite li u marinu ili luku?','Da, prema prethodnom dogovoru, dostupnosti i potvrđenim uvjetima pristupa i rada na vezu.'],
      ['Može li se čistiti tepison u kabinama jahte?','Može se procijeniti prikladnost prema vrsti tepisona, podlozi, pristupu i mogućnostima potpunog sušenja.'],
      ['Čistite li salonske sofe i klupe?','Da, za prikladne tekstilne presvlake prema dogovorenom opsegu. Materijal se mora provjeriti prije odabira postupka.'],
      ['Kako se planira vrijeme sušenja na plovilu?','Ovisi o materijalu, načinu obrade, temperaturi i ventilaciji. Termin se mora planirati s dovoljno vremena do ponovne uporabe.'],
      ['Radite li za charter tvrtke i upravitelje flota?','B2B ponudu možemo pripremiti prema broju plovila, lokacijama i planu primopredaje, uz potvrdu dostupnosti.'],
      ['Uključuje li usluga pranje trupa, palube i tehničkih prostora?','Ne. Ova usluga odnosi se na unutarnje prikladne tekstilne površine, ne na tehničko pranje plovila ili vanjske površine.'],
    ],
    related:[links.carpets,links.chairs,links.protect,links.mattresses],
    advice:[advice.drying,advice.furniture,advice.contractor],
    inquiry:'Pošaljite naziv tvrtke, marinu ili luku, tip i broj plovila, broj kabina, površinu tepisona ili broj komada te planirani termin na vezu.',
    scopeExample:'npr. 3 kabine, 45 m² tepisona, 2 sofe',
    messageHint:'Marina ili luka, tip plovila, pristup opremi, materijal, ventilacija i vrijeme na vezu…',
  },
};
