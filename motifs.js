// Made by scripts/site-motifs.mjs from src/data/motifs.ts and tickets.ts. Don't change it here.
var motifPath = (function () {
const SET = 'v1';
const MOTIFS = {
    talk: 3, cards: 2, chess: 0, board: 0, quiz: 0, bingo: 2, dart: 0, billiard: 0, knit: 3, sew: 2, make: 2, paint: 2, draw: 0, song: 3, concert: 3,
    classical: 0, coffee: 3, eat: 3, cook: 0, wine: 0, beer: 0, books: 2, stage: 2, film: 2, meet: 2, language: 0, kids: 0, baby: 0, party: 0, dance: 0,
    gym: 2, yoga: 0, petanque: 0, krolf: 0, walk: 2, run: 0, bike: 0, swim: 0, football: 0, cup: 0, racket: 0, bowling: 0, wood: 0, ceramics: 0, art: 0, photo: 0,
    market: 0, repair: 0, computer: 0, nature: 0, plants: 0, space: 0, sea: 0, history: 0, jul: 0, newyear: 0, kreds: 3,
};
const words = (s) => new RegExp(`(?:^|[^a-zæøåéü])(?:${s.replace(/~/g, '[a-zæøåéü]*').replace(/!/g, '(?![a-zæøåéü])')})`, 'i');
const TITLE = [
    ['space', 'planetari|~stjernehimmel|stjernekig|astronom|~rumfart|space!'],
    ['baby', 'baby|barsel|mødregruppe|~legestue|tumling|ammecaf'],
    ['eat', 'suppe!|~spise(?:gruppe|klub|venner)'],
    ['books', '~(?:litteratur|læse)kreds|~bogklub|~læsegruppe'],
    ['song', 'højskole(?:fælles)?sang|højskoleformiddag: vi synger|fællessang!|sangaften|korsang'],
    ['talk', '~foredrag|højskole(?:dag|eftermiddag|formiddag)|kulturdag|samtalesalon!|debat|paneldebat|konference|~seminar'],
    ['bingo', '~banko|~bingo'],
    ['quiz', '~quiz'],
    ['classical', '~nytårskoncert|~kammer(?:koncert|musik|kor)|~symfoni|~orgel|klassisk(?:e)? (?:koncert|musik)|~strygekvartet|~opera|kirkekoncert'],
    ['concert', '~koncert!'],
    ['stage', '~stand-?up|~teater|~teatret|impro!|improteater|open mic|åben scene|~forestilling|drag!|dragshow|~kabaret|revy|comedy|tryllekunst|magic'],
    ['song', 'fælles ?sang|~sang!|~sangen|sange!|sanggruppe|sangtime|~sanggruppe|syng|~kor!'],
    ['knit', '~strik|nørkl|hækl|garn!'],
    ['sew', 'broder|~syning|sy!|syhold|sygruppe|syværk|syklub|syc|~patchwork|~quilt|~knipling|væv|nålen|tekstil|håndarbejd'],
    ['ceramics', '~keramik|porcelæn|ler!|glasfus'],
    ['wood', 'træværk|træarbejd|snedk|trædrej|træsnit|~snitte'],
    ['repair', 'repair|repar|fix(?:er|e)?!|~fiks'],
    ['computer', 'datastue|it-|it hjælp|~computer|billedbehandling|~programmering|kodeklub|(?:mobil|ipad|digital) ?hjælp'],
    ['make', 'bogbind|decoupage|~papir|pergamano|ebru|~smykke|collage|klippe-klistre|~linoleum|linotryk|~scrapbog'],
    ['draw', '~tegning|tegne|croquis|~tegneklub'],
    ['paint', '~akvarel|akryl|~maling|male!|maler|malehold|malef|malegr|malek|mal med|~malerhold|~oliemaling'],
    ['bowling', '~bowling'],
    ['krolf', '~krolf|kroket|minigolf|golf!'],
    ['petanque', '~petanque|~curling|kongespil'],
    ['billiard', '~billard|bobspil|snooker|pool!'],
    ['dart', '~dart!'],
    ['chess', 'skak!|skakklub|skakaften|~skak!'],
    ['cards', '~whist|~bridge|~tarok|~kortspil|kortklub|hyggekort|kortaften|poker|spille kort'],
    ['board', 'bræt(?:-|spil)|~brætspil|spilca|spilaften|spilleaften|spilklub|spillesaml|rollespil|warhammer|dungeons'],
    ['photo', '~foto!|foto(?:klub|gruppe|tur|graf|walk)|~fotoklub'],
    ['film', '~film!|film|~biograf|~bio!|videoklub|tv!'],
    ['books', 'guidet fælleslæsning|~læse(?:kreds|gruppe|klub|fællesskab|hesten)|~læsning!|~litteratur|bogklub|bogcaf|~bogsnak|bogbytte|~bøger!|lektie|forfatter'],
    ['history', '~frimærk|mønt|slægt|lokalhistorisk|~arkiv'],
    ['cook', '~madlavning|lav(?:e|er)? mad!|madskole|madhold|~bagning|bagehold|bage!|~kokke'],
    ['sea', '~sejlads|sejl(?:er|tur|klub|e)?!|~lystfisk|fisketur|kajak|roning|roklub'],
    ['swim', '~svøm|vinterbad|havbad|havdyp|~sauna|saunagus|~badning'],
    ['racket', 'bordtennis|badminton|~tennis|padel|squash|pingpong'],
    ['football', '~fodbold'],
    ['cup', '~volley|~basket|~håndbold|floorball|~hockey|bueskyd|~rulleskøjte|sport!|væddeløb|racing!|~cup!|~turnering|~mesterskab|~stævne'],
    ['bike', 'cyke?l|~cykling|~cykeltur|gravel!'],
    ['run', 'løb!|løbe(?:klub|hold|tur|træn|fæl)|~fællesløb|~natløb|parkrun|løb med|intervaltræn'],
    ['dance', 'dans!|dans(?:e|ehold|emotion|er)|~dans!|~seniordans|line ?dance|salsa|bachata|tango|swing|zumba|ballet|dance!'],
    ['walk', 'gå-|gåtur|gågruppe|gåture|ganggruppe|stavgang|~vandring|vandre|~vandretur|gå!|gå en tur|trave|naturtræning|skovfitness|~byvandring'],
    ['gym', '~gymnastik|~fitness|~pilates|~træning!|styrke|spinning(?:hold|time)|motion!|~motion!|klatr|boulder|crossfit|glad motion|kost og motion'],
    ['yoga', '~yoga|qi ?gong|tai ?chi|meditat|mindful|retræte|breathwork|åndedræt'],
    ['jul', 'jul!|jule|~julemarked|lucia'],
    ['market', '~lopp|~marked!|kræmmer|byttemarked|tøjbytte|~genbrug|second ?hand'],
    ['concert', '~koncert|~jazz|jam!|~jam!|showcase|release|live!|~jazztrio|hørgårdsjazz|~folkemusik|dj!|vinterjazz'],
    ['kids', 'børn|~børneklub|familielørdag|familiet|junior|legeplads|club kid|~for børn|pigeklub|~børneteater'],
    ['newyear', 'nytår'],
    ['party', '~fest!|fastelavn|~rave!|~fødselsdag'],
    ['wine', 'vin!|vinsmag|~vinsmagning|vinaften|~cocktail|mimosa'],
    ['beer', '~fredagsbar|øl!|ølsmag|~ølsmagning|beer|pub!|bar!'],
    ['eat', 'spis|~spisning|~spiseklub|suppe|middag!|~frokost|brunch|~morgenmad|morgenbræt|madpakke|tapas|madspild|mad!|food|~middag og|grill|~picnic|sushi|pizza'],
    ['plants', '~plante|blomst|havehold|haveklub|~haver!|køkkenhave|frøbytte|~nyttehave'],
    ['nature', '~natur!|~naturtur|skov(?:tur|en)|fugle(?:tur|kig)|svampetur|~shelter|bål!|~bålaften'],
    ['art', '~udstilling|fernisering|kunst!|kunst(?:café|klub|rundtur|ner)|museum|galleri|kunstpausen'],
    ['language', '~sprogcaf|sprog!|~sprogudveksling|tandem|engelsk!|dansk!|spansk!|tysk!|fransk!|~sprogtræning'],
    ['make', 'krea'],
    ['meet', '(?:mande|kvinde|herre|dame)(?:gruppe|klub)|modne kvinder'],
].map(([m, w]) => [m, words(w)]);
const VAGUE = [
    ['make', '~værksted'],
    ['coffee', '~kaffe|~caf[ée]|~caféen|~kage!|~kagebord'],
    ['concert', '~musik|harmonika|guitar|klaver|trommer|band!'],
    ['meet', '~samvær|social|~hygge|~træf|~gruppen?!|~grupper!|~klubb?en?!|~klub!|~damer|~pigerne|mænd!|kvinde|~gutterne|venner!|fællesskab|~aften!'],
].map(([m, w]) => [m, words(w)]);
const TAGS = {
    jazz: 'concert', rock: 'concert', pop: 'concert', indie: 'concert', punk: 'concert', metal: 'concert', electronic: 'concert', hiphop: 'concert', folk: 'concert',
    country: 'concert', soul: 'concert', blues: 'concert', reggae: 'concert', latin: 'concert', world: 'concert', experimental: 'concert', dj: 'dance', classical: 'classical',
    singing: 'song', karaoke: 'song', standup: 'stage', improv: 'stage', theatre: 'stage', dance: 'dance', performance: 'stage', poetry: 'books', magic: 'stage', drag: 'stage',
    cinema: 'film', documentary: 'film', ceramics: 'ceramics', jewellery: 'make', drawing: 'draw', painting: 'paint', crafts: 'knit', woodwork: 'wood', plants: 'plants',
    cooking: 'cook', paper: 'make', photo: 'photo', lecture: 'talk', books: 'books', history: 'talk', science: 'talk', society: 'talk', musichistory: 'talk', health: 'talk',
    dinner: 'eat', streetfood: 'eat', vegan: 'eat', tasting: 'wine', wine: 'wine', beer: 'beer', cocktails: 'wine', coffee: 'coffee', brunch: 'eat', quiz: 'quiz', bingo: 'bingo',
    games: 'board', running: 'run', walk: 'walk', yoga: 'yoga', cycling: 'bike', swimming: 'swim', climbing: 'gym', football: 'football', racket: 'racket', nature: 'nature',
    exhibition: 'art', flea: 'market', swap: 'market', christmasmarket: 'jul', newyear: 'newyear', christmas: 'jul', party: 'party',
};
const LAST = { baby: 'baby', parental: 'baby', sport: 'cup', contest: 'cup', food: 'eat', kids: 'kids', family: 'kids', humour: 'stage', creative: 'make', outdoors: 'walk', business: 'talk', newpeople: 'meet' };
const CATEGORY = { concerts: 'concert', night: 'dance', bar: 'beer', cafe: 'coffee', food: 'eat', film: 'film', stage: 'stage', talks: 'talk', workshops: 'make', art: 'art', market: 'market', sport: 'cup', kids: 'kids' };
const AREA = { move: 'walk', nature: 'nature', games: 'cards', creative: 'make', culture: 'art', food: 'eat', talk: 'coffee', other: 'kreds' };
const first = (rules, s) => { var _a; return (_a = rules.find(([, re]) => re.test(s))) === null || _a === void 0 ? void 0 : _a[0]; };
function earliest(s) {
    let best, at = Infinity;
    for (const [m, re] of TITLE) {
        const i = s.search(re);
        if (i >= 0 && i < at) {
            best = m;
            at = i;
        }
    }
    return best;
}
function motifOf(x) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const tags = (_a = x.tags) !== null && _a !== void 0 ? _a : [];
    const area = x.community && x.community !== 'other' ? AREA[x.community] : undefined;
    return (_h = (_g = (_f = (_e = (_d = (_c = (_b = first(TITLE, x.text)) !== null && _b !== void 0 ? _b : tags.map((t) => TAGS[t]).find(Boolean)) !== null && _c !== void 0 ? _c : first(VAGUE, x.text)) !== null && _d !== void 0 ? _d : tags.map((t) => LAST[t]).find(Boolean)) !== null && _e !== void 0 ? _e : (x.message ? earliest(x.message) : undefined)) !== null && _f !== void 0 ? _f : area) !== null && _g !== void 0 ? _g : (x.category ? CATEGORY[x.category] : undefined)) !== null && _h !== void 0 ? _h : 'kreds';
}
const known = new WeakMap();
function motifFile(x) {
    const before = known.get(x);
    if (before)
        return before;
    const file = pick(x);
    known.set(x, file);
    return file;
}
function pick(x) {
    var _a;
    const m = motifOf(x), n = MOTIFS[m];
    if (!n)
        return m;
    if (m === 'gym' && /stole/i.test(x.text))
        return 'gym-2';
    let h = 0;
    for (const c of `${(_a = x.placeId) !== null && _a !== void 0 ? _a : ''}${x.text.trim().toLowerCase()}`)
        h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return `${m}-${(h % n) + 1}`;
}
const isMotif = (url) => url.includes('/motifs/');
return function (x) { return SET + '/' + motifFile(x) + '.jpg'; };
})();
var ticketOf = (function () {
const FREE = /^(gratis|free|fri entr)/i;
const SHOP = /(^|\.)(billetto|yourticket|billetten|billetlugen|ticketmaster|eventim|place2book|safeticket|ticketbutler|tikkio|ebillet|madbillet|eventbrite)\.[a-z.]+$|^(billet|billetter|tickets?)\./i;
const SHOP_PAGE = /^https?:\/\/[^/]+\/(?:.*\/)?(?:(?:order|buy|book)[\w-]*tickets?|billet|billetter|koeb-billet(?:ter)?|tickets?)(?:[/?#]|$)/i;
const WORDS = /billetter kun|kræver billet|køb (?:din |dine |en |jeres )?(?:entré)?billet|billet(?:ten|ter|terne)? (?:kan |skal )?(?:købes|bestilles)|begrænset antal billetter|billetsalg|forsalg|tickets? (?:required|only)|buy (?:your )?tickets?/i;
const AT_THE_DOOR = /(?:købes|sælges|betales) (?:kun )?(?:i|ved) (?:døren|indgangen|receptionen|baren)/i;
const hostOf = (url) => url.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/[/?#].*$/, '');
function ticketOf(price, link, words) {
    const free = !!price && FREE.test(price.trim());
    const seller = !free && !!link && (SHOP.test(hostOf(link)) || SHOP_PAGE.test(link));
    const said = words !== null && words !== void 0 ? words : '';
    return { costs: !!price && !free, seller, needed: !free && (seller || (WORDS.test(said) && !AT_THE_DOOR.test(said))) };
}
return ticketOf;
})();
