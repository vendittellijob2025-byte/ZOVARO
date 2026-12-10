const RULES = [
  ["Beauty", /\b(tea tree|perfume|parfum|fragrance|eau de toilette|eau de parfum|eau de perfum|eau d ambiance|cologne|aftershave|cosmetic|cosmetics|make[- ]?up|lipstick|lip ?colour|lip ?colors?|lip ?gloss|lip ?liner|lip ?balms?|lip ?polish|lip ?oil|lip ?stain|lip ?twist|gloss[- ]to[- ]balm|mascara|foundation|concealer|blush|eyeshadows?|eye shadow|eyeliner|eye liner|eye pencil|kohl|brow pencil|eyebrow pencil|brow powder|brow gel|brow creation gel|face palette|eyes? palette|makeup palette|luxury palette|face masks?|mud masks?|sheet masks?|eye masks?|under eye masks?|facial|face wash|face cleanser|cleanser|cleansing balm|cleansing oil|cleansing gel|micellar water|makeup remover|skincare|skin care|skin health|moisturi[sz](?:e|er|ing|ation)|face cream|face creme|face tightener|face tightening cream|face tightening|face oil|facial oil|divine youth oil|night cream|night creme|eye cream|eye creme|eye treatment|eye treatments|eye contour|eye balm|eye gels?|hand cream|hand creme|body cream|body creme|body butter|massage cream|olive oil hair|olive oil formula|hair scalp oil|hair and scalp oil|face powder|setting powder|contour powder|serum|toner|sunscreen|spf|bb cream|beauty|hera|sulwhasoo|etude|longtake|gel nail glaze|glow tint|nude gloss|uv protector|tea tree oil|seed oil|hairbrush|hair brush|hair straightening brush|hair straightener|hot comb|flat iron|hair styler|hair mousse|curl gel|skin emulsion|odyssey|acne clearing wash|resurfacing pads|peel pads|color gel|tint color gel|volume powder|body mousse|hair color|hair colour|hair coloring|gel peel|facelift gel peel|chemical peel|face peel|two slash four|glaze lip changer|strobing face cube|lip changer|face cube|straightener brush|body scrub|shower scrub|bath teas?|bath soak|bath salts|bath body|microcurrent|facial toning|toning device|facial device|uv led lamp|nail lamp|after sun|cool down lotion|sun care|sun belt|self tan|tanning|whitening strips|teeth whitening|tooth whitening|masque|face massage|exfoliat(?:ing|or|ion)|exfoliant|nail polish|nail varnish|nail enamel|nail care|shampoo|conditioner|hair dye|hair masque|hair mask|treatment masks?|hair treatment|hair spray|hair gel|hair serum|hair oil|hair food|body lotion|body wash|body polish|shower gel|shower foam|deodorant|desodorante|soap|essential oil|bath bombs?|bath and body|travel kit|travel size|travel starter set|travel minis|travel exclusive|travel and glow|travel glow kit|travel trio|travel duo|travel collection|travel hair kit|travel mirror|holiday collection|holiday pouch|set holiday|sets holiday|colonia|holiday kits?|holiday sets?|holiday essentials|holiday trio|full face holiday set|lip sleeping masks?|body mist|hair and body mist|gua sha|face roller|derma roller|makeup brush|cosmetic brush|blender brush|profumo|profumi|cosmetico|cosmetici|cosmetica|trucco|rossetto|crema viso|crema corpo|siero|detergente viso|protezione solare|smalto|balsamo|dopobarba|belleza|maquillaje|crema facial|protector solar)\b/i],
  ["Health & Wellness", /\b(health|wellness|medical|first aid|medical device|mobility aid|vitamins?|supplements?|capsules?|tablets?|thermometer|blood pressure|glucose monitor|pulse oximeter|whey protein|protein powder|creatine|pre workout|post workout|electrolyte|amino acid|probiotic|omega[- ]?3|fish oil|multivitamin|mosquito repellent|insect repellent|repellent patches|scar gel|immune support|stress related hair loss|sleep eye mask|sleep mask|essential oil|olejek eteryczny|sandalwood oil|medisept velox|velox spray|demoxoft|colgate plax|mouthwash|oral rinse|massage gun|percussion massager|vitalbeautie|meridol|disinfectant|surface disinfectant|mediseptol|plyn do dezynfekcji|salute|benessere|medicale|salud|bienestar)\b/i],
  ["Energy, Solar & Electric Mobility", /\b(solar phone charger|solar charger|solar panel|ladowarka sloneczna|panel sloneczny|ładowarka słoneczna|panel słoneczny|ładowarka słoneczna|panel słoneczny)\b/i],
  ["Musical Instruments & Studio", /\b(musical instrument|guitar strings|electric guitar strings|rotosound|struny elektryk|harmonica|harmonijka|instrument cable|kabel instrumentalny)\b/i],
  ["Industrial & Scientific", /\b(3d printer filament|petg filament|pla filament|3d printing filament|acrylic sheet|acrylic sheets|hojas de acrilico|acrilico opaco|laser engraver|rodillo giratorio|forklift jib|crane attachment)\b/i],
  ["Arts, Crafts & Sewing", /\b(tamiya extra thin|tamiya 87182|model glue|model cement|plastic model adhesive|klej do modeli|wloczka|yarn|knitting yarn|crochet yarn|macrame|obrecz do makramy|rhinestones|cyrconie|dzety|naklejki alfabet|sisal|raffia|papier scrapbookingu|scrapbooking paper|scrapbook paper|p13 the garden of books|p13 garden of books)\b/i],
  ["Electronics", /\b(digital camera|camera|dslr|mirrorless|action camera|camcorder|webcam|camera lens|photographic|photography|photo camera|macchina fotografica|fotocamera|obiettivo fotografico|videocamera|action cam|smartphone|mobile phone|cell phone|i ?phone|i phone|android phone|samsung galaxy [sza mf]?\d*|galaxy tab|google pixel|pixel phone|tablet computer|tablet pc|i ?pad|ipad|power bank|portable charger|battery pack|wireless power bank|laptop|notebook|mac ?book|chromebook|ultrabook|desktop computer|desktop pc|pc desktop|all[- ]in[- ]one pc|mini pc|workstation|gaming pc|graphics card|gpu|processor|cpu|motherboard|ssd|hard drive|ram memory|pc component|computer|monitor|television|tv|headphones|earbuds|speaker|audio|drone|projector|printer|keyboard|computer mouse|electronics|electronic|memory card|micro sd|microsd[a-z]*|sd card|monocular|night vision|dash cam|dashcam|baby monitor|carplay|car play|android auto adapter|gps logger|wireless charging station|phone mount|phone holder|crab phone mount|car phone mount|eufy permanent outdoor lights|smart outdoor lights|tablet battery|bateria tablet|hdmi cable|kabel hdmi|satel perfecta|alarm bezprzewodowy satel|zestaw alarmowy satel|zasilacz antenowy|wzmacniacz dvb-t2|hardwire kit|hardwire|c[aá]mara digital|c[aá]mara|tel[eé]fono m[oó]vil|ordenador|auriculares)\b/i],
  ["Automotive", /\b(automotive|automobile|car parts|car part|replacement parts|vehicle|car accessories|auto parts|tire|tyre|wheel rim|alloy wheel|steel wheel|side mirror|wing mirror|brake pad|brake disc|car mount|car charger|car air freshener|suction cup mount|camera mount|dash cam mount|motorcycle parts|motorbike accessories|atv|quad bike|all terrain vehicle|quadricycle|ricambi auto|accessori auto|motocicletta|autom[oó]vil|repuestos de coche|tesla to j1772|ev charging adapter|charging adapter|wheel lock removal|lug nuts|quick hitch|running boards|nerf bars|floor mats|tonneau cover|boat trailer winch)\b/i],
  ["Sports", /\b(sport|sports|fitness|padel|tennis|soccer cleats|soccer boots|football boots|football cleats|racket|racquet|overgrips?|golf|gym|cycling|bicycle|bike|yoga mat|athletic|exercise|running|yoga|palestra|ciclismo|deporte|deportes|raqueta|fishing|plecionka|fishing braid|fishing line|night vision goggles|night vision binoculars|rexing b1|fishing net|landing net|podbierak|glowka jigowa|jig head)\b/i],
  ["Fashion", /\b(swimwear|swimsuit|swim suit|bikini|tankini|cover[- ]?up|clothing|apparel|footwear|shoes|oxfords?|derby shoes?|sneakers|mules?|sandals?|flip[- ]?flops?|claquettes|boots?|heels?|handbag|wallet|purse|backpack|jewelry|garment|dress|shirt|t[- ]?shirt|trousers|pants|jeans|denim|jacket|robe|fashion accessory|wig|wigs|human hair|virgin hair|loose wave|body wave|straight hair|hair bundles|hair weave|lace closure|lace frontal|hair extensions|hairpiece|hair piece|hair tie|scrunchie|sunglasses|eyewear|tote bag|travel bag|toiletry bag|satchel|vacation top|hair loop|pouch|water wave|no baby hair|pre cut lace|clip in|bangs|temples|camiseta|sudadera|falda|pantal[oó]n|chaqueta|abbigliamento|scarpe|vestito|borsa|gioielli|socks?|skarpet(y|ki)|neck gaiter|gold ring|engagement ring|pierscionek|ropa|calzado|vestido|ankle boot|chelsea boot|booties|espadrille|espadrilles|headwrap|head band|miniskirt|pleated skirt|leather belt|mens belt|men's belt|bolso|peluca)\b/i],
  ["Toys & Games", /\b(toy|toys|board game|puzzle|doll|action figure|building blocks|lego|playset|stuffed animal|plush toy|video game|gaming|giocattolo|giocattoli|gioco da tavolo|bambola|pupazzo|juguete|juguetes|muñeca|rompecabezas)\b/i],
  ["Babies", /\b(baby|babies|infant|newborn|nursery|diaper|nappy|toddler|stroller|pushchair|car seat|sleep sack|pannolino|passeggino|neonato|prima infanzia|beb[eé]|reci[eé]n nacido|cochecito)\b/i],
  ["Pets", /\b(pet|pets|pet food|dog|cat|feline|canine|cat litter|pet carrier|pet shampoo|pet spray|pet bed|aquarium|bird cage|guinzaglio|crocchette|lettiera|mascota|perro|gato)\b/i],
  ["Appliances", /\b(appliance|appliances|refrigerator|fridge|washing machine|dishwasher|microwave oven|air fryer|vacuum cleaner|air conditioner|coffee machine|espresso machine|coffee machine cleaning tablets|tz80001b|tabletki czyszczace do ekspresow|portable blender|kitchen blender|smoothie blender|toaster|elettrodomestici|frigorifero|lavatrice|lavastoviglie|aspirapolvere|electrodom[eé]sticos|electric cooler|portable cooler|everfrost|robot vacuum|roborock|xiaomi mi robot)\b/i],
  ["Tools & DIY", /\b(power tool|drill|saw|wrench|screwdriver|hardware|diy|home improvement|tool set|socket set|utensili|trapano|attrezzi|herramientas|taladro)\b/i],
  ["Books & Media", /\b(book|books|ebook|e-book|magazine|newspaper|ratgeber|guide|guides|dvd|blu[- ]?ray|music cd|vinyl record|libro|libri|rivista|libro digital|revista|lord of the rings|wladca pierscieni|2dvd|blu[- ]?ray|activate b1|activebook|george orwell|coloring book|cd lotto|elite feline|smart books|poznaje swiat|wielkie kolorowanie|sila nawyku|harry potter|rowling|rough guides|kenia podroze|love books|zabawy manualne|pop jr tv songs|azuli presents miami|miami 2002|2xcd|cd\+dvd|amici d.?italia|libro dello studente|podrecznik|student book|textbook)\b/i],
  ["Food & Grocery", /\b(grocery|groceries|osulloc|kombucha|coffee beans|ground coffee|instant coffee|tea leaves|tea bags|loose leaf tea|milk tea|matcha|coffee pods|coffee capsules|snack|beverage|olive oil|pasta|whipped honey|raw honey|honey gift set|honey jar|honey sticks|honey syrup|honeycomb|chocolate bar|chocolate candy|cocoa powder|alimentari|cibo|bevande|caff[eè]|alimentos|comida|bebida)\b/i],
  ["Garden", /\b(gardening|lawn|horticulture|garden hose|garden tools|garden supplies|garden planter|houseplant|flower seeds|vegetable seeds|tomato seeds|herb seeds|grass seed|seed packets|leaf blower|cordless blower|dmuchawa akumulatorowa|fertilizer|potting soil|watering|planter|flower pot|giardinaggio|jardiner[ií]a)\b/i],
  ["Home & Living", /\b(furniture|kitchenware|cookware|bakeware|pots and pans|cutlery|kitchen|table lamp|floor lamp|desk lamp|bedside lamp|wall lamp|coffee mug|mug|tea strainer|strainer|bedding|duvet|pillow|home decor|decorative|homeware|household|scented candle|candle|diffuser|office chair|desk|dining table|sofa|couch|bed frame|shelf|bookcase|arredamento|cucina|mobili|tazza|casa|hogar|muebles|ropa de cama|decanter|carafe|water pitcher|drinking glass set|glass set|kubek|kanapa|sofa bed|desk light)\b/i],
  ["Travel", /\b(travel|luggage|suitcase|carry[- ]on|travel bag|airline|hotel|holiday|vacation|passport holder|valigia|bagaglio|borsa da viaggio|accessori viaggio|viaje|maleta|equipaje|wall map|mapa scienna|mapa kodowa|postal code map)\b/i],
  ["Office & Technology", /\b(software|stationery|office supplies|computer program|password manager|ad ?blocker|adblocker|pc fresh|file cryptor|filecryptor|defragment|festplatte|registry cleaner|media downloader|mediatheken downloader|downloader|antibrowser|privacyfix|startupstar|backup software|windows utility|windows software|file recovery|dateien verschlüsseln|informatica|ufficio|papeler[ií]a|material de oficina|mp3 schneiden|findmyfiles|find my files|file organizer|antibrowser|startupstar|undeleter|washandgo|converter4video)\b/i]
];

const ADVERTISER_RULES = [
  ["Beauty", /\b(beauty|cosmetic|cosmetics|ecosmetics|fragrance|perfume|perfumania)\b/i],
  ["Electronics", /\b(electronic|camera|photography|computer|technology|rexing)\b/i],
  ["Babies", /\b(baby|babies|infant|kaiya baby)\b/i],
  ["Pets", /\b(pet|pets)\b/i],
  ["Automotive", /\b(automotive|automobile|car parts|car part|replacement parts|vehicle|car accessories|auto parts|tire|tyre|wheel rim|alloy wheel|steel wheel|side mirror|wing mirror|brake pad|brake disc|car mount|car charger|car air freshener|suction cup mount|camera mount|dash cam mount|motorcycle parts|motorbike accessories|ricambi auto|accessori auto|motocicletta|autom[oó]vil|repuestos de coche)\b/i],
  ["Sports", /\b(sport|sports|fitness|padel|tennis)\b/i],
  ["Travel", /\b(travel|luggage|airline|hotel|holiday)\b/i],
  ["Fashion", /\b(fashion|clothing|apparel)\b/i],
  ["Home & Living", /\b(home|living|furniture|kitchen)\b/i],
  ["Office & Technology", /\b(office|software|technology|abelssoft)\b/i]
];

const SERVICE_TITLE = /\b(installation service|setup service|repair service|professional service|service fee)\b/i;
const LUXURY_ASSET_TITLE = /\b(private jet|business jet|private aircraft|executive aircraft|private helicopter|superyacht|luxury yacht|megayacht|yacht charter|luxury boat|private island|castle|chateau|historic palace|exclusive villa|private villa|ultra[- ]luxury villa|luxury penthouse|luxury estate|limousine|stretch limousine|supercar|hypercar|patek philippe|rolex|audemars piguet|richard mille|vacheron constantin|fine art|original painting|original oil painting|oil painting|fine art painting|collector artwork|art collection|antique masterpiece)\b/i;

const LUXURY_CAR_BRAND_TITLE = /\b(ferrari|lamborghini|porsche|rolls[- ]?royce|bentley|bugatti|aston martin|mc ?laren|hummer)\b/i;
const LUXURY_CAR_MODEL_TITLE = /\b(ferrari\s+(?:296|sf90|812|roma|purosangue|488|458)|lamborghini\s+(?:revuelto|urus|huracan|aventador|gallardo)|porsche\s+(?:911|taycan|panamera|cayenne|macan|718)|rolls[- ]?royce\s+(?:phantom|ghost|cullinan|spectre)|bentley\s+(?:continental|flying spur|bentayga|mulsanne)|bugatti\s+(?:chiron|veyron|tourbillon)|aston martin\s+(?:db\d+|vantage|dbx)|mc ?laren\s+(?:720|750|artura|765|gt)|hummer\s+(?:h1|h2|h3|ev))\b/i;
const LUXURY_CAR_CONTEXT_TITLE = /\b(car|vehicle|suv|coupe|roadster|sports car|supercar|hypercar|rental|for sale|chauffeur|limousine)\b/i;
const LUXURY_NON_VEHICLE_TITLE = /\b(model|diecast|scale|toy|miniature|1:\d+|dvd|blu[- ]?ray|movie|film|book|novel|cologne|perfume|fragrance)\b/i;
const SCALE_MODEL_TITLE = /\b(scale model|die[- ]?cast|model car|model vehicle|model ship|model aircraft|model statku|drewniany model statku|wooden ship model|maisto|burago|bburago|hot wheels|matchbox|scale\s+1\s+\d{1,3})\b/i;
const HOME_DECOR_TITLE = /\b(candle|diffuser)\b/i;
const BABY_APPAREL_SIZE_TITLE = /\b(newborn|\d{1,2}\s*[-–]\s*\d{1,2}\s*(?:m|months?)|\d{1,2}\s*(?:m|months?))\b/i;
const PAPER_NOTEBOOK_TITLE = /\b(?:a[345]|paper|spiral|ruled|lined|exercise|school)\s+notebooks?\b|\bnotebooks?\s+(?:and\s+)?stationery\b/i;
const BEAUTY_PRODUCT_TITLE = /\b(body mist|body spray|hair dryer|travel dryer|hair regimen|curling iron|curling wand|false eyelashes|false lash(?:es)?|eyelashes|lash tint|lace tint|makeup bag|cosmetic bag)\b/i;
const MAKEUP_ITEM_TITLE = /\b(lipstick|lip stick|liquid lip|lip gloss|lip liner|lip balm|lip oil|lip stain|lip color|lip colour|lip tint|mascara|foundation|concealer|blush|eyeshadow|eye shadow|eyeliner|eye liner|kohl|brow pencil|eyebrow pencil|makeup|make up|cosmetic|cosmetics|nail polish|nail varnish|nail enamel|false eyelashes|false lashes|eyelashes|beauty blender|makeup brush|cosmetic brush|face palette|eye palette)\b/i;
const COSMETIC_ITEM_TITLE = /\b(lipstick|lip stick|lip gloss|lip liner|lip balm|lip oil|lip stain|mascara|foundation|concealer|blush|eyeshadow|eye shadow|eyeliner|eye liner|kohl|brow pencil|eyebrow pencil|makeup|make up|cosmetic|cosmetics|nail polish|nail varnish|nail enamel|false eyelashes|false lashes|eyelashes|beauty blender|makeup brush|cosmetic brush|face palette|eye palette|skin care|skincare|face cream|facial cream|face moisturizer|facial moisturizer|moisturizer|moisturiser|serum|toner|sunscreen|spf|micellar water|makeup remover|face cleanser|facial cleanser|eye cream|night cream|body lotion|body butter|body cream|hand cream|perfume|fragrance|eau de parfum|eau de toilette)\b/i;
const FASHION_ACCESSORY_TITLE = /\b(tote bag|toiletry bag|travel bag|hair loop|satchel|vacation top|earrings?|stud earrings?|jewell?ery|sleep bonnet|hair bonnet|headwrap)\b/i;
const TRAVEL_BEAUTY_TITLE = /\b(travel (?:set|spray|lotion|kit|trio|duo|hair regimen|dryer|must haves|selection|gift set)|travel friendly (?:ipl|hair removal)|travel system kit)\b/i;
const TRAVEL_HEALTH_TITLE = /\btravel well patch\b/i;
const BABY_CARE_TITLE = /\b(baby (?:wash|shampoo|lotion|cream|oil|butter|balm|wipes|massage oil|massage|sunscreen|sun cream|perfume|fragrance)|(?:eau de toilette|eau de parfum|perfume|fragrance) for baby|diaper rash|for baby)\b/i;
const HAIR_APPAREL_TITLE = /\b(wig|human hair|virgin hair|remy hair|peruvian hair|malaysian hair|loose wave|body wave|straight hair|hair bundles|bundles deal|bundle deal|hair textures|hair weave|lace closure|lace frontal|hair extensions|hairpiece|hair piece|water wave|no baby hair|pre cut lace|clip in|bangs|temples)\b/i;
const FASHION_FOOTWEAR_TITLE = /\b(footwear|shoes?|oxfords?|derby shoes?|sneakers?|trainers?|boots?|sandals?|flip[- ]?flops?|claquettes|heels?|pumps?|slingback(?:s)?|flats|flat shoes?|ballet flats?|slippers?|loafers?|moccasins?|cleats?|zapatillas?|calzado|scarpe|stivali|sandali)\b/i;
const PET_PRODUCT_TITLE = /\b(?:dog|cat|puppy|kitten|feline|canine)\b.*\b(?:toy|toys|food|treats?|chews?|collars?|leashes?|harnesses?|beds?|carriers?|litter|shampoo|grooming|bowls?|feeders?|scratchers?|crates?|cages?)\b|\b(?:toy|toys|food|treats?|chews?|collars?|leashes?|harnesses?|beds?|carriers?|litter|shampoo|grooming|bowls?|feeders?|scratchers?|crates?|cages?)\b.*\b(?:dog|cat|puppy|kitten|feline|canine)\b/i;
const BABY_SHOE_TITLE = /\b(?:baby|infant|newborn|toddler|pre[- ]walker)(?:'s)?\s+(?:(?:boy|girl)\s+)?(?:first\s+)?(?:shoes?|footwear|sneakers?|boots?|sandals?|slippers?)\b|\b(?:shoes?|footwear|sneakers?|boots?|sandals?|slippers?)\s+(?:for\s+)?(?:baby|infant|newborn|toddler)s?\b/i;
const RUNNING_ACCESSORY_TITLE = /\b(running armband|running arm band|armband for running|phone armband|running phone holder|etui na ramie do biegania|opaska na ramie do biegania|uchwyt na telefon do biegania)\b/i;
const SPORTS_FOOTWEAR_TITLE = /(?=.*\b(running|trail|hiking|soccer|football|basketball|tennis|padel|volleyball|cycling|bike|athletic|sports?|court|golf|cricket|track|gym|training|skate|skating)\b)(?=.*\b(shoes?|sneakers?|trainers?|boots?|cleats?|footwear|spikes?)\b)/i;
const FOOTWEAR_ACCESSORY_TITLE = /\b(shoe rack|shoe storage|shoe organizer|shoe cabinet|shoe cleaner|shoe polish|shoe brush|shoe travel bag|shoe carrying bag|shoe bag|shoe horn|shoe stretcher|shoe laces?|shoelaces?)\b/i;
const SHOE_STORAGE_TITLE = /\b(shoe rack|shoe storage|shoe organizer|shoe cabinet)\b/i;
const SHOE_CARE_TITLE = /\b(shoe cleaner|shoe polish|shoe brush|shoe horn|shoe stretcher|shoe laces?|shoelaces?)\b/i;
const SHOE_BAG_TITLE = /\b(?:shoe travel bag|shoe carrying bag|shoe bag)\b/i;

function textOf(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[łŁ]/g, "l")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .toLowerCase()
    .trim();
}

function matchRule(text, rules) {
  for (const [category, pattern] of rules) {
    if (pattern.test(text)) return category;
  }
  return null;
}

// Descriptions are supporting evidence, not a source of broad keyword guesses.
// Accept a description-derived category only when its product-type language
// points to exactly one top-level category.
function uniqueDescriptionCategory(text, rules) {
  const matches = new Set();
  for (const [category, pattern] of rules) {
    if (pattern.test(text)) matches.add(category);
    if (matches.size > 1) return null;
  }
  return matches.size === 1 ? [...matches][0] : null;
}


const AUTOMOTIVE_VEHICLE_TITLE = /\b(used cars? for sale|new cars? for sale|cars? for sale|vehicle listings?|vehicles? for sale|car dealership|automotive dealership|sedan for sale|suv for sale|pickup truck for sale|electric car for sale)\b/i;
const AUTOMOTIVE_PARTS_TITLE = /\b(side mirror|wing mirror|rear view mirror|brake pad|brake disc|brake rotor|alternator|starter motor|spark plug|throttle body|electronic throttle body|oil filter|air filter|fuel filter|timing belt|serpentine belt|shock absorber|strut|suspension arm|control arm|radiator|water pump|fuel pump|clutch kit|transmission|exhaust pipe|intake manifold|wheel spacer|lug nuts?|downpipe|muffler|catalytic converter|headlight|tail light|taillight|turn signal|windshield wiper|wiper blade|bumper|fender|hood|grille|car battery|automotive battery|steering wheel cover|car charger|car mount|dash cam|carplay|motorcycle part|motorbike part|ricambi auto|pneumatic[oi]|cerchio in lega|specchietto|pastiglie freno|filtro olio|filtro aria|faro auto|tergicristallo|batteria auto|paraurti|cofano|frizione)\b/i;
const AUTOMOTIVE_ACCESSORY_TITLE = /\b(car accessory|auto accessory|vehicle accessory|car accessories|auto accessories|vehicle accessories|car interior|car organizer|car vacuum|car cover|car seat cover|floor mats?|steering wheel cover|roof rack|roof box|bike rack|car phone holder|car cup holder|seat cushion|trunk organizer|boot liner|carpet mat|car fragrance|car air freshener|gps navigation|sat nav|parking sensor|reverse camera|backup camera|tire inflator|tyre inflator|jump starter|emergency kit|car tool kit|automotive accessory|accessori auto|accessorio auto)\b/i;
const AUTOMOTIVE_CARE_TITLE = /\b(car wash|car shampoo|car wax|car polish|car detailing|car cleaner|interior cleaner|wheel cleaner|tire shine|tyre shine|engine oil|motor oil|brake fluid|coolant|antifreeze|transmission fluid|car care|automotive paint|car touch up paint|lavaggio auto|olio motore|liquido freni)\b/i;

const REPAIR_SERVICE_TITLE = /\b(repair service|device repair|appliance repair|phone repair|computer repair|refurbishment service|reconditioning service|electronics recycling|trade[- ]?in|buyback)\b/i;
const SPECIAL_CATEGORY_RULES = [
  ["Accessible & Adaptive Living", /\b(wheelchair|mobility scooter|rollator|walker|walking frame|walking aid|crutches|hearing aid|braille|accessible bathroom|bath transfer bench|shower chair|grab bar|raised toilet seat|lift chair|adaptive utensil|daily living aid|reachers?|reacher tool|stair lift)\b/i],
  ["Arts, Crafts & Sewing", /\b(beads?|beading|decoupage|sewing machine|sewing kit|sewing pattern|sewing fabric|fabric by the yard|fabric bolt|fabric bundle|embroidery|crochet|knitting|yarn|quilting|scrapbooking|craft kit|craft supplies|art supplies|paint set|paint brush|wooden balls|raw decoupage|stencil|needlework|jewelry making)\b/i],
  ["Business, Wholesale & Bulk Supply", /\b(wholesale|bulk supply|bulk order|business supplies|commercial supplies|retail supplies|hospitality supplies|packaging supplies|shipping supplies|pallet quantity|case pack|b2b supplies)\b/i],
  ["Energy, Solar & Electric Mobility", /\b(solar panel|solar generator|solar inverter|solar power|portable power station|power station|home battery storage|battery storage system|energy storage|ev charger|electric vehicle charger|electric bike|e[- ]bike|electric scooter|electric mobility|charge controller|off grid solar)\b/i],
  ["Food Delivery & Restaurant Orders", /\b(food delivery|restaurant delivery|meal delivery|meal kit|prepared meals|takeaway|take out|order online food|grocery delivery|supermarket delivery|catering order|restaurant voucher)\b/i],
  ["Gaming", /\b(gaming console|video game|video games|playstation|play station|ps5|ps4|xbox|nintendo switch|steam deck|gaming pc|gaming laptop|gaming headset|gaming keyboard|gaming mouse|game controller|gaming chair|vr gaming|virtual reality game)\b/i],
  ["Industrial & Scientific", /\b(3d printer|3d printing|3d printer enclosure|laboratory|lab equipment|microscope|centrifuge|spectrometer|scientific instrument|industrial machinery|industrial pump|calibration equipment|measurement instrument|test instrument|lab consumable|commercial catering equipment|personal protective equipment|workwear|industrial tool)\b/i],
  ["Musical Instruments & Studio", /\b(guitar|electric guitar|acoustic guitar|bass guitar|piano|digital piano|keyboard instrument|synthesizer|drum kit|percussion|violin|ukulele|saxophone|trumpet|midi controller|audio interface|studio monitor|recording studio|dj controller|musical instrument|music stand|guitar amplifier)\b/i],
  ["Real Estate", /\b(real estate|property for sale|property for rent|apartment for rent|apartment for sale|house for sale|house for rent|villa for sale|villa for rent|land for sale|commercial property|residential property|castle for sale|private island for sale|property listing)\b/i],
  ["Refurbished, Pre-Owned & Outlet", /\b(refurbished|certified refurbished|renewed|pre[- ]owned|second[- ]hand|used (?:laptop|computer|phone|camera|watch|jewelry|jewellery|car|vehicle)|open box|reconditioned|recertified|factory refurbished|outlet clearance)\b/i],
  ["Repair & Circular Economy", /\b(repair service|device repair|appliance repair|phone repair|computer repair|refurbishment service|reconditioning service|electronics recycling|trade[- ]?in|buyback|repair kit|screen replacement kit|recycling programme)\b/i],
  ["Security & Safety", /\b(security camera|surveillance camera|cctv|home alarm|intruder alarm|burglar alarm|smart doorbell|smart lock|access control|smoke detector|carbon monoxide detector|fire extinguisher|fire alarm|security safe|personal alarm|safety harness|protective equipment|workplace safety)\b/i],
  ["Luxury & Prestige", /\b(luxury watch|fine watch|rolex|patek philippe|audemars piguet|richard mille|cartier|van cleef|fine jewelry|fine jewellery|diamond necklace|diamond ring|diamond earrings|gold diamond|999\.9 gold|luxury car|hypercar|supercar|private jet|private helicopter|superyacht|yacht charter|luxury villa|luxury property|fine art|rare collectible|limited edition art|designer luxury)\b/i],
  ["TVs & Home Cinema", /\b(television|smart tv|oled tv|qled tv|4k tv|8k tv|projector|projector screen|home cinema|home theater|home theatre|soundbar|av receiver|surround sound|tv stand|tv mount|streaming device)\b/i]
];

export function subcategoryFor(category, product = {}) {
  const rawTitle = String(product?.title || product?.englishTitle || product?.name || "");
  const title = textOf([product?.title, product?.englishTitle, product?.name, product?.brand].join(" "));
  const evidence = textOf([product?.productType, product?.googleProductCategory, product?.sourceCategory].join(" "));
  const merchantName = textOf(product?.advertiserName || "");
  const text = title + " " + evidence;
  if (category === "Industrial & Scientific" && /\bcreality k2\b/i.test(text) && /\bair filter\b/i.test(text)) {
    return "3D Printing & Additive Manufacturing > 3D Printer Accessories";
  }
  // Fourth high-confidence pass: taxonomy-backed paths for remaining Allegro identities.
  // Latest Allegro sample: exact Amazon-style browse paths.
  if (category === "Books & Media" && /\b(miuosh|eld[oó]|wsrh|onar cbbs|w[e.]n[a.]|peja|slums attack|mielzky|pi[eę]c dwa|warszafski deszcz|[sś]liwa pe[lł]en etat|blacha fama|pih kino nocne|szad cz[lł]owiek duch|pokahontaz|rest dixon37|reto kruk|borixon|jongmen|kaczor most na rzece|dj soina|hypsteria|disco polo jesien zima|various artists|plyta cd|2cd)\b/i.test(text)) return "Music > CDs";
  if (category === "Books & Media" && /\b(steppenwolf.*live.*1970|vinyl|plyta winylowa|lp\b)\b/i.test(text)) return "Music > Vinyl Records";
  if (category === "Arts, Crafts & Sewing" && /\b(wloczka|yarn|knitting yarn)\b/i.test(text)) return "Sewing & Textiles > Yarn & Knitting";
  if (category === "Arts, Crafts & Sewing" && /\b(dzianina|tkanina|skaj|eko skora|guma dziana|sciagacz prazkowany|sciagacz gladki|panel bawelna|panel dres|nici miyuki)\b/i.test(text)) return "Sewing & Textiles > Fabrics";
  if (category === "Arts, Crafts & Sewing" && /\b(koraliki preciosa|koraliki drewniane|fusima bicone|karneol kula|bugles|promarker|zestaw akwareli|pedzle malarskie|haft wstazeczkowy|zestaw do haftu|sznurek jutowy)\b/i.test(text)) return "Crafts & Creative DIY > Beads & Jewelry Making";
  if (category === "Arts, Crafts & Sewing" && /\b(vallejo model color|zestaw akwareli cotman|promarker|pedzle malarskie)\b/i.test(text)) return "Art Supplies";
  if (category === "Sports" && /\b(mostek.*bbb|wspornik.*bbb|rog[iy] kierownicy|z[eę]batka.*sunrace|przew[oó]d hydrauliczny bbb|dunlop.*szczotek.*roweru|one tool|one loop|m wave)\b/i.test(text)) return "Cycling > Bike Components";
  if (category === "Sports" && /\b(lampki one vision|lampki.*led.*rower)\b/i.test(text)) return "Cycling > Lights & Electronics";
  if (category === "Sports" && /\b(lyzki do (?:zdejmowania )?opon|narz[eę]dzia rowerowe|zestaw szczotek.*roweru)\b/i.test(text)) return "Cycling > Pumps & Repair";
  if (category === "Sports" && /\b(kaline ppm300 pad do c[wć]icze[nń])\b/i.test(text)) return "Fitness & Gym";
  if (category === "Home & Living" && /\b(zestaw prysznicowy|bateria wannowa|zestaw wannowo prysznicowy)\b/i.test(text)) return "Bedding & Bath";
  if (category === "Home & Living" && /\b(fotel ergonomiczny biurowy|diablo chairs)\b/i.test(text)) return "Furniture > Office Furniture";
  if (category === "Health & Wellness" && /\b(orteza stawu kolanowego|stabilizator.*kolan)\b/i.test(text)) return "Medical Devices & Equipment";
  if (category === "Health & Wellness" && /\b(pulsoksymetr|oxymetr)\b/i.test(text)) return "Medical Devices & Equipment";
  if (category === "Toys & Games" && /\b(szachy.*turniejowe|szachownica)\b/i.test(text)) return "Board Games & Puzzles > Board Games";
  if (category === "Toys & Games" && /\b(model chevrolet impala|auto world.*1:64|skylanders spyro)\b/i.test(text)) return "Dolls & Figures > Action Figures";
  if (category === "Appliances" && /\b(bojler|ogrzewacz wody|podgrzewacz wody)\b/i.test(text)) return "Climate Control > Heaters";
  if (category === "Sports" && /\b(oczy 3d orange|oczy 3d.*woblery|haczyki.*mustad|ciezarek.*flat pear|ciężarek.*flat pear|fox.*flat pear|wobler rapala)\b/i.test(text)) return "Fishing > Fishing Tackle";
  if (category === "Musical Instruments & Studio" && /\b(rico la voz.*stroik|vandoren.*stroik)\b/i.test(text)) return "Instrument Accessories > Strings & Reeds";
  if (category === "Musical Instruments & Studio" && /\b(jajo jajko marakas|marakas czerwone|marakas zielone)\b/i.test(text)) return "Instruments > Drums & Percussion";
  if (category === "Toys & Games" && /\b(gra karciana uno|uno rodzinna mattel|mtg together forever)\b/i.test(text)) return "Board Games & Puzzles > Card Games";
  if (category === "Toys & Games" && /\b(skoczki paw psi patrol)\b/i.test(text)) return "Board Games & Puzzles > Board Games";
  if (category === "Toys & Games" && /\b(50649 mowiace pioro|mówiące pióro.*clementoni)\b/i.test(text)) return "Creative & Learning > Learning & Educational Toys";
  if (category === "Toys & Games" && /\b(gwh l4818 mig)\b/i.test(text)) return "Model Kits";
  if (category === "Gaming" && /\b(flat out 2 pc klucz steam)\b/i.test(text)) return "Video Games > PC Games";
  if (category === "Fashion" && /\b(meska czapka zimowa under armour)\b/i.test(text)) return "Accessories > Hats & Caps";
  if (category === "Tools & DIY" && /\b(makita duc353|pilarka lancuchowa)\b/i.test(text)) return "Power Tools > Saws";
  if (category === "Tools & DIY" && /\b(de\s*walt dck2060d2t|wiertarka wkretarka de\s*walt)\b/i.test(text)) return "Power Tools > Drills";
  if (category === "Arts, Crafts & Sewing" && /\b(sznurek bawelniany makrama|sznurek bawełniany makrama|druty prym knitpro)\b/i.test(text)) return "Sewing & Textiles > Yarn & Knitting";
  if (category === "Arts, Crafts & Sewing" && /\b(miyuki.*nici nylonowe)\b/i.test(text)) return "Crafts & Creative DIY > Beads & Jewelry Making";
  if (category === "Arts, Crafts & Sewing" && /\b(miyuki bugle)\b/i.test(text)) return "Crafts & Creative DIY > Beads & Jewelry Making";
  if (category === "Arts, Crafts & Sewing" && /\b(farba emaliowa xf16|tamiya enamel)\b/i.test(text)) return "Crafts & Creative DIY > Models & Miniatures";
  if (category === "Sports" && /\b(wieszak uchwyt rowerowy scienny|wieszak uchwyt rowerowy ścienny)\b/i.test(text)) return "Cycling > Bike Components";
  if (category === "Sports" && /\b(ochraniacze na kolana i lokcie|ochraniacze na kolana i łokcie)\b/i.test(text)) return "Accessories > Protective Accessories";
  if (category === "Home & Living" && /\b(materac 180x200)\b/i.test(text)) return "Furniture > Bedroom Furniture";
  if (category === "Health & Wellness" && /\b(glowki do szczoteczek teesa|główki do szczoteczek teesa|blaupunkt dts801 szczoteczka soniczna)\b/i.test(text)) return "Oral Hygiene > Toothbrushes";
  if (category === "Health & Wellness" && /\b(acuvue revitalens|plyn do soczewek acuvue|płyn do soczewek acuvue)\b/i.test(text)) return "Eye Care";
  if (category === "Books & Media" && /\b(gaudi encyklopedia sztuki|gaudi encykloedia sztuki)\b/i.test(text)) return "Books > Nonfiction";
  if (category === "Books & Media" && /\b(wujek sknerus donald ostatni z klanu)\b/i.test(text)) return "Books > Children's Books";
  if (category === "Books & Media" && /\b(polskie monety obiegowe.*album)\b/i.test(text)) return "Books > Nonfiction";
  // Third high-confidence pass: Amazon-style paths for products recovered from Other.
  if (category === "Arts, Crafts & Sewing" && /\b(kordonek ariadna aria|sznurek.*makram)\b/i.test(text)) return "Sewing & Textiles > Yarn & Knitting";
  if (category === "Arts, Crafts & Sewing" && /\b(single jersey|juta folk etno|papier.*scrapbookingu)\b/i.test(text)) return /\b(papier.*scrapbookingu)\b/i.test(text) ? "Crafts & Creative DIY > Paper Crafts > Scrapbooking" : "Sewing & Textiles > Fabrics";
  if (category === "Arts, Crafts & Sewing" && /\b(oczka metalowe kaletnicze)\b/i.test(text)) return "Sewing & Textiles > Needles & Notions";
  if (category === "Arts, Crafts & Sewing" && /\b(ak interactive|tamiya enamel|gunze.*flat|vallejo farba model color)\b/i.test(text)) return "Crafts & Creative DIY > Models & Miniatures";
  if (category === "Sports" && /\b(haczyki jigowe mustad|haczyki jig mustad|mustad 3277|mustad 3275|wobler rapala|rapala flat rap)\b/i.test(text)) return "Fishing > Fishing Tackle";
  if (category === "Sports" && /\b(knog lampka przod|knog lampka przód)\b/i.test(text)) return "Cycling > Lights & Electronics";
  if (category === "Sports" && /\b(linka do roweru gerda flex|gerda kombo flex)\b/i.test(text)) return "Cycling > Bike Components";
  if (category === "Sports" && /\b(adidas biustonosz sportowy)\b/i.test(text)) return "Sports Apparel > Sports Clothing";
  if (category === "Musical Instruments & Studio" && /\b(vandoren.*stroik|rico la voz.*stroik)\b/i.test(text)) return "Instrument Accessories > Strings & Reeds";
  if (category === "Musical Instruments & Studio" && /\b(rockboard flat.*kabel|ebs pcf.*kabel)\b/i.test(text)) return "Instrument Accessories > Cables & Pedals";
  if (category === "Musical Instruments & Studio" && /\b(jajo marakas|jajo jajko marakas)\b/i.test(text)) return "Instruments > Drums & Percussion";
  if (category === "Gaming" && /\b(gry na pc.*edu kids|gry na pc robaki 3d|flat out 2 pc klucz steam)\b/i.test(text)) return "Video Games > PC Games";
  if (category === "Toys & Games" && /\b(a9399 model samochodu|a9385 model samolotu|gwh l4818 mig|rwd 8 pws zestaw podarunkowy)\b/i.test(text)) return "Model Kits";
  if (category === "Electronics" && /\b(vinnic l1154|lr44 ag13|100x bateria)\b/i.test(text)) return "Phones & Tablets > Batteries & Power Supplies";
  if (category === "Electronics" && /\b(wyswietlacz lcd 4x20|wyświetlacz lcd 4x20|hd44780)\b/i.test(text)) return "Computers > Computer Components";
  if (category === "Home & Living" && /\b(worki syntetyczne do karcher|worki.*karcher.*wd2)\b/i.test(text)) return "Cleaning & Household > Cleaning Supplies";
  if (category === "Home & Living" && /\b(saneczki drewniane sklejka ozdoba)\b/i.test(text)) return "Home Décor > Seasonal Decor";
  if (category === "Tools & DIY" && /\b(makita odkurzacz vc4210m)\b/i.test(text)) return "Workshop & Safety";
  if (category === "Health & Wellness" && /\b(candica.*(hopi|konchy)|swiece do swie(c|ć)owania uszu)\b/i.test(text)) return "First Aid & Wound Care > Ear Care";
  if (category === "Health & Wellness" && /\b(orgasm control zel)\b/i.test(text)) return "Sexual Wellness & Contraception > Sexual Wellness";
  if (category === "Health & Wellness" && /\b(masc mumijo|maść mumijo)\b/i.test(text)) return "Wellness > Alternative Therapies";
  if (category === "Food & Grocery" && /\b(malina lisc maliny rozdrobniony|malina liść maliny rozdrobniony)\b/i.test(text)) return "Beverages > Tea";
  if (category === "Office & Technology" && /\b(notes format a5 okładka|notes format a5 okladka)\b/i.test(text)) return "Office Supplies > Paper";
  if (category === "Books & Media" && /\b(karykatury chrzescijanstwa|karykatury chrześcijaństwa)\b/i.test(text)) return "Books > Nonfiction";
  if (category === "Industrial & Scientific" && /レーザー彫刻機用|アクリル板/.test(rawTitle)) return "3D Printing & Additive Manufacturing > Laser Engraving Materials";
  const advertiserName = textOf(product?.advertiserName || product?.merchantName || "");
  if (category === "Beauty" && /\bblack cushion\b/i.test(text)) return "Makeup > Face Makeup";
  if (category === "Health & Wellness" && /\b(codeage.*beef liver|beef liver capsules)\b/i.test(text)) return "Nutrition > Vitamins, Minerals & Supplements > Herbal Supplements";
  if (category === "Beauty" && /\b(fragrance outlet|perfumania|fragranceshop)\b/i.test(advertiserName) && !/\b(gift card|gift voucher|coupon|discount code|vip exclusive link|surprise box)\b/i.test(text)) return "Fragrances & Perfumes";
  if (category === "Home & Living" && /\bvitajuwel\b/i.test(text)) return "Kitchen & Dining > Drinkware";
  if (category === "Fashion" && /\bunice\b/i.test(advertiserName) && /\b(elastic|headwrap|head wrap|headband|head cap|wig cap)\b/i.test(text)) return "Accessories > Hair Accessories";
  if (category === "Office & Technology" && /\babelssoft\b/i.test(advertiserName)) return "Software > Utilities";
  // Second Beauty/books backlog pass: explicit product identities from the live coverage report.
  if (category === "Books & Media" && /\b(american beauty dvd)\b/i.test(text)) return "Movies & TV > DVD";
  if (category === "Books & Media" && /\b(recepta na sukces w biznesie beauty)\b/i.test(text)) return "Books > Business & Finance";
  if (category === "Books & Media" && /\b(tensor\s*flow\.? 13 practical projects)\b/i.test(text)) return "Books > Science & Technology";
  if (category === "Health & Wellness" && /\brohto mentholatum.*eye drops\b/i.test(text)) return "Eye Care > Eye Drops & Lubricants";
  if (category === "Health & Wellness" && /\b(issa(?:\s*tm)? 4 plus|issa(?:\s*tm)? 4 fuchsia|issa(?:\s*tm)? 4 smile|issa(?:\s*tm)? 4 bundle|issa(?:\s*tm)? hybrid replacement brush head)\b/i.test(text)) return "Oral Hygiene > Toothbrushes";
  if (category === "Health & Wellness" && /\bbeauty formulas pasta\b/i.test(text)) return "Oral Hygiene > Toothpaste";
  if (category === "Beauty" && /\b(ufo(?:\s*tm)? pearl pink|ufo(?:\s*tm)? mini fuchsia|ufo(?:\s*tm)? mini pearl pink|faq(?:\s*tm)? electric mixer|faq(?:\s*tm)? gold cup)\b/i.test(text)) return "Beauty Accessories & Tools > Makeup Tools & Brushes";
  if (category === "Beauty" && /\b(foreo gift box small)\b/i.test(text)) return "Gift Sets & Vouchers";
  if (category === "Beauty" && /\b(sand sky tasmanian spring water.*neck|kate somerville.*decollete and neck|sisley paris neck cream|babor hsr.*neck and decollete)\b/i.test(text)) return "Skincare > Neck & Décolleté";
  if (category === "Beauty" && /\b(jessica mc ?clintock|ptisenbon|tartine et chocolat.*eau de senteur|dynamising water.*clarins)\b/i.test(text)) return "Fragrances & Perfumes";
  if (category === "Beauty" && /\b(la roche posay effaclar mat|illiyoon ceramide ato lotion|illiyoon ceramide ato lotion.*cream|l oreal paris revitalift.*face and neck cream|strivectin re quench water cream|ahava.*moisturizer|baxter of california.*skin recharge cream|clinique superdefense night recovery|sisley paris velvet nourishing cream|embryolisse filaderme|avene revitalizing nourishing cream|epionce.*cream|epionce renewal lite|shiseido.*advanced cream|clarins multi intensive.*day cream|elizabeth arden ceramide.*overnight)\b/i.test(text)) return "Skincare > Moisturizers";
  if (category === "Beauty" && /\b(fluff face roller|face roller.*masaz|roller do masazu twarzy)\b/i.test(text)) return "Beauty Accessories & Tools > Makeup Tools & Brushes";
  if (category === "Beauty" && /\b(ginger sugar overnight lip mask|lip mask)\b/i.test(text)) return "Skincare > Lip Care";
  if (category === "Beauty" && /\b(etude lip eye remover|lip and eye remover|makeup remover)\b/i.test(text)) return "Makeup > Makeup Removers";
  if (category === "Beauty" && /\b(peripera.*shadow palette|eye shadow palette|eyeshadow palette|quad eye color)\b/i.test(text)) return "Makeup > Eye Makeup";
  if (category === "Beauty" && /\b(iope uv shield tone up sun|sun stick|sun cream|sunscreen)\b/i.test(text)) return "Skincare > Sun Protection & Tanning";
  if (category === "Beauty" && /\b(unicharm silcot.*cotton pads|cotton pads|cotton pad)\b/i.test(text)) return "Beauty Accessories & Tools > Cotton Balls, Pads & Swabs";
  if (category === "Beauty" && /\b(cp 1 3 seconds hair ringer|hair fill up ampoule|ayunche pro the bond enhancer|redken anti snap|redken all soft|kerastase.*hair care|kerastase.*shampoo|nectar thermique)\b/i.test(text)) return "Hair Care > Hair Care Products";
  if (category === "Beauty" && /\b(sesderma sensyses cleanser|lip and eye remover|peeling foam|face cleanser)\b/i.test(text)) return "Skincare > Face Cleansers";
  if (category === "Beauty" && /\b(hera sensual nude balm|hera rouge classy|hera sensual powder matte liquid|etude glow fixing tint|laka fruity glam tint|fillerina lip plump)\b/i.test(text)) return "Makeup > Lip Makeup";
  if (category === "Beauty" && /\b(innisfree energy mask|mary and may.*mask|sulwhasoo overnight vitalizing mask|ahava mineral mud clearing facial mask|aprilskin.*wrapping mask|abib.*collagen gel mask|dr althea.*clear pad|missha.*spot correcting tone up ampoule pads)\b/i.test(text)) return "Skincare > Face Skincare";
  if (category === "Beauty" && /\b(iope pdrn caffeine shot|skin ceuticals glycolic 10|la prairie.*peel|pdrn.*ampoule|serum|ampoule)\b/i.test(text)) return "Skincare > Serums & Essences";
  if (category === "Beauty" && /\b(utena.*milky gloss gel|texture rewind.*styling paste|redken.*styling paste)\b/i.test(text)) return "Hair Care > Hair Styling Products";
  if (category === "Beauty" && /\b(masquintense soin haute concentration|kerastase.*mask)\b/i.test(text)) return "Hair Care > Hair Care Products";
  // Beauty, oral-care and technology subcategory completion from the current audit.
  if (category === "Toys & Games" && /\b(tv series tarot|tarot deck)\b/i.test(text)) return "Board Games & Puzzles > Card Games";
  if (category === "Office & Technology" && /\b(nakamichi velcro tie|velcro tie for organizing.*cables)\b/i.test(text)) return "IT Accessories > Cables & Adapters";
  if (category === "Industrial & Scientific" && /\b(tweezers.*electronics esd|pęseta electronics esd)\b/i.test(text)) return "Lab & Scientific Equipment > Testing & Measurement";
  if (category === "Beauty" && /\b(luna(?:\s*tm)? 4 body)\b/i.test(text)) return "Skincare > Body Skincare";
  if (category === "Beauty" && /\b(innisfree retinol green tea pdrn skinbooster ampoule)\b/i.test(text)) return "Skincare > Serums & Essences";
  if (category === "Beauty" && /\b(innisfree collagen green tea ceramide bounce cream)\b/i.test(text)) return "Skincare > Moisturizers";
  if (category === "Beauty" && /\b(bear(?:\s*tm)? fuchsia|bear(?:\s*tm)? 2|bear(?:\s*tm)? mini|faq(?:\s*tm)? 102|ufo(?:\s*tm)? 3|ufo(?:\s*tm)? fuchsia|luna(?:\s*tm)? 5 led|kiwi(?:\s*tm)? derma|iris(?:\s*tm)? 2|gua sha|jade gua sha|gua sha massager)\b/i.test(text)) return "Beauty Accessories & Tools > Makeup Tools & Brushes";
  if (category === "Beauty" && /\b(luna(?:\s*tm)? (?:3|4|5|play)|ufo(?:\s*tm)? 2|faq(?:\s*tm)? 221|faq(?:\s*tm)? silicone cleaning spray|iris(?:\s*tm)? magenta)\b/i.test(text)) return "Beauty Accessories & Tools > Makeup Tools & Brushes";
  if (category === "Health & Wellness" && /\b(issa(?:\s*tm)? (?:mini 3|4 smile|4 fuchsia|tongue cleaner|hybrid))\b/i.test(text)) return "Oral Hygiene > Toothbrushes";
  if (category === "Health & Wellness" && /\b(peach(?:\s*tm)? 2)\b/i.test(text)) return "Shaving, Epilation & Hair Removal > Hair Removal Devices";
  if (category === "Health & Wellness" && /\bbeauty formulas\b/i.test(text)) return /\b(niciowy|dental floss|active ni[cć])\b/i.test(text) ? "Oral Hygiene > Dental Floss" : /\b(szczoteczki|interdental)\b/i.test(text) ? "Oral Hygiene > Interdental Brushes" : "Oral Hygiene > Toothpaste";
  if (category === "Beauty" && /\b(faq(?:\s*tm)? microneedling patches for under eyes)\b/i.test(text)) return "Skincare > Eye Treatments";
  if (category === "Beauty" && /\b(elemis pro collagen neck|neck and decollete balm|neck & decollete)\b/i.test(text)) return "Skincare > Neck & Décolleté";
  if (category === "Beauty" && /\b(vichy.*antyperspirant|antyperspirant 48h|antiperspirant)\b/i.test(text)) return "Bath & Body > Deodorants";
  if (category === "Beauty" && /\b(clinique.*take the day off|cleansing balm)\b/i.test(text)) return "Skincare > Face Cleansers";
  if (category === "Beauty" && /\b(clinique foaming body gel|foaming body gel|body wash|shower gel)\b/i.test(text)) return "Bath & Body > Body Wash & Shower Gel";
  if (category === "Beauty" && /\b(espoir water splash sun cream|sun cream ceramide|sun cream|sunscreen)\b/i.test(text)) return "Skincare > Sun Protection & Tanning";
  if (category === "Beauty" && /\b(sand & sky.*hydration boost cream|clarins extra firming night|estee lauder.*moisture gel creme|estee lauder nightwear|jane iredale.*face moisturizer|abib.*pdrn.*cream|skin1004.*cream)\b/i.test(text)) return "Skincare > Moisturizers";
  if (category === "Beauty" && /\b(sulwhasoo clarifying mask|kiwi(?:\s*tm)? active pore|blackhead mask|ayunche derma calming mask)\b/i.test(text)) return "Skincare > Face Skincare";
  if (category === "Beauty" && /\b(hera rouge classy refill|hera sensual tinted shine|etude fixing tint|lip potion|lip makeup)\b/i.test(text)) return "Makeup > Lip Makeup";
  if (category === "Beauty" && /\b(etude line fix brush liner|hera quad eye color|eye color|brush liner)\b/i.test(text)) return "Makeup > Eye Makeup";
  if (category === "Beauty" && /\b(too cool for school.*rodin shading|shading master|face shading)\b/i.test(text)) return "Makeup > Face Makeup";
  if (category === "Beauty" && /\b(amore seongsu brush|highlight brush|lip brush|makeup brush)\b/i.test(text)) return "Beauty Accessories & Tools > Makeup Tools & Brushes";
  if (category === "Beauty" && /\b(ilso.*saving cotton pad|saving cotton pad|cotton pad)\b/i.test(text)) return "Beauty Accessories & Tools > Cotton Balls, Pads & Swabs";
  if (category === "Beauty" && /\b(ayunche rebalancing mini kit|ayunche.*moist type)\b/i.test(text)) return "Hair Care > Hair Care Products";
  if (category === "Beauty" && /\b(jessica mcclintock|terre d hermes|terres d hermes|parfume spray|perfume spray)\b/i.test(text)) return "Fragrances & Perfumes";
  if (category === "Beauty" && /\b(bulgarian rose|green tea)\b/i.test(text)) return "Skincare > Face Skincare";
  if (category === "Beauty" && /\b(manuka honey|kiwi(?:\s*tm)? active pore|face mask)\b/i.test(text)) return "Skincare > Face Skincare";
  if (category === "Health & Wellness" && /\b(issa|toothbrush|tongue cleaner|beauty formulas.*(niciowy|interdental|szczoteczki|active ni[cć]))\b/i.test(text)) return "Oral Hygiene > Toothbrushes";
  if (category === "Health & Wellness" && /\b(beauty formulas.*(niciowy|nici|mint waxed)|dental floss|niciowykałaczki)\b/i.test(text)) return "Oral Hygiene > Dental Floss";
  if (category === "Health & Wellness" && /\b(beauty formulas active szczoteczki|interdental brush|szczoteczki.*0 45mm|szczoteczki.*0 6mm)\b/i.test(text)) return "Oral Hygiene > Interdental Brushes";
  if (category === "Health & Wellness" && /\b(nutrafol|dht support nutraceutical)\b/i.test(text)) return "Nutrition > Vitamins, Minerals & Supplements";
  if (category === "Books & Media" && /\b(really as many as 130 columns|high performance python|tensor\s*flow 13 practical projects)\b/i.test(text)) return "Books > Science & Technology";
  if (category === "Books & Media" && /\b(czarnohora)\b/i.test(text)) return "Books > Travel & Geography";
  // Subcategory completion for the high-volume Electronics and Beauty queues.
  if (category === "Office & Technology" && /\b(abelssoft file organizer|organize your computer)\b/i.test(text)) return "Software > Utilities";
  if (category === "Office & Technology" && /\b(anker soundcore work|typeless|ai note taker|voice dictation)\b/i.test(text)) return "Office Electronics > Conference Equipment";
  if (category === "Office & Technology" && /\b(hp 653 black ink|3ym75ae)\b/i.test(text)) return "Office Supplies > Printer Supplies";
  if (category === "Office & Technology" && /\b(tensor\s*flow|high performance python)\b/i.test(text)) return "Software > Productivity";
  if (category === "Automotive" && /\b(rexing 4 port tesla docking station|tesla docking station)\b/i.test(text)) return "Car Accessories > Interior Accessories";
  if (category === "TVs & Home Cinema" && /\b(portable tv for the kitchen|14 usb hdmi antenna)\b/i.test(text)) return "Televisions";
  if (category === "Energy, Solar & Electric Mobility" && /\b(ks 3000|ks 10000e|hybrid generator set|konner sohnen.*generator)\b/i.test(text)) return "Power Generation > Generators";
  if (category === "Appliances" && /\b(electronic kitchen scale|glass glasscale precise touch)\b/i.test(text)) return "Kitchen Appliances";
  if (category === "Security & Safety" && /\b(eufy fami\s?lock|fami\s?lock s3 max)\b/i.test(text)) return "Home & Business Security > Access Control";
  if (category === "Security & Safety" && /\b(satel alarm|perfecta 16 lte|alarm set.*bosch|bosch sms sensors)\b/i.test(text)) return "Home & Business Security > Alarm Systems";
  if (category === "Home & Living" && /\b(eufy permanent outdoor lights|permanent outdoor lights e22)\b/i.test(text)) return "Lighting > Outdoor Lighting";
  if (category === "Sports" && /\b(lampa camping ledlenser|ledlenser ml6 connect)\b/i.test(text)) return "Camping & Outdoor > Hiking Gear";
  if (category === "Sports" && /\b(powerful led flashlight xhp160|tactical led flashlight)\b/i.test(text)) return "Hunting > Hunting Accessories";
  if (category === "Electronics" && /\b(pasek|strap|bracelet).*(huawei watch|samsung gear|galaxy watch)|\b(huawei watch|samsung gear|galaxy watch).*(strap|pasek|bracelet)\b/i.test(text)) return "Wearable Technology > Wearable Accessories";
  if (category === "Electronics" && /\b(ladowarka usb.*samsung galaxy watch|charger.*samsung galaxy watch|watch active.*charger)\b/i.test(text)) return "Wearable Technology > Wearable Accessories";
  if (category === "Electronics" && /\b(soundcore 1 black|soundcore speaker)\b/i.test(text)) return "Audio > Speakers";
  if (category === "Electronics" && /\b(new asus f541m 30pin lcd ribbon cable|lcd ribbon cable|ribbon cable)\b/i.test(text)) return "Computers > Computer Components";
  if (category === "Electronics" && /\b(sennheiser.*(sponges covers|cushion covers)|px100 px200 mm100)\b/i.test(text)) return "Audio > Audio Accessories";
  if (category === "Electronics" && /\b(original battery dell|dell yrd d6|yrdd6|inspiron.*battery)\b/i.test(text)) return "Computers > Computer Components";
  if (category === "Electronics" && /\b(duracell.*alkaline batteries|lr14 c r14)\b/i.test(text)) return "Phones & Tablets > Batteries & Power Supplies";
  if (category === "Industrial & Scientific" && /\b(tweezers.*electronics esd|esd 110mm|pęseta electronics)\b/i.test(text)) return "Lab & Scientific Equipment > Testing & Measurement";
  if (category === "Electronics" && /\b(cable 2rca|2 rca cinch|prolink exclusive)\b/i.test(text)) return "Audio > Audio Accessories";
  if (category === "Electronics" && /\b(memory card 64gb microsd|microsd goodram|memory card)\b/i.test(text)) return "Computers > Storage & Memory";
  if (category === "Electronics" && /\b(portable radio ltc|ltc retro sona|ltc retro nida)\b/i.test(text)) return "Audio > Home Audio";
  if (category === "Automotive" && /\b(pioneer mvh s120ub|radio samochodowe mp3 flac)\b/i.test(text)) return "Vehicle Electronics > Car Audio";
  if (category === "Electronics" && /\b(dc power extension cable|wgt 5 5 2 1)\b/i.test(text)) return "Phones & Tablets > Chargers & Cables";
  if (category === "Beauty" && /\b(luna(?:\s*tm)? 4 body|peach perfect)\b/i.test(text)) return "Skincare > Body Skincare";
  if (category === "Beauty" && /\b(igoggles protective glasses|uva uvb)\b/i.test(text)) return "Skincare > Sun Protection & Tanning";
  if (category === "Beauty" && /\b(bear(?:\s*tm)? fuchsia|bear(?:\s*tm)? 2|bear(?:\s*tm)? mini|faq(?:\s*tm)? 102 topaz|ufo(?:\s*tm)? 3 mini|ufo(?:\s*tm)? fuchsia)\b/i.test(text)) return "Skincare > Face Skincare";
  if (category === "Beauty" && /\b(vichy homme antyperspirant|antyperspirant w kulce|deodorant)\b/i.test(text)) return "Bath & Body > Deodorants";
  if (category === "Health & Wellness" && /\b(issa(?:\s*tm)? hybrid|issa(?:\s*tm)? mini|issa(?:\s*tm)? 4 plus|issa(?:\s*tm)? tongue cleaner|tongue cleaner cool black)\b/i.test(text)) return "Oral Hygiene > Toothbrushes";
  if (category === "Beauty" && /\b(faq(?:\s*tm)? ritual jar)\b/i.test(text)) return "Beauty Accessories & Tools > Makeup Bags & Organizers";
  if (category === "Health & Wellness" && /\b(peach(?:\s*tm)? 2 peach|peach(?:\s*tm)? 2.*hair removal)\b/i.test(text)) return "Shaving, Epilation & Hair Removal > Hair Removal Devices";
  if (category === "Beauty" && /\b(unice plus vip|vip 90 days)\b/i.test(text)) return "Gift Sets & Vouchers";
  if (category === "Beauty" && /\b(manuka honey)\b/i.test(text)) return "Skincare > Face Skincare";
  if (category === "Health & Wellness" && /\b(nutrafol.*(defense|longevity)|dht support nutraceutical)\b/i.test(text)) return "Nutrition > Vitamins, Minerals & Supplements";
  if (category === "Beauty" && /\b(iris(?:\s*tm)? 2 fuchsia)\b/i.test(text)) return "Skincare > Eye Treatments";
  if (category === "Beauty" && /\b(cnp laboratory.*pdrn|pdrn ampule|espada bha pha)\b/i.test(text)) return "Skincare > Serums & Essences";
  if (category === "Beauty" && /\b(skin1004.*pdrn|abib.*pdrn|pdrn.*cream)\b/i.test(text)) return "Skincare > Moisturizers";
  if (category === "Books & Media" && /\b(czarnohora)\b/i.test(text)) return "Books > Travel & Geography";
  if (category === "Arts, Crafts & Sewing" && /\b(braided bobbin cord|bobbin cord 3mm)\b/i.test(text)) return "Crafts & Creative DIY";
  // Fifth backlog pass: subcategory mappings for the latest product identities.
  if (category === "Books & Media" && /\b(wielka kolekcja komiksow marvela|marvel.*thor|opowiesc o poczatku|kolorowe perypetie smerfow|smurfs.*dzungla)\b/i.test(text)) return "Books > Fiction";
  if (category === "Books & Media" && /\b(zeamsone|w e n a montana max|young multi|zyt toster|peja|slums attack)\b/i.test(text)) return "Music > CDs";
  if (category === "Home & Living" && /\b(olejek zapachowy zapach swiat|olejek zapachowy.*boze narodzenie)\b/i.test(text)) return "Cleaning & Household > Air Fresheners";
  if (category === "Fashion" && /\b(naszywka termo haftowana|naszywka.*100x35mm|naszywka termiczna)\b/i.test(text)) return "Accessories";
  if (category === "Arts, Crafts & Sewing" && /\b(naklejki piankowe|naklejki z filcu|dziurkacz ozdobny)\b/i.test(text)) return "Crafts & Creative DIY > Paper Crafts";
  if (category === "Arts, Crafts & Sewing" && /\b(oczka metalowe z podkladka|eyelets with washer)\b/i.test(text)) return "Sewing & Textiles > Needles & Notions";
  if (category === "Arts, Crafts & Sewing" && /\b(hugo duze scinki|tkanina obiciowa hugo|scianki skrawki koncowki|sciagacz prazkowany|sciagacz gladki|panel bawelna|panel dres|legendy lasu zima|wilk boho|mis cool na pasach)\b/i.test(text)) return "Sewing & Textiles > Fabrics";
  if (category === "Arts, Crafts & Sewing" && /\b(ak interactive|weathering kredka|dark streaking grime|chipping|earth brown|red primer)\b/i.test(text)) return "Crafts & Creative DIY > Models & Miniatures";
  if (category === "Musical Instruments & Studio" && /\b(d addario ej43|d addario exp115|olympia hqe|struny elektryczne 10 52|struny elektryczne 11 49)\b/i.test(text)) return "Instrument Accessories > Strings & Reeds";
  if (category === "Musical Instruments & Studio" && /\b(krazek podstawka na nozke wiolonczelowa)\b/i.test(text)) return "Instrument Accessories > Cases & Stands";
  if (category === "Health & Wellness" && /\b(szczoteczka soniczna|szczoteczka wybielajaca|white\s?wash ag)\b/i.test(text)) return "Oral Hygiene > Toothbrushes";
  if (category === "Health & Wellness" && /\b(medyczny pulsoksymetr|pulsometr oximeter|napalcowy oximeter)\b/i.test(text)) return "Medical Devices & Equipment > Pulse Oximeters";
  if (category === "Health & Wellness" && /\b(kurtka uciskowa 16 komorowa|kurtka na klatke piersiowa oraz rece|pressmatic pm 24000d)\b/i.test(text)) return "Medical Devices & Equipment > Compression Garments";
  if (category === "Sports" && /\b(srut jsb exact|srut jsb jumbo|srut.*wiatrowek)\b/i.test(text)) return "Hunting > Hunting Accessories";
  if (category === "Sports" && /\b(spro power spod|kolowrotek spro)\b/i.test(text)) return "Fishing > Reels";
  if (category === "Fashion" && /\b(buty do tanca taneczne|buty taneczne latino|buty do tanca.*cyrkoniami)\b/i.test(text)) return "Shoes > Formal Shoes";
  if (category === "Sports" && /\b(szczotka do czyszczenia super b|super b.*freewheel|chain cleaning brush)\b/i.test(text)) return "Cycling > Pumps & Repair";
  if (category === "Sports" && /\b(m tac naszywka taktyczna|naszywka taktyczna rzep pvc|valknut laser cut)\b/i.test(text)) return "Hunting > Tactical Gear & Accessories";
  // Fourth backlog pass: Amazon-style subcategory mappings.
  if (category === "Home & Living" && /\b(shungite|water filter|water filtration media)\b/i.test(text)) return "Home Improvement > Plumbing";
  if (category === "Books & Media" && /\b(mom maria natalia|warzywniak|iliada|fabryka jutra|wersal prawo krwi|dar ks arkadiusz|milosc ks arkadiusz)\b/i.test(text)) return "Books > Nonfiction";
  if (category === "Fashion" && /\b(reebok reversible cross\s?fit top bra)\b/i.test(text)) return "Women's Clothing > Activewear";
  if (category === "Arts, Crafts & Sewing" && /\b(duze nozyczki krawieckie|nozyczki krawieckie|igly do grubego haftu|john james.*haftu)\b/i.test(text)) return "Sewing & Textiles > Needles & Notions";
  if (category === "Arts, Crafts & Sewing" && /\b(sznurek makrama|sznurek.*makramy|bobbiny.*makrama)\b/i.test(text)) return "Crafts & Creative DIY";
  if (category === "Arts, Crafts & Sewing" && /\b(wykrojnik dies saksofon|die cutting|wykrojnik)\b/i.test(text)) return "Crafts & Creative DIY > Paper Crafts";
  if (category === "Home & Living" && /\b(klamerki drewniane|wooden clothespins)\b/i.test(text)) return "Cleaning & Household > Laundry Organization";
  if (category === "Health & Wellness" && /\b(sanitas poduszka elektryczna|electric heating pad|poduszka elektryczna)\b/i.test(text)) return "First Aid & Wound Care > Hot & Cold Therapies";
  if (category === "Health & Wellness" && /\b(spray do czyszczenia.*aparatu|hearing aid cleaning spray)\b/i.test(text)) return "Medical Devices & Equipment";
  if (category === "Tools & DIY" && /\b(trojnik rozgalezienie|tr[óo]jnik|silownik amb162|danfoss.*actuator)\b/i.test(text)) return "Plumbing & Electrical Supplies > Pipes & Fittings";
  if (category === "Toys & Games" && /\b(a9402 model samochodu|citroen 2 cv model|model car kit)\b/i.test(text)) return "Model Kits";
  if (category === "Gaming" && /\b(pikmin 3 deluxe switch|pikmin 3 deluxe)\b/i.test(text)) return "Video Games";
  if (category === "Sports" && /\b(srut jsb exact jumbo|pellets.*air gun|srut.*wiatrowek|airgun pellets)\b/i.test(text)) return "Hunting > Hunting Accessories";
  if (category === "Sports" && /\b(karpiowe tri pod|anaconda x covery pod|stanowisko tri pod|carp rod pod)\b/i.test(text)) return "Fishing > Fishing Tackle";
  if (category === "Fashion" && /\b(przypinka albania flaga|przypinka algieria|pins flaga|flag lapel pin)\b/i.test(text)) return "Accessories";
  if (category === "Books & Media" && /\b(peja slums attack|peja remisja|eldo 27 reedycja|donguralesko latajace ryby)\b/i.test(text)) return "Music > CDs";
  if (category === "Sports" && /\b(akumulator bateria li\s?po|li\s?po 7 4v 2600mah|airsoft.*lipo battery|battery.*airsoft)\b/i.test(text)) return "Hunting > Tactical Gear & Accessories";
  if (category === "Musical Instruments & Studio" && /\b(evans e14er15 e ring|e ring.*drum|drum dampener ring)\b/i.test(text)) return "Instrument Accessories";
  if (category === "Tools & DIY" && /\b(laser krzyzowy 3x360 leica|leica lino l6rs|cross line laser level)\b/i.test(text)) return "Measuring & Inspection > Laser Levels";
  if (category === "Musical Instruments & Studio" && /\b(vandoren sr204|stroik do sax|sax sopran reed|d addario exp115|struny elektryczne 11 49)\b/i.test(text)) return "Instrument Accessories > Strings & Reeds";
  if (category === "Office & Technology" && /\bsticky notes bookmarks star wars\b/i.test(text)) return "Office Supplies > Desk Accessories";
  // Third backlog pass: subcategory paths for high-confidence products.
  if (category === "Sports" && /\b(felt wipers|przecieraki filcowe|air gun barrel|tactical led flashlight|latarka taktyczna|latarka ledlenser ml6|camping led)\b/i.test(text)) return "Hunting > Hunting Accessories";
  if (category === "Tools & DIY" && /\b(elastic rope expander|rubber for tarpaulins|rope for tarpaulin)\b/i.test(text)) return "Building Materials & Hardware > Fasteners & Fixings";
  if (category === "Books & Media" && /\b(i m on fire for you|seduce me abbie glines|sandy part 2|villa under a crazy star|the happiness trigger|codzienna medytacja|where you no longer feel fear)\b/i.test(text)) return "Books > Fiction";
  if (category === "Books & Media" && /\b(sticky notes bookmarks star wars|what about poland|shades of nature|perfect manners|nutrition modern nutrition knowledge|culinary album|manewry mixtape|wiersze wasci|miodzio hodowac pszczoly|my little primer shapes)\b/i.test(text)) return "Books > Nonfiction";
  if (category === "Books & Media" && /\b(europe for holidays|idea croatia)\b/i.test(text)) return "Books > Travel & Geography";
  if (category === "Books & Media" && /\b(esy floresy zezi|and stop smoke)\b/i.test(text)) return "Books > Children's Books";
  if (category === "Fashion" && /\b(open ear hooks|bo 09|earrings|bigle otwarte)\b/i.test(text)) return "Jewelry > Earrings";
  if (category === "Fashion" && /\b(wedding rings|zlot[e]? obraczki|comfort fit model op 2)\b/i.test(text)) return "Jewelry > Rings";
  if (category === "Industrial & Scientific" && /\b(disposable non woven caps|czepki z wlokniny)\b/i.test(text)) return "Workwear & PPE > Protective Clothing";
  if (category === "Security & Safety" && /\b(central unit 230v pcb radio|centrala sterujaca do bramy|proteco q60s|gate control unit)\b/i.test(text)) return "Home & Business Security > Access Control";
  if (category === "Gaming" && /\b(assassin s creed valhalla|assassin creed.*dlc|droga berserka dlc)\b/i.test(text)) return "Video Games > Digital Games & Gift Cards";
  if (category === "Pets" && /\b(horse warming ointment|horse cooling ointment|konska masc)\b/i.test(text)) return "Pet Grooming & Health";
  if (category === "Arts, Crafts & Sewing" && /\b(sewing set needles threads case|zestaw do szycia|zestaw krawiecki|dzianina kolor rozowy|knitted fabric|blok akwarelowy canson|canson xl watercolor)\b/i.test(text)) return "Sewing & Textiles";
  if (category === "Industrial & Scientific" && /\b(erko pr 33 z5|universal hand press|set of dies|wycinak erko)\b/i.test(text)) return "Industrial Machinery > Manufacturing Equipment";
  if (category === "Musical Instruments & Studio" && /\b(rico plasticover clarinet reed|clarinet reed|stroik do klarnetu)\b/i.test(text)) return "Instruments > Wind Instruments";
  if (category === "Health & Wellness" && /\b(obturator.*glasses|pink cover placed on glasses|zaslepka do okularow)\b/i.test(text)) return "Eye Care > Vision Accessories";
  if (category === "Health & Wellness" && /\b(adler ad 7427|electric hot water bottle|termofor elektryczny)\b/i.test(text)) return "First Aid & Wound Care > Hot & Cold Therapies";
  if (category === "Health & Wellness" && /\b(zasilacz do cisnieniomierzy omron|omron m2 m3 m4 m6 m7 power adapter)\b/i.test(text)) return "Medical Devices & Equipment > Diagnostic & Monitoring Devices";
  if (category === "Sports" && /\b(plozy hokejowe|hockey skates|croxer optima exima)\b/i.test(text)) return "Ice Skating > Ice Skates";
  if (category === "Sports" && /\b(undercarp stopery plywajaca kukurydza|stopery do kulek|fishing corn stopper)\b/i.test(text)) return "Fishing > Fishing Tackle";
  if (category === "Tools & DIY" && /\b(rozdzielacz capricorn do podlogowki|manifold heating|rozdzielacz do ogrzewania podlogowego)\b/i.test(text)) return "Plumbing & Electrical Supplies > Pipes & Fittings";
  if (category === "Sports" && /\b(rakieta tenisowa dla dzieci babolat|babolat pure drive 25 junior)\b/i.test(text)) return "Tennis > Tennis Rackets";
  if (category === "Food & Grocery" && /\b(oplatki wigilijne|christmas wafer)\b/i.test(text)) return "Pantry Staples > Canned & Packaged Foods";
  if (category === "Arts, Crafts & Sewing" && /\b(blok akwarelowy canson|canson xl watercolor|watercolor block)\b/i.test(text)) return "Art Supplies > Drawing & Sketching";
  if (category === "Sports" && /\b(bbb bbo 85 suport|bottomfit 24mm|mtb bottom bracket)\b/i.test(text)) return "Cycling > Bike Components";
  if (category === "Home & Living" && /\b(olejek zapachowy 12ml|naturalne aromaty|aromatyczny olejek|fragrance oil 12ml)\b/i.test(text)) return "Cleaning & Household > Air Fresheners";
  // Amazon-style subcategory paths for the latest verified backlog identities.
  if (category === "Sports" && /\b(koszyk druciany|koszyczek druciany|koszyk zanetow|koszyczek zanetow|sp[łl]awik|live bait float|swinger bite indicator|pudelko na akcesoria wedkarskie|baza do parasola wedkarskiego|gst net holder|dumbells mckarp|mckarp.*bait)\b/i.test(text)) return "Fishing > Fishing Tackle";
  if (category === "Sports" && /\b(okuma rtx|fishing reel|rear hub.*dartmoor|dartmoor reel|rowerowa piasta)\b/i.test(text)) return /\b(reel|okuma)\b/i.test(text) ? "Fishing > Reels" : "Cycling > Bike Components";
  if (category === "Sports" && /\b(kellys pacific.*water bottle basket|koszyk na bidon.*kellys)\b/i.test(text)) return "Cycling > Bike Components";
  if (category === "Sports" && /\b(manto tape wraps|bandaze bokserskie|bandaże bokserskie)\b/i.test(text)) return "Boxing > Protective Equipment";
  if (category === "Sports" && /\b(pit bull rashguard|rashguard longsleeve|reebok.*crossfit top)\b/i.test(text)) return "Sports Apparel > Sports Clothing";
  if (category === "Arts, Crafts & Sewing" && /\b(welna czesankowa|czesanka filc|filcowanie)\b/i.test(text)) return "Crafts & Creative DIY";
  if (category === "Arts, Crafts & Sewing" && /\b(solabela artist brushes|artist brushes|paint brushes)\b/i.test(text)) return "Art Supplies > Paints & Brushes";
  if (category === "Arts, Crafts & Sewing" && /\b(stemple silikonowe|silicone stamps|hot glue stick|glitter self adhesive tape|glitter tape|nozyczki do papieru biurowe|fiskars office paper scissors)\b/i.test(text)) return "Crafts & Creative DIY";
  if (category === "Fashion" && /\b(koszula meska defender|defender mk2 tropical)\b/i.test(text)) return "Men's Clothing > Shirts";
  if (category === "Home & Living" && /\b(kabina prysznicowa skladana|shower cabin|shower enclosure)\b/i.test(text)) return "Home Improvement > Plumbing";
  if (category === "Home & Living" && /\b(glass figurine|figurka szklana|szklana figurka|car engraving pendant|zawieszka grawerowana)\b/i.test(text)) return "Home Décor > Decorative Objects";
  if (category === "Toys & Games" && /\b(uno flip|saboteur duel|mtg.*token|saproling token)\b/i.test(text)) return "Board Games & Puzzles > Card Games";
  if (category === "Toys & Games" && /\b(kangaroo charades|grylls bear shark attack)\b/i.test(text)) return "Board Games & Puzzles > Board Games";
  if (category === "Toys & Games" && /\b(gra sylaby nauka czytania|learning to read|piramida wieza edukacyjna)\b/i.test(text)) return "Creative & Learning > Learning & Educational Toys";
  if (category === "Industrial & Scientific" && /\b(spawarka|weldman power arc|migomat|mig 330w|welding machine)\b/i.test(text)) return "Industrial Machinery > Welding Equipment";
  if (category === "Industrial & Scientific" && /\b(disposable protective gloves|rekawice ochronne|protective gloves|czepki medyczne)\b/i.test(text)) return "Workwear & PPE > Protective Clothing";
  if (category === "Industrial & Scientific" && /\b(white nut with ring|pp nut with warranty ring|fi18 thread|technical hose|waz techniczny|afriso.*mixing valve|zawor mieszajacy)\b/i.test(text)) return "Industrial Machinery";
  if (category === "Garden" && /\b(evening primrose|wiesiolek.*nasiona|astron evening primrose)\b/i.test(text)) return "Gardening > Seeds & Bulbs";
  if (category === "Health & Wellness" && /\b(pau darco|milk thistle|ostropest|root teasel|korzen szczeć|elecampane|oman korzen|gojnik|lebanese sage tea|vitacolloids|srebro koloidalne|nano srebro)\b/i.test(text)) return "Nutrition > Vitamins, Minerals & Supplements";
  if (category === "Health & Wellness" && /\b(dental floss|nic dentystyczna)\b/i.test(text)) return "Oral Hygiene > Dental Floss";
  if (category === "Health & Wellness" && /\b(cupping cups|banki akupunkturowe|acupuncture)\b/i.test(text)) return "Wellness > Alternative Therapies";
  if (category === "Musical Instruments & Studio" && /\b(agogo|guiro|jingle stick|castanet|kastaniety)\b/i.test(text)) return "Instruments > Drums & Percussion";
  if (category === "Musical Instruments & Studio" && /\b(yamaha pa 130|yamaha pa130a|yamaha pa 130b|power supply)\b/i.test(text)) return "Instrument Accessories";
  if (category === "Musical Instruments & Studio" && /\b(presto cover|pokrowiec na gitare)\b/i.test(text)) return "Instrument Accessories > Cases & Stands";
  if (category === "Books & Media" && /\b(steppenwolf live|vinyl record|\blp\b)\b/i.test(text)) return "Music > Vinyl Records";
  if (category === "Books & Media" && /\b(na czasie jesien|hity na czasie|\bcd\b)\b/i.test(text)) return "Music > CDs";
  if (category === "Books & Media" && /\b(cutting edge|textbook|exercise book|pre intermediate|upper intermediate)\b/i.test(text)) return "Books > Education & Reference";
  if (category === "Books & Media" && /\b(manga|my hero academia|seraph of the end|no game no life)\b/i.test(text)) return "Books > Fiction";
  if (category === "Books & Media" && /\b(modnie i trampki|klimat to o czym dorosli|36 questions|the nemesis|really as many as 130|attention anger|zygmunt bauman|where you no longer feel fear|cormoran strike|pan tadeusz|365 facts about bees)\b/i.test(text)) return "Books > Nonfiction";

  if (category === "Home & Living" && SHOE_STORAGE_TITLE.test(text)) return "Storage & Organization";
  if (category === "Fashion" && SHOE_CARE_TITLE.test(text)) return "Accessories";
  if (category === "Fashion" && SHOE_BAG_TITLE.test(text)) return "Bags & Luggage";
  if (category === "Beauty" && HAIR_APPAREL_TITLE.test(text)) return "Hair Care > Wigs & Hair Extensions";

  if (category === "Babies" && BABY_SHOE_TITLE.test(text) && !FOOTWEAR_ACCESSORY_TITLE.test(text)) {
    if (/pre[- ]walker/.test(text)) return "Baby Shoes > Pre-Walker Shoes";
    if (/soft sole/.test(text)) return "Baby Shoes > Soft Sole Shoes";
    return "Baby Shoes";
  }

  if (category === "Sports" && RUNNING_ACCESSORY_TITLE.test(text)) return "Running";
  if (category === "Sports" && !/padel iberico/.test(merchantName) && SPORTS_FOOTWEAR_TITLE.test(text)) {
    if (/\b(tennis|court)\b/i.test(text)) return "Tennis > Tennis Shoes";
    if (/\b(running|trail)\b/i.test(text)) return "Running > Running Shoes";
    return "Sports Apparel > Sports Footwear";
  }

  // Kaiya Baby's joined feed is a specialist infant-clothing catalogue.
  // Give its sleep sacks and clothing explicit Amazon-style browse paths.
  if (category === "Babies" && /kaiya baby/.test(merchantName)) {
    if (/sleep sack|sleep suit sack|sleepwear|pajama|pyjama|sleeper/.test(text)) return "Baby Clothing > Baby Sleepwear";
    if (/bodysuit|romper|sleepsuit/.test(text)) return "Baby Clothing > Baby Bodysuits";
    return "Baby Clothing";
  }

  // Padel Iberico ES is a specialist padel/sports retailer. Its products
  // should remain discoverable in Sports even when titles omit "padel".
  if (category === "Sports" && /padel iberico/.test(merchantName)) {
    if (/racket|racquet|pala|raqueta/.test(text)) return "Padel > Padel Rackets";
    if (/ball|pelota/.test(text)) return "Padel > Padel Balls";
    if (/paletero|padel bag|racket bag|bolso|bag/.test(text)) return "Padel > Padel Bags";
    if (/shoe|shoes|sneaker|zapatilla|footwear/.test(text)) return "Sports Apparel > Sports Footwear";
    if (/camiseta|sudadera|pantalon|shorts?|skirt|falda|polo|t shirt|shirt|clothing|apparel|leggings|jogger|jersey/.test(text)) return "Sports Apparel > Sports Clothing";
    if (/protector|overgrip|grip|wristband|headband|accessor|accesorio|muñequera|munequera/.test(text)) return "Padel > Padel Accessories";
    return "Padel";
  }


  if (category === "Sports" && /\b(koszyk zanetow(?:y|a|e)|koszyczek zanetow(?:y|a|e)|koszyk do zanety|koszyczek do zanety)\b/i.test(text)) return "Fishing > Fishing Tackle";
  if (category === "Sports" && /\b(koszulka do biegania|koszulka termoaktywna|spokey.*becool)\b/i.test(text)) return "Sports Apparel > Sports Clothing";
  if (category === "Arts, Crafts & Sewing" && /\b(igly polplaskie|igly do maszyny szycia|igly do szycia|schmetz 130\/705h|organ combi|akcesoriow krawieckich|zestaw akcesoriow krawieckich)\b/i.test(text)) return "Sewing & Textiles > Needles & Notions";
  if (category === "Arts, Crafts & Sewing" && /\b(skaj derma|eko[- ]?skora|ekoskora|material obiciowy)\b/i.test(text)) return "Sewing & Textiles > Fabrics";
  if (category === "Arts, Crafts & Sewing" && /\b(fusima (?:karneol|agat)|agat (?:zielony|niebieski|mszysty)|karneol kula)\b/i.test(text)) return "Crafts & Creative DIY > Beads & Jewelry Making";
  if (category === "Fashion" && /\b(spodenki|shorts?|bermudy)\b/i.test(text)) return "Clothing > Shorts";
  if (category === "Books & Media" && /\b(cd)\b/i.test(text)) return "Music > CDs";
  if (category === "Books & Media" && /\b(lp|vinyl record)\b/i.test(text)) return "Music > Vinyl Records";
  if (category === "Toys & Games" && /\b(gra edukacyjna|brainbox|rebel gra na skrzydlach)\b/i.test(text)) return "Board Games & Puzzles > Educational Games";
  if (category === "Toys & Games" && /\b(piramida edukacyjna)\b/i.test(text)) return "Creative & Learning > Learning & Educational Toys";
  if (category === "Toys & Games" && /\b(pluszowa pszczola)\b/i.test(text)) return "Dolls & Figures";
  if (category === "Beauty" && /\b(primera mild and perfect pore peeling pads)\b/i.test(text)) return "Skincare > Face Peels";
  if (category === "Beauty" && /\b(innisfree collagen green tea ceramide bounce cream|b ready cicaffeine trouble reset cream)\b/i.test(text)) return "Skincare > Moisturizers";
  if (category === "Tools & DIY" && /\b(liberon lakier pozlacajacy|lakier pozlacajacy stare zloto)\b/i.test(text)) return "Paint, Adhesives & Finishing > Wood Finishes";
  if (category === "Tools & DIY" && /\b(studzienka wodomierzowa)\b/i.test(text)) return "Plumbing & Electrical Supplies > Pipes & Fittings";
  if (category === "Security & Safety" && /\b(ropam neo?\s?gsm|zestaw alarmowy neo?\s?gsm|alarm neo?\s?gsm ip 64)\b/i.test(text)) return "Home & Business Security > Alarm Systems";
  if (category === "Industrial & Scientific" && /\b(suwmiarka trojpunktowa|micrometer|mikrometr)\b/i.test(text)) return "Lab & Scientific Equipment > Testing & Measurement";
  if (category === "Industrial & Scientific" && /\b(kola rusztowania|kola do rusztowan|kola.*rusztowan|rusztowania.*kola)\b/i.test(text)) return "Industrial Machinery > Material Handling";
  if (category === "Industrial & Scientific" && /\b(czepek medyczny|czepki medyczne|maseczka jednorazowa ochronna|maseczki ochronne)\b/i.test(text)) return "Workwear & PPE > Protective Clothing";
  if (category === "Home & Living" && /\b(otwieracz stalowy do butelek)\b/i.test(text)) return "Kitchen & Dining > Kitchen Utensils";
  if (category === "Home & Living" && /\b(krzyzyk metalowy wiszacy)\b/i.test(text)) return "Home Décor > Decorative Objects";
  if (category === "Appliances" && /\b(galmet bojler|bojler tower|wymiennik tower)\b/i.test(text)) return "Climate Control > Heaters";
  if (category === "Health & Wellness" && /\b(aculief|akupresura lagodzi napiecie)\b/i.test(text)) return "Wellness > Alternative Therapies";

  if (category === "Automotive") {
    if (/\b(in[- ]?car baby monitor|car baby monitor|rear seat baby monitor)\b/i.test(text)) return "Vehicle Electronics > Parking & Backup Cameras";
    if (/\b(rexing hard travel case|trailer wiring harness|7 way coiled abs cord|trailer.*(harness|cord|cable))\b/i.test(text)) return "Vehicle Electronics > Dash Cameras";
    if (/\brexing installation service\b/i.test(text)) return "Vehicle Electronics > Dash Cameras";
    if (/\b(spring seat|training wheels|wheelie bar|125cc dirt bike)\b/i.test(text)) return "Motorcycles, Accessories & Parts";
    if (/\b(rexing cpw 1|wireless apple car play adapter)\b/i.test(text)) return "Vehicle Electronics > CarPlay & Android Auto";
    if (/\b(rexing obd2 scanner|obd2 scanner|car code reader)\b/i.test(text)) return "Vehicle Tools > Diagnostic Tools";
    if (/\b(rexing fuse tap|add a circuit adapter)\b/i.test(text)) return "Car Parts > Batteries & Electrical";
    if (/\b(rexing adhesive mount|dash cam mount|dash camera mount)\b/i.test(text)) return "Vehicle Electronics > Dash Cameras";
    if (/\b(rexing l4 series|dash cams?|dash cameras?)\b/i.test(text)) return "Vehicle Electronics > Dash Cameras";
    if (/\b(rexing type[- ]?c gps logger|gps logger)\b/i.test(text)) return "Vehicle Electronics > GPS & Navigation";
    if (/\b(rexing type[- ]?c smart hardwire kit|smart hardwire kit|hardwire kit)\b/i.test(text)) return "Vehicle Electronics > Dash Cameras";
    if (/\b(rexing type[- ]?c gps module|gps module)\b/i.test(text)) return "Vehicle Electronics > GPS & Navigation";
    if (/\b(tesla to j1772|ev charging adapter|charging adapter)\b/i.test(text)) return "Car Accessories > Electric Vehicle Charging > Charging Adapters";
    if (AUTOMOTIVE_VEHICLE_TITLE.test(text)) return "Vehicles for Sale";
    if (/\b(tire|tyre|pneumatic|pneumatici)\b/i.test(text)) return "Rims & Tires > Car Tires";
    if (/\b(wheel rim|alloy wheel|steel wheel|wheel|rim|cerchione)\b/i.test(text)) return "Rims & Tires > Wheels & Rims";
    if (/\b(side mirror|wing mirror|rear view mirror|specchietto)\b/i.test(text)) return "Car Parts > Mirrors & Glass";
    if (/\b(brake pad|brake disc|brake rotor|pastiglie freno)\b/i.test(text)) return "Car Parts > Brakes";
    if (/\b(oil filter|air filter|fuel filter|filtro olio|filtro aria)\b/i.test(text)) return "Car Parts > Filters";
    if (/\b(alternator|starter motor|spark plug|timing belt|serpentine belt|radiator|water pump|fuel pump|clutch kit|engine part)\b/i.test(text)) return "Car Parts > Engine & Engine Parts";
    if (/\b(car battery|automotive battery|batteria auto)\b/i.test(text)) return "Car Parts > Batteries & Electrical";
    if (/\b(headlight|tail light|taillight|turn signal|faro auto)\b/i.test(text)) return "Car Parts > Lighting";
    if (/\b(shock absorber|strut|suspension arm|control arm)\b/i.test(text)) return "Car Parts > Steering & Suspension";
    if (/\b(transmission|exhaust pipe|muffler|catalytic converter|frizione)\b/i.test(text)) return "Car Parts > Transmission & Drivetrain";
    if (/\b(windshield wiper|wiper blade|tergicristallo)\b/i.test(text)) return "Car Parts > Wipers & Washers";
    if (/\b(bumper|fender|grille|ricambi auto|paraurti)\b/i.test(text)) return "Car Parts > Body Parts & Trim";
    if (AUTOMOTIVE_ACCESSORY_TITLE.test(text)) return "Car Accessories";
    if (/\b(car wash|car shampoo|car cleaner|lavaggio auto|interior cleaner)\b/i.test(text)) return "Vehicle Care > Exterior Cleaning";
    if (/\b(car wax|car polish|car detailing|tire shine|tyre shine)\b/i.test(text)) return "Vehicle Care > Wax, Polish & Detailing";
    if (AUTOMOTIVE_CARE_TITLE.test(text)) return "Vehicle Care";
    if (/\b(atv|quad bike|all terrain vehicle|quadricycle)\b/i.test(text)) return "Motorcycles, Accessories & Parts > ATV & Powersports";
    if (/\b(motorcycle|motorbike|scooter|powersports|motocicletta|moto)\b/i.test(text)) return "Motorcycles, Accessories & Parts";
    if (/\b(tool|jack|lift|wrench|socket|diagnostic scanner|torque wrench|attrezzi)\b/i.test(text)) return "Vehicle Tools";
    if (/\b(gps|navigation|sat nav)\b/i.test(text)) return "GPS Navigation";
    if (/\b(engine oil|motor oil|brake fluid|coolant|antifreeze|transmission fluid)\b/i.test(text)) return "Oils & Fluids";
    if (/\b(car paint|automotive paint|touch up paint|vehicle paint)\b/i.test(text)) return "Vehicle Paint";
    return "Car Accessories";
  }
  if (category === "Fashion") {
    if (/\b(brubeck active wool|czapka merino)\b/i.test(text)) return "Accessories > Hats & Caps";
    if (/\b(goomee.*hair loop|hair loop set|hair tie set)\b/i.test(text)) return "Accessories > Hair Accessories";
    if (/\b(flip[- ]?flops?|claquettes)\b/i.test(text)) return "Shoes > Sandals";
    if (/\b(sneakers?|trainers?)\b/i.test(text)) return "Shoes > Sneakers";
    if (/\b(boots?)\b/i.test(text)) return "Shoes > Boots";
    if (/\b(sandals?)\b/i.test(text)) return "Shoes > Sandals";
    if (/\b(heels?|pumps?)\b/i.test(text)) return "Shoes > Heels";
    if (/\b(flats?|ballet flats?)\b/i.test(text)) return "Shoes > Flats";
    if (/\b(slippers?)\b/i.test(text)) return "Shoes > Slippers";
    if (/\b(formal shoes?|oxfords?|loafers?|moccasins?)\b/i.test(text)) return "Shoes > Formal Shoes";
    if (FASHION_FOOTWEAR_TITLE.test(text) && !FOOTWEAR_ACCESSORY_TITLE.test(text)) return "Shoes";
  }

  const maps = {
    "Accessible & Adaptive Living": [
      [/\b(wheelchair|mobility scooter|rollator|walker|crutches|walking aid|stair lift)\b/i,"Mobility & Independence"],
      [/\b(grab bar|shower chair|bath transfer bench|raised toilet|accessible bathroom)\b/i,"Accessible Home & Bathroom"],
      [/\b(hearing aid|braille|magnifier|communication device)\b/i,"Vision, Hearing & Communication"],
      [/\b(adaptive utensil|ergonomic|daily living aid|reacher)\b/i,"Ergonomics & Daily Living"]
    ],
    "Arts, Crafts & Sewing": [
      [/\b(noz krazkowy|nici do szycia|nici ariadna|talia 120|wstazka|tasiemka)\b/i,"Sewing & Textiles > Needles & Notions"],
      [/\b(tkanina|tkaniny|material obiciowy|tkanina bawelniana|tkanina kosmos|tkanina kwiaty)\b/i,"Sewing & Textiles > Fabrics"],
      [/\b(kredki polycolor|koh[- ]?i[- ]?noor kredki)\b/i,"Art Supplies > Drawing & Sketching"],
      [/\b(konfetti|brokat|zestaw do dekoracji mix)\b/i,"Crafts & Creative DIY"],
      [/\b(szydelko tulip|tulip etimo rose)\b/i,"Sewing & Textiles > Needles & Notions"],
      [/\b(zestaw do robienia swiec|zestaw do robienia swiec sojowych|soy candle making|candle making kit)\b/i,"Crafts & Creative DIY > Candle & Soap Making"],
      [/\b(sznurek do makramy|macrame cord|cotton macrame)\b/i,"Crafts & Creative DIY"],
      [/\b(diy zestaw koralikow|zestaw koralikow|koralikow do robienia bransoletek)\b/i,"Crafts & Creative DIY > Beads & Jewelry Making > Bead Kits"],
      [/\b(exploding box|diy album)\b/i,"Crafts & Creative DIY > Paper Crafts > Scrapbooking"],
      [/\b(drucik aluminiowy|aluminum craft wire|craft wire)\b/i,"Crafts & Creative DIY > Beads & Jewelry Making > Craft Wire"],
      [/\b(koralikow diy|bead kit|bracelet beads)\b/i,"Crafts & Creative DIY > Beads & Jewelry Making > Bead Kits"],
      [/\b(papier scrapbookingu|scrapbooking paper|scrapbook paper|p13)\b/i,"Crafts & Creative DIY > Paper Crafts > Scrapbooking"],
      [/\b(wloczka|yarn|knitting yarn|crochet yarn)\b/i,"Sewing & Textiles > Yarn & Knitting"],
      [/\b(macrame|obrecz do makramy|rhinestones|cyrconie|dzety|naklejki alfabet|sisal|raffia)\b/i,"Crafts & Creative DIY"],
      [/\b(tamiya extra thin|tamiya 87182|model glue|model cement|plastic model adhesive|klej do modeli)\b/i,"Crafts & Creative DIY > Models & Miniatures"],
      [/\b(sewing|fabric|thread|quilting|needlework)\b/i,"Sewing & Textiles"],
      [/\b(paint|canvas|drawing|brush|sketch|art supply)\b/i,"Art Supplies"],
      [/\b(bead|decoupage|crochet|knitting|craft|embroidery|scrapbook|stencil|jewelry making)\b/i,"Crafts & Creative DIY"]
    ],
    "Business, Wholesale & Bulk Supply": [
      [/\b(packaging|shipping|mailing|box|label|pallet)\b/i,"Packaging & Shipping Supplies"],
      [/\b(hospitality|restaurant|retail|commercial kitchen|hotel supply)\b/i,"Retail & Hospitality Supplies"],
      [/\b(wholesale|bulk|business supply|commercial supply|b2b)\b/i,"Wholesale Products"]
    ],
    "Energy, Solar & Electric Mobility": [
      [/\b(solar phone charger|solar charger|solar panel|ladowarka sloneczna|panel sloneczny)\b/i,"Solar & Renewable Energy > Solar Panels"],
      [/\b(power station|battery storage|home battery|energy storage|backup power)\b/i,"Power Storage & Backup"],
      [/\b(electric bike|e[- ]bike|electric scooter|ev charger|electric vehicle charger)\b/i,"Electric Mobility"]
    ],
    "Food Delivery & Restaurant Orders": [
      [/\b(meal kit|prepared meal|meal delivery)\b/i,"Meal Kits & Prepared Meals"],
      [/\b(grocery delivery|supermarket delivery)\b/i,"Grocery & Supermarket Delivery"],
      [/\b(pizza|fast food|burger|takeaway)\b/i,"Fast Food & Pizza"],
      [/\b(catering|group order)\b/i,"Group Orders & Catering"],
      [/\b(restaurant|food delivery|take out)\b/i,"Restaurant Meals"]
    ],
    "Gaming": [
      [/\b(nostradamus.*steam key|steam key.*nostradamus)\b/i,"Video Games > Digital Games & Gift Cards"],
      [/\b(playstation|play station|ps5|ps4|ps vita)\b/i,"Consoles > PlayStation"],
      [/\b(xbox)\b/i,"Consoles > Xbox"],
      [/\b(nintendo switch|nintendo)\b/i,"Consoles > Nintendo"],
      [/\b(steam deck|handheld gaming console)\b/i,"Consoles > Handheld Gaming Consoles"],
      [/\b(console)\b/i,"Consoles"],
      [/\b(video game|game disc|game download|game code)\b/i,"Video Games"],
      [/\b(gaming pc|gaming laptop|gaming headset|gaming keyboard|gaming mouse|game controller|gaming chair|vr gaming)\b/i,"Gaming Hardware"]
    ],
    "Industrial & Scientific": [
      [/\b(ffp2|n95|respirator mask)\b/i,"Workwear & PPE > Respiratory Protection"],
      [/\b(erko wycinak|wycinak okragly|foot pedal switch|pedal nozny)\b/i,"Industrial Machinery > Manufacturing Equipment"],
      [/\b(cr[- ]?wood|wood filament|wood pla)\b/i,"3D Printing & Additive Manufacturing > 3D Printer Filament"],
      [/レーザー彫刻機用|アクリル板|laser engraving acrylic|plaques acryliques|acrylic sheets/i,"3D Printing & Additive Manufacturing > Laser Engraving Materials"],
      [/\b(cr[- ]?wood|wood filament|wood pla)\b/i,"3D Printing & Additive Manufacturing > 3D Printer Filament"],
      [/\b(レーザー彫刻機用|アクリル板|laser engraving acrylic|acrylic sheets)\b/i,"3D Printing & Additive Manufacturing > Laser Engraving Materials"],
      [/\b(plaques d acrylique|plaques acrylique|acrylique opaque|acrylique)\b/i,"3D Printing & Additive Manufacturing > 3D Printing Materials"],
      [/\b(planche en bambou|bamboo board|basswood plywood)\b/i,"3D Printing & Additive Manufacturing > Laser Engraving Materials"],
      [/\b(modulo laser|modulo laser infrarrojo|laser module)\b/i,"3D Printing & Additive Manufacturing > Laser Engraving Equipment"],
      [/\b(boquilla|boquilla de intercambio|boquilla de cambio|boquilla rapida)\b/i,"3D Printing & Additive Manufacturing > 3D Printer Accessories"],
      [/\b(basswood plywood sheets|tablero de bambu|module laser|plaques acryliques|laser module)\b/i,"3D Printing & Additive Manufacturing > Laser Engraving Materials"],
      [/\b(pla\+?|petg|asa(?: filament)?|abs|nylon|ender pla|cr[- ]?pla|filament d impression 3d|filamento 3d|filament 3d)\b/i,"3D Printing & Additive Manufacturing > 3D Printer Filament"],
      [/\b(nozzle|hotend|extruder|quick change|unicorn|ai camera|chamber camera|camera de buse|k1 max.*camera|k2.*camera)\b/i,"3D Printing & Additive Manufacturing > 3D Printer Accessories"],
      [/\b(petg filament|pla filament|3d printer filament|3d printing filament)\b/i,"3D Printing & Additive Manufacturing > 3D Printer Filament"],
      [/\b(acrylic sheet|acrylic sheets|hojas de acrilico|acrilico opaco)\b/i,"3D Printing & Additive Manufacturing > 3D Printing Materials"],
      [/\b(laser engraver|rodillo giratorio)\b/i,"3D Printing & Additive Manufacturing > Laser Engraving Equipment"],
      [/\b(forklift jib|crane attachment)\b/i,"Industrial Machinery > Material Handling"],
      [/\b(laboratory|lab equipment|microscope|centrifuge|spectrometer|lab consumable|scientific instrument)\b/i,"Lab & Scientific Equipment"],
      [/\b(commercial catering|commercial kitchen|industrial machinery|industrial pump|3d printer|3d printing|calibration equipment)\b/i,"Industrial Machinery"],
      [/\b(workwear|personal protective|ppe|safety boot|safety glove)\b/i,"Workwear & PPE"],
      [/\b(catering equipment)\b/i,"Commercial & Catering Equipment"]
    ],
    "Musical Instruments & Studio": [
      [/\b(tc electronic hall of fame|hall of fame.*reverb|guitar reverb pedal)\b/i,"Instrument Accessories > Cables & Pedals"],
      [/\b(tc electronic polytune|polytune clip|chromatic tuner)\b/i,"Instrument Accessories > Tuners"],
      [/\b(modal electronics cobalt8m|cobalt8m)\b/i,"Instruments > Keyboards & Pianos"],
      [/\b(prima soloist|violin)\b/i,"Instruments > Strings"],
      [/\b(sonor hs 2000|drum hardware|latin percussion lp182|jingle kick)\b/i,"Instruments > Drums & Percussion"],
      [/\b(hamilton kb130e|keyboard holder|athletic kb-6 statyw|pokrowiec mic-cb1)\b/i,"Instrument Accessories > Cases & Stands"],
      [/\b(ibanez dcs50d|pasek do gitary|guitar strap|zaczep do paska gitarowego)\b/i,"Instrument Accessories > Guitar Accessories > Guitar Straps"],
      [/\b(rotosound|guitar strings|electric guitar strings|struny elektryk)\b/i,"Instrument Accessories > Strings & Reeds"],
      [/\b(harmonica|harmonijka)\b/i,"Instruments > Wind Instruments"],
      [/\b(audio interface|studio monitor|recording studio|microphone|midi controller)\b/i,"Recording & Production"],
      [/\b(dj controller|live sound|pa system|mixer|speaker)\b/i,"Live Sound & DJ"],
      [/\b(guitar|piano|keyboard instrument|synthesizer|drum|violin|ukulele|saxophone|trumpet)\b/i,"Instruments"],
      [/\b(guitar string|music stand|instrument cable|instrument case|guitar amplifier)\b/i,"Instrument Accessories"]
    ],
    "Real Estate": [
      [/\b(commercial property|office property|retail property)\b/i,"Commercial Property"],
      [/\b(land for sale|development land|building plot)\b/i,"Land & Development"],
      [/\b(castle|private island|historic estate|luxury villa|mansion)\b/i,"Special Properties"],
      [/\b(for rent|to rent|rental|lease)\b/i,"Residential Property for Rent"],
      [/\b(for sale|sale listing)\b/i,"Residential Property for Sale"]
    ],
    "Refurbished, Pre-Owned & Outlet": [
      [/\b(refurbished|certified refurbished|renewed|reconditioned|recertified|open box)\b/i,"Certified Refurbished Electronics"],
      [/\b(pre[- ]owned|second[- ]hand|used|vintage|designer resale)\b/i,"Pre-Owned Fashion & Luxury"],
      [/\b(outlet|clearance|last season)\b/i,"Outlet & Clearance"]
    ],
    "Repair & Circular Economy": [
      [/\b(repair service|device repair|appliance repair|phone repair|computer repair)\b/i,"Repair Services"],
      [/\b(repair kit|replacement part|spare part|screen replacement|component)\b/i,"Parts & Components"],
      [/\b(refurbishment|reconditioning|recycling|trade[- ]?in|buyback|reuse)\b/i,"Reuse & Reconditioning"],
      [/\b(rental|sharing|hire)\b/i,"Rental & Sharing"]
    ],
    "Security & Safety": [
      [/\b(hikvision.*(intercom|ip panel)|5tech verus.*intercom|genway.*intercom|video intercom|eufy fami\s?lock|smart lock)\b/i,"Home & Business Security > Access Control"],
      [/\b(security camera|surveillance camera|cctv|home alarm|intruder alarm|burglar alarm|smart doorbell|smart lock|access control|security safe)\b/i,"Home & Business Security"],
      [/\b(smoke detector|carbon monoxide|fire extinguisher|fire alarm|safety harness|protective equipment|personal alarm)\b/i,"Personal & Workplace Safety"]
    ],
    "Luxury & Prestige": [
      [/\b(platinum ring|platinum bracelet|platinum bangle|platinum butterfly necklace|draco malfoy charm)\b/i,"Luxury Watches & Jewelry > High Jewelry"],
      [/\b(chow sang sang)\b/i,"Luxury Watches & Jewelry > High Jewelry"],
      [/\b(patek philippe|patek)\b/i,"Luxury Watches & Jewelry > Patek Philippe Watches"],
      [/\b(rolex)\b/i,"Luxury Watches & Jewelry > Rolex Watches"],
      [/\b(audemars piguet|audemars|richard mille|vacheron constantin|cartier|watch|jewelry|jewellery|diamond|gold)\b/i,"Luxury Watches & Jewelry"],
      [/\b(private island)\b/i,"Private Islands"],
      [/\b(castle|chateau|historic palace|historic estate|manor house)\b/i,"Castles & Historic Estates"],
      [/\b(private jet charter|jet charter|business jet charter)\b/i,"Yacht & Aviation Charter > Private Jets & Business Aviation"],
      [/\b(private jet for sale|business jet for sale|aircraft for sale)\b/i,"Private Helicopters & Aviation > Private Jets for Sale"],
      [/\b(private jet|business jet|helicopter|aviation|aircraft charter|executive aircraft)\b/i,"Private Helicopters & Aviation"],
      [/\b(yacht charter|superyacht charter|boat charter)\b/i,"Yacht & Aviation Charter > Crewed Yachts & Superyachts"],
      [/\b(superyacht|megayacht|luxury yacht)\b/i,"Yachts & Boats > Luxury Yachts"],
      [/\b(yacht|boat|catamaran|motorboat)\b/i,"Yachts & Boats"],
      [/\b(original painting|oil painting|fine art painting|collector artwork|art collection|private art collection)\b/i,"Fine Art & Collectibles > Original Paintings"],
      [/\b(fine art auction|art auction)\b/i,"Fine Art & Collectibles > Fine Art Auctions"],
      [/\b(fine art|artwork|sculpture|collectible|rare collectible|antique masterpiece)\b/i,"Fine Art & Collectibles"],
      [/\b(luxury villa for sale|villa for sale|exclusive villa for sale)\b/i,"Exclusive Villas & Real Estate > Luxury Villas for Sale"],
      [/\b(luxury villa for rent|villa for rent|exclusive villa rental)\b/i,"Luxury Stays & Property Rentals > Luxury Villas & Chalets for Rent"],
      [/\b(villa|mansion|luxury property|estate|penthouse)\b/i,"Exclusive Villas & Real Estate"],
      [/\b(ferrari)\b/i,"Luxury Cars & Hypercars > Ferrari"],
      [/\b(lamborghini)\b/i,"Luxury Cars & Hypercars > Lamborghini"],
      [/\b(porsche)\b/i,"Luxury Cars & Hypercars > Porsche"],
      [/\b(hummer)\b/i,"Luxury Cars & Hypercars > Hummer & Luxury 4x4"],
      [/\b(limousine|chauffeur[- ]driven)\b/i,"Luxury Cars & Hypercars > Limousines & Chauffeur Cars"],
      [/\b(rolls[- ]?royce)\b/i,"Luxury Cars & Hypercars > Rolls-Royce"],
      [/\b(bentley)\b/i,"Luxury Cars & Hypercars > Bentley"],
      [/\b(bugatti)\b/i,"Luxury Cars & Hypercars > Bugatti"],
      [/\b(aston martin)\b/i,"Luxury Cars & Hypercars > Aston Martin"],
      [/\b(mc ?laren)\b/i,"Luxury Cars & Hypercars > McLaren"],
      [/\b(car|hypercar|supercar|vehicle)\b/i,"Luxury Cars & Hypercars"],
      [/\b(designer|fashion|handbag|accessories)\b/i,"Designer Fashion & Accessories Rental"]
    ],
    "TVs & Home Cinema": [
      [/\b(oled)\b/i,"Televisions > OLED TVs"],
      [/\b(qled|mini[- ]?led)\b/i,"Televisions > QLED & Mini-LED TVs"],
      [/\b(led tv|lcd tv)\b/i,"Televisions > LED & LCD TVs"],
      [/\b(4k tv|8k tv|uhd tv)\b/i,"Televisions > 8K & 4K TVs"],
      [/\b(smart tv)\b/i,"Televisions > Smart TVs"],
      [/\b(television|tv)\b/i,"Televisions"],
      [/\b(projector|projector screen|home cinema|home theater|home theatre|soundbar|av receiver|surround sound)\b/i,"Home Cinema"],
      [/\b(tv stand|tv mount|streaming device|remote control)\b/i,"TV Accessories"]
    ],

    "Beauty": [
      [/\b(gift card|gift voucher|coupon|discount code|vip exclusive link|surprise box|gift set voucher)\b/i,"Gift Sets & Vouchers"],
      [/\b(pavise uv camera)\b/i,"Beauty Accessories & Tools > Makeup Tools & Brushes"],
      [/\b(innisfree special care mask foot)\b/i,"Bath & Body > Hand & Foot Care"],
      [/\b(primera nia cica soothing glow cream|mamonde flora glow rose smoothing cream)\b/i,"Skincare > Moisturizers"],
      [/\b(holitual radiance resurfacing peel)\b/i,"Skincare > Face Peels"],
      [/\b(iope bio conditioning essence|innisfree retinol green tea pdrn skinbooster ampoule|innisfree black tea treatment essence)\b/i,"Skincare > Serums & Essences"],
      [/\b(innersense mini travel (hydration|volumizing) trio)\b/i,"Hair Care > Hair Care Products"],
      [/\b(cajas de regalo|gave[aæ]sker|gavea?esker|eau de parfum|eau de toilette|parfum|perfume|fragrance|cologne|spray millesime|agua dulce|body mist)\b/i,"Fragrances & Perfumes"],
      [/\b(aceite|corporales|locion|aceite locion|aceite de baño|aceite de bano|locion corporal|loción corporal|crema corporal|body milk|body lotion|gel de ducha|jabon|jabón|kropsolie|polvo y talco|desodorante)\b/i,"Bath & Body"],
      [/\b(labo[- ]?h scalp strengthening|scalp strengthening clinic scaler|salon10 protein treatment|airy veil curl|enrich bonding mask|enhancing silky oil|volume mist)\b/i,"Hair Care > Hair Care Products"],
      [/\b(retinol cica repair ampoule|chestnut shell pads|black tea treatment essence|skinbooster ampoule|serums?|essences?)\b/i,"Skincare > Serums & Essences"],
      [/\b(uv shield sunstick|sunstick|spf\s?\d+|sun protection)\b/i,"Skincare > Sun Protection & Tanning"],
      [/\b(cicaffeine trouble reset cleansing foam|cleansing foam|face cleanser)\b/i,"Skincare > Face Cleansers"],
      [/\b(soothing glow cream|smoothing cream|hydrating mask|sleeping mask|pore mask|chestnut shell hydrating mask|laneige cica sleeping mask)\b/i,"Skincare > Face Skincare"],
      [/\b(no[- ]?sebum|loose powder|black cushion|soft finish loose powder|moisture powder|mineral pact|setting powder)\b/i,"Makeup > Face Makeup"],
      [/\b(lip scrub)\b/i,"Skincare > Lip Care"],
      [/\b(igk good behavior juicy baby)\b/i,"Hair Care > Hair Styling Products"],
      [/\b(innersense mini travel color trio)\b/i,"Hair Care > Hair Care Products"],
      [/\b(clio.*kill cover.*conceal palette|conceal palette)\b/i,"Makeup > Face Makeup"],
      [/\b(sisley paris sisleya|sisleya lintegral)\b/i,"Skincare > Moisturizers"],
      [/\b(elemis pro-collagen neck|neck and decollete balm|neck & decollete balm)\b/i,"Skincare > Neck & Décolleté"],
      [/\b(oribe rough luxury|soft molding paste)\b/i,"Hair Care > Hair Styling Products"],
      [/\b(virtue healing oil)\b/i,"Hair Care > Hair Care Products"],
      [/\b(f3 systems.*magic curling|magic curling thermal hair roll brush)\b/i,"Hair Care > Hair Styling Tools"],
      [/\b(christophe robin shade variation|igk good behavior juicy baby|baby blonde)\b/i,"Hair Care > Hair Color"],
      [/\b(b ready true tone lotion|aestura atobarrier|illiyoon md red-itch cure balm|pharmaceris n krem)\b/i,"Skincare > Moisturizers"],
      [/\b(wax kolagenowa odzywka)\b/i,"Hair Care > Hair Care Products"],
      [/\b(seni care.*krem do stop)\b/i,"Bath & Body > Hand & Foot Care"],
      [/\b(dermalogica gray travel bag|skinceuticals small travel bag)\b/i,"Beauty Accessories & Tools > Makeup Bags & Organizers"],
      [/\b(aestura atobarrier 365|illiyoon md red-itch cure balm)\b/i,"Skincare > Moisturizers"],
      [/\b(espoir protailor be glow sheer powder|innisfree no-sebum moisture powder)\b/i,"Makeup > Face Makeup"],
      [/\b(mamonde pore shrinker bakuchiol pad)\b/i,"Skincare > Face Peels"],
      [/\b(etude sunprise|sunprise mild watery light)\b/i,"Skincare > Sun Protection & Tanning"],
      [/\b(about tone blur powder pact|blur powder pact|powder pact)\b/i,"Makeup > Face Makeup"],
      [/\b(clarinsmen super moisture face balm|face balm)\b/i,"Skincare > Moisturizers"],
      [/\b(fwee blurry pudding pot|pudding pot)\b/i,"Makeup > Lip Makeup"],
      [/\b(bioliq|bioliq)\b/i,"Skincare > Moisturizers"],
      [/\b(crickle daisy|baby bloom powder brush|powder brush)\b/i,"Makeup > Makeup Tools & Accessories > Makeup Brushes"],
      [/\b(dedcool madonna lilly)\b/i,"Fragrances & Perfumes"],
      [/\b(andis cool care|clipper blade cleaner|clipper lubricant)\b/i,"Hair Care > Hair Styling Tools"],
      [/\b(woodys beard|beard and tattoo oil|beard oil)\b/i,"Skincare > Body Skincare"],
      [/\b(powder brush|makeup brush|cosmetic brush)\b/i,"Makeup > Makeup Tools & Accessories > Makeup Brushes"],
      [/\b(dedcool|madonna lilly)\b/i,"Fragrances & Perfumes"],
      [/\b(andis cool care|clipper blade cleaner|clipper lubricant)\b/i,"Hair Care > Hair Styling Tools"],
      [/\b(woodys beard|beard and tattoo oil|beard oil)\b/i,"Skincare > Body Skincare"],
      [/\b(color wow root cover up|root cover up)\b/i,"Hair Care > Hair Color"],
      [/\b(mac hyper real glow|glow baby glow|baby glow palette)\b/i,"Makeup > Face Makeup"],
      [/\b(hair ring|hair rings|fabric headwraps?|headwraps?)\b/i,"Hair Care > Hair Styling Accessories"],
      [/\b(massage ointment|herbal massage ointment|massage balm)\b/i,"Skincare > Body Skincare"],
      [/\b(glaze lip changer|lip changer|lip potion)\b/i,"Makeup > Lip Makeup"],
      [/\b(strobing face cube|face cube)\b/i,"Makeup > Face Makeup"],
      [/\b(hair color|hair colour|hair coloring|alfaparf|liese tint color gel)\b/i,"Hair Care > Hair Color"],
      [/\b(gel peel|facelift gel peel|chemical peel|face peel)\b/i,"Skincare > Face Peels"],
      [/\b(flat iron|hair styler|hair straightener)\b/i,"Hair Care > Hair Styling Tools"],
      [/\b(luna(?:\s*tm)? 4 body|body cleansing device)\b/i,"Skincare > Body Skincare"],
      [/\b(acne clearing wash|face wash|facial cleanser)\b/i,"Skincare > Face Cleansers"],
      [/\b(odyssey|skin emulsion|refiner|emulsion)\b/i,"Skincare > Face Skincare"],
      [/\b(hair mousse|curl gel|volume powder|resurfacing pads|peel pads)\b/i,"Hair Care > Hair Styling Products"],
      [/\b(lipstick|lip gloss|lip liner|lip balm|lip oil|lip stain|lip tint)\b/i,"Makeup > Lip Makeup"],
      [/\b(mascara|eyeshadow|eye shadow|eyeliner|eye liner|kohl|brow|eyebrow|false lash|eyelash)\b/i,"Makeup > Eye Makeup"],
      [/\b(foundation|concealer|blush|face powder|setting powder|contour|highlighter|face palette)\b/i,"Makeup > Face Makeup"],
      [/\b(nail polish|nail varnish|nail enamel|nail care|cuticle)\b/i,"Manicure & Pedicure > Nail Polish"],
      [/\b(makeup brush|beauty blender|cosmetic brush|makeup sponge|makeup tool)\b/i,"Makeup > Makeup Tools & Accessories"],
      [/\b(perfume|fragrance|eau de parfum|eau de toilette|cologne|body mist|pour homme|pour femme)\b/i,"Fragrances & Perfumes"],
      [/\b(shampoo|conditioner|hair mask|hair treatment|hair oil|hair spray|hair gel|hair serum|hair dye|wig|hair extension)\b/i,"Hair Care"],
      [/\b(serum|essence)\b/i,"Skincare > Serums & Essences"],
      [/\b(face tightener|face tightening cream|face tightening|face oil|facial oil|divine youth oil)\b/i,"Skincare > Face Skincare"],
      [/\b(face cleanser|facial cleanser|face wash|micellar)\b/i,"Skincare > Face Cleansers"],
      [/\b(eye cream|eye care|eye treatment|eye treatments|eye contour)\b/i,"Skincare > Eye Treatments"],
      [/\b(sunscreen|spf|sun protection)\b/i,"Skincare > Sun Protection"],
      [/\b(face mask|sheet mask|mud mask)\b/i,"Skincare > Face Masks"],
      [/\b(moistur|face cream|night cream)\b/i,"Skincare > Moisturizers"],
      [/\b(skin care|skincare|toner|acne|exfoliat)\b/i,"Skincare"],
      [/\b(body wash|shower gel|body lotion|body cream|body butter|body scrub|deodorant|hand cream|bath salt|bath bomb|soap)\b/i,"Bath & Body"],
      [/\b(shav|beard|aftershave|grooming)\b/i,"Men's Grooming"],
      [/\b(hair dryer|straightener|curling iron|facial device|led lamp|nail lamp|epilator)\b/i,"Beauty Devices"]
    ],
    "Health & Wellness": [
      [/\b(beurer hk|poduszka rozgrzewajaca)\b/i,"First Aid & Wound Care > Hot & Cold Therapies"],
      [/\b(cpap|prisma line)\b/i,"Medical Devices & Equipment > Respiratory Care & CPAP Supplies"],
      [/\b(codeage.*beef liver|shilajit|alpha gpc|magtein|taurine)\b/i,"Nutrition > Vitamins, Minerals & Supplements"],
      [/\b(cliganic mosquito repellent bracelets|mosquito repellent bracelets)\b/i,"Bath & Body > Insect Repellents"],
      [/\b(nozyczki medyczne do szwow|medical scissors)\b/i,"Medical Devices & Equipment > Medical Instruments & Surgical Tools"],
      [/\b(colodent)\b/i,"Oral Hygiene > Toothpaste"],
      [/\b(myova myoplus)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Women's Health Supplements"],
      [/\b(omegaregen sport|omegaregen)\b/i,"Nutrition > Sports Supplements > Post-Workout"],
      [/\b(bio psyllium|bio chlorella|bio spirulina|tasznik pospolity|yango berberyna)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Herbal Supplements"],
      [/\b(muppy|vestibular plate|orthodontic plate)\b/i,"Medical Devices & Equipment > Dental & Orthodontic Appliances"],
      [/\b(beauty formulas micro heads|micro heads szczoteczki)\b/i,"Oral Hygiene > Interdental Brushes"],
      [/\b(cliganic mosquito repellent patches)\b/i,"Bath & Body > Insect Repellents"],
      [/\b(nozyczki chirurgiczne|nożyczki chirurgiczne)\b/i,"Medical Devices & Equipment > Medical Instruments & Surgical Tools"],
      [/\b(colodent|elmex.*plyn do plukania|mouthwash|oral rinse)\b/i,"Oral Hygiene > Mouthwash"],
      [/\b(yango berberyna|berberine premium)\b/i,"Nutrition > Vitamins, Minerals & Supplements"],
      [/\b(cep ortho opaska na kostke)\b/i,"Medical Devices & Equipment > Compression Garments"],
      [/\b(vitalbeautie.*energy shot|energy shot body.?brain)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Energy & Focus"],
      [/\b(vitalbeautie.*(collagen liftshot|super collagen)|super collagen liftshot|collagen liftshot)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Collagen Supplements"],
      [/\b(vitalbeautie.*super essential|metabolic maintenance same)\b/i,"Nutrition > Vitamins, Minerals & Supplements"],
      [/\b(elgydium|mouthwash|oral rinse)\b/i,"Oral Hygiene > Mouthwash"],
      [/\b(toothbrush|szczoteczka do zebow)\b/i,"Oral Hygiene > Toothbrushes"],
      [/\b(vitalbeautie.*energy shot|energy shot body.?brain)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Energy & Focus"],
      [/\b(super collagen liftshot|collagen liftshot)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Collagen Supplements"],
      [/\b(massage gun|percussion massager)\b/i,"Wellness > Massage & Relaxation > Massage Guns"],
      [/\b(vitalbeautie.*(meta green|metagreen)|meta green booster shot|metagreen booster shot|meta green|metagreen)\b/i,"Nutrition > Weight Management"],
      [/\b(vitalbeautie.*super retinol|super retinol|retinol 30days)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Skin Health"],
      [/\b(revita\.sod|stress related hair loss|hair loss tablets)\b/i,"Hair Care > Hair Health & Treatments > Hair Loss Treatments"],
      [/\b(meridol|mouthwash|mouth rinse|plax)\b/i,"Oral Hygiene > Mouthwash"],
      [/\b(medisept velox|velox spray)\b/i,"Home Cleaning & Care > Disinfectants"],
      [/\b(demoxoft|eyelid cleanser|plyn do oczyszczania powiek)\b/i,"Eye Care > Eyelid Cleansers"],
      [/\b(colgate plax|mouthwash|oral rinse|plyn do plukania jamy ustnej)\b/i,"Oral Hygiene > Mouthwash"],
      [/\b(essential oil|olejek eteryczny|sandalwood oil|olejki eteryczne)\b/i,"Wellness > Alternative Therapies > Essential Oils"],
      [/\b(oral[- ]?b|toothbrush heads|replacement brush heads|koncowki do szczoteczki|koncowka do szczoteczki)\b/i,"Oral Hygiene > Toothbrushes"],
      [/\b(soundcore eye mask|sleep eye mask|sleep mask)\b/i,"Wellness > Sleep & Relaxation > Sleep Masks"],
      [/\b(mediseptol|disinfectant|surface disinfectant|plyn do dezynfekcji)\b/i,"Home Cleaning & Care > Disinfectants"],
      [/\b(multivitamin)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Multivitamins"],
      [/\b(vitamin d(?:2|3)?)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Vitamin D"],
      [/\b(vitamin c(?:\d+)?)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Vitamin C"],
      [/\b(vitamin b(?:\d+)?)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Vitamin B"],
      [/\b(omega|fish oil)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Omega Oils"],
      [/\b(probiotic)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Probiotics"],
      [/\b(mineral)\b/i,"Nutrition > Vitamins, Minerals & Supplements > Minerals"],
      [/\b(vitamin|supplement|herbal|capsule|gummy supplement)\b/i,"Nutrition > Vitamins, Minerals & Supplements"],
      [/\b(whey protein|protein powder)\b/i,"Nutrition > Sports Supplements > Protein Powders"],
      [/\b(creatine)\b/i,"Nutrition > Sports Supplements > Creatine"],
      [/\b(pre workout)\b/i,"Nutrition > Sports Supplements > Pre-Workout"],
      [/\b(post workout|recovery)\b/i,"Nutrition > Sports Supplements > Post-Workout"],
      [/\b(electrolyte|amino acid|mass gainer)\b/i,"Nutrition > Sports Supplements"],
      [/\b(first aid|bandage|dressing|gauze|medical tape|wound care)\b/i,"First Aid & Wound Care > First Aid"],
      [/\b(thermometer|blood pressure|glucose monitor|pulse oximeter|body composition|weighing scale)\b/i,"Medical Devices & Equipment > Diagnostic & Monitoring Devices"],
      [/\b(toothbrush|toothpaste|dental floss|mouthwash|oral irrigator|feminine care|incontinence)\b/i,"Oral Hygiene"],
      [/\b(wheelchair|walking stick|cane|walker|mobility|brace|support sleeve|orthopedic)\b/i,"Medical Devices & Equipment > Mobility & Daily Living Aids"],
      [/\b(pain relief|hot and cold|heating pad|ice pack|massage gun|tens unit|ems unit)\b/i,"First Aid & Wound Care > Hot & Cold Therapies"],
      [/\b(sleep aid|earplugs|eye mask|melatonin|relaxation|aromatherapy)\b/i,"Wellness > Sleep & Relaxation"],
      [/\b(reading glasses|magnifier|hearing aid|hearing accessories)\b/i,"Eye Care"],
      [/\b(nebulizer|inhaler|medical device|medical equipment|diagnostic)\b/i,"Medical Devices & Equipment > Diagnostic & Monitoring Devices"]
    ],
    "Sports": [
      [/\b(benlee.*(boxing gloves|rekawice bokserskie)|rekawice bokserskie|boxing gloves)\b/i,"Boxing > Gloves"],
      [/\b(ciezarek karpiowy|anaconda crank|glowka mikado|jig head|fishing weight)\b/i,"Fishing > Fishing Tackle"],
      [/\b(sturmey archer|race face.*crank|saddle cover|sworzen nachylenia kolumny yamaha)\b/i,"Cycling > Bike Components"],
      [/\b(victorinox.*(farmer|skipper|scyzoryk)|bagnet m57|zestaw do czyszczenia broni|wycior)\b/i,"Hunting > Tactical Gear & Accessories"],
      [/\b(stroj bramkarski|goalkeeper kit)\b/i,"Soccer > Soccer Clothing & Accessories"],
      [/\b(wedk[aą]|wędk[aą]|fishing rod)\b/i,"Fishing > Fishing Rods"],
      [/\b(abu garcia|svartzonker|kretlik|krętlik|fishing swivel)\b/i,"Fishing > Fishing Tackle"],
      [/\b(frp spring seat|training wheels|wheelie bar|125cc dirt bike)\b/i,"Sports Apparel > Sports Accessories"],
      [/\b(peltor sport tac|peltor sporttac)\b/i,"Hunting > Hunting Accessories"],
      [/\b(odlo performance warm|fischer shop kit)\b/i,"Sports Apparel > Sports Clothing"],
      [/\b(oakley flak 2 0|oakley flak)\b/i,"Sports Sunglasses > Performance Sunglasses"],
      [/\b(peltor sporttac|hearing protection|ear defenders)\b/i,"Hunting > Hunting Accessories"],
      [/\b(2 sztuki mata fitness|mata fitness do cwiczen|exercise mat)\b/i,"Fitness & Gym > Exercise Mats"],
      [/\b(oakley flak 2\.0|sports sunglasses)\b/i,"Sports Sunglasses > Performance Sunglasses"],
      [/\b(wioslarz powietrzny|rowing machine|york fitness turbine)\b/i,"Fitness & Gym > Cardio Machines > Rowing Machines"],
      [/\b(komin termoaktywny|brubeck athletic)\b/i,"Sports Apparel > Sports Accessories"],
      [/\b(sport arsenal art\. 312|sakwa wodoszczelna)\b/i,"Cycling > Bike Bags & Panniers"],
      [/\b(rexing h3|electronic animal caller|trail cam|trail camera)\b/i,"Hunting > Hunting Accessories"],
      [/\b(rexing m1s monocular|monocular)\b/i,"Hunting > Outdoor Optics > Monoculars & Spotting Scopes"],
      [/\b(rexing hiking backpacking compass|hiking compass)\b/i,"Camping & Outdoor > Hiking Gear"],
      [/\b(manns ripper|ripper 45mm|savage gear seeker)\b/i,"Fishing > Baits & Lures"],
      [/\b(zestaw sztuccow outwell|outwell bbq set)\b/i,"Camping & Outdoor > Outdoor Cooking"],
      [/\b(manns ripper|ripper 45mm)\b/i,"Fishing > Baits & Lures"],
      [/\b(peltor sporttac|hearing protection|ear defenders)\b/i,"Hunting > Hunting Accessories"],
      [/\b(mata.*jogi|yoga mat)\b/i,"Fitness & Gym > Yoga & Pilates > Yoga Mats"],
      [/\b(lebron 8|nike.*lebron)\b/i,"Sports Apparel > Sports Footwear"],
      [/\b(topeak modula cage|bottle cage|koszyk na butelki)\b/i,"Cycling > Bike Components"],
      [/\b(xp orx|metal detector|wykrywacz xp)\b/i,"Hunting > Metal Detectors"],
      [/\b(helikon.*(pouch|zasobnik)|tactical pouch|dump pouch|utility pouch)\b/i,"Hunting > Tactical Gear & Accessories"],
      [/\b(method feeder|feeder pellet|pellet.*method feeder)\b/i,"Fishing > Baits & Lures"],
      [/\b(thermal underwear|bielizna termoaktywna|sports bra|leggings|legginsy|outdoor voices|exercise dress)\b/i,"Sports Apparel > Sports Clothing"],
      [/\b(thermal underwear|bielizna termoaktywna|sports bra|leggings|legginsy|outdoor voices|exercise dress)\b/i,"Sports Apparel > Sports Clothing"],
      [/\b(yoga mat|mata do jogi)\b/i,"Fitness & Gym > Yoga & Pilates > Yoga Mats"],
      [/\b(xp orx|metal detector|wykrywacz xp)\b/i,"Hunting > Metal Detectors"],
      [/\b(helikon.*(pouch|zasobnik)|tactical pouch|dump pouch|utility pouch)\b/i,"Hunting > Tactical Gear & Accessories"],
      [/\b(method feeder|feeder pellet|pellet.*method feeder)\b/i,"Fishing > Baits & Lures"],
      [/\b(sports bra|leggings|legginsy|carpatree)\b/i,"Sports Apparel > Sports Clothing"],
      [/\b(night vision goggles|night vision binoculars|rexing b1)\b/i,"Hunting > Outdoor Optics > Night Vision"],
      [/\b(fitness cube|muscle balm|post workout|post-workout)\b/i,"Sports Medicine > Therapy & Rehabilitation > Muscle Recovery"],
      [/\b(plecionka|fishing braid|fishing line)\b/i,"Fishing > Lines & Hooks"],
      [/\b(fishing|fishing net|landing net|podbierak|glowka jigowa|jig head)\b/i,"Fishing > Fishing Tackle"],
      [/\b(tennis|court)\b(?=.*\b(shoes?|sneakers?|trainers?|footwear)\b)|\b(tennis shoes?|tennis sneakers?|tennis footwear)\b/i,"Tennis > Tennis Shoes"],
      [/\b(dumbbell|kettlebell|weight plate|barbell|resistance band|weight bench|power rack|home gym)\b/i,"Fitness & Gym"],
      [/\b(treadmill|exercise bike|elliptical|rowing machine|jump rope|stepper)\b/i,"Fitness & Gym > Cardio Machines"],
      [/\b(yoga mat)\b/i,"Fitness & Gym > Yoga & Pilates > Yoga Mats"],
      [/\b(pilates)\b/i,"Fitness & Gym > Yoga & Pilates > Pilates Equipment"],
      [/\b(yoga)\b/i,"Fitness & Gym > Yoga & Pilates"],
      [/\b(running|jogging)\b/i,"Running"],
      [/\b(bike helmet|cycling helmet)\b/i,"Cycling > Helmets & Protection"],
      [/\b(bicycle|mountain bike|road bike|bike)\b/i,"Cycling > Bicycles"],
      [/\b(bike pump|bike light|bike repair)\b/i,"Cycling > Pumps & Repair"],
      [/\b(cycling)\b/i,"Cycling"],
      [/\b(padel)\b/i,"Padel"],
      [/\b(tennis)\b/i,"Tennis"],
      [/\b(badminton)\b/i,"Badminton"],
      [/\b(squash|racquet|racket)\b/i,"Tennis"],
      [/\b(basketball)\b/i,"Basketball"],
      [/\b(baseball)\b/i,"Baseball"],
      [/\b(volleyball)\b/i,"Volleyball"],
      [/\b(ice hockey)\b/i,"Ice Hockey"],
      [/\b(field hockey)\b/i,"Field Hockey"],
      [/\b(soccer|football|goal|shin guard)\b/i,"Soccer"],
      [/\b(camping|hiking|trekking|climbing|tent|sleeping bag|backpack)\b/i,"Camping & Outdoor"],
      [/\b(swimming|surf|paddleboard|kayak|diving|snorkel)\b/i,"Water Sports"],
      [/\b(ski|snowboard|ice skate)\b/i,"Winter Sports"],
      [/\b(golf)\b/i,"Golf"],
      [/\b(boxing)\b/i,"Boxing"],
      [/\b(martial arts|karate|taekwondo|mma)\b/i,"Martial Arts"],
      [/\b(sports? apparel|sports? clothing|sports? shoes|sports? bag|athletic wear)\b/i,"Sports Apparel"]
    ],
    "Automotive": [
      [/\b(rexing installation service)\b/i,"Vehicle Electronics > Dash Cameras"],
      [/\b(spring seat|training wheels|wheelie bar|125cc dirt bike)\b/i,"Motorcycles, Accessories & Parts"],
      [/\b(rexing installation service)\b/i,"Vehicle Electronics > Dash Cameras"],
      [/\b(rexing cpw 1|wireless apple car play adapter)\b/i,"Vehicle Electronics > CarPlay & Android Auto"],
      [/\b(rexing obd2 scanner|obd2 scanner)\b/i,"Vehicle Tools > Diagnostic Tools"],
      [/\b(rexing fuse tap|add a circuit adapter)\b/i,"Car Parts > Batteries & Electrical"],
      [/\b(rexing type[- ]?c gps logger|gps logger)\b/i,"Vehicle Electronics > GPS & Navigation"],
      [/\b(rexing type[- ]?c smart hardwire kit|smart hardwire kit|hardwire kit)\b/i,"Vehicle Electronics > Dash Cameras"],
      [/\b(rexing l4 series|dash cams?|dash cameras?)\b/i,"Vehicle Electronics > Dash Cameras"],
      [/\b(rexing adhesive mount|dash cam mount|dash camera mount)\b/i,"Vehicle Electronics > Dash Cameras"],
      [/\b(rexing type[- ]?c gps module|gps module)\b/i,"Vehicle Electronics > GPS & Navigation"],
      [/\b(tesla to j1772|ev charging adapter|charging adapter)\b/i,"Car Accessories > Electric Vehicle Charging > Charging Adapters"],
      [/\b(wheel lock removal|lug nuts)\b/i,"Vehicle Tools > Hand Tools"],
      [/\b(running boards|nerf bars|tonneau cover|boat trailer winch)\b/i,"Car Accessories > Roof Racks & Towing"],
      [/\b(floor mats)\b/i,"Car Accessories > Seat Covers & Floor Mats"],
      [/\b(atv|quad bike|all terrain vehicle|quadricycle)\b/i,"Motorcycles, Accessories & Parts > ATV & Powersports"]
    ],
    "Electronics": [
      [/\b(xiaomi mi band.*(strap|pasek)|pasek do xiaomi mi band)\b/i,"Wearable Technology > Wearable Accessories"],
      [/\b(soundcore work.*(bracelet|necklace)|power ?conf s3 speakerphone)\b/i,"Audio > Audio Accessories"],
      [/\b(rexing master n1.*battery charger|battery charger and maintainer)\b/i,"Car Electronics"],
      [/\b(rexing 4-port tesla docking station|rexing aux2 mini bluetooth receiver)\b/i,"Car Electronics"],
      [/\b(rexing card viewer|kingston canvas|microsdxc|micro sd card|micro sdxc|sd card reader)\b/i,"Computers > Storage & Memory"],
      [/\b(dji mini 2|dji phantom).*(tablet|phone|holder)|\b(uchwyt na tablet dla dji)\b/i,"Cameras & Photography > Camera Accessories"],
      [/\b(baby yoda.*(stojak|stand)|stojak.*telefon.*baby yoda)\b/i,"Phones & Tablets > Phone Mounts & Holders"],
      [/\b(soundcore nebula carry case)\b/i,"TV & Home Theater > Projector Accessories"],
      [/\b(life q30|soundcore p30i|soundcore v20i|space one pro|bluetooth headphone|over-ear headphone|earbuds)\b/i,"Audio > Headphones"],
      [/\b(watch strap|watch band|samsung galaxy watch.*strap|pasek do samsung gear|charger samsung galaxy watch)\b/i,"Wearable Technology > Wearable Accessories"],
      [/\b(kabel mini jack.*rca|mini jack.*rca|baseus usb-c cable|baseus usb c cable|hdmi to micro hdmi adapter)\b/i,"Audio > Audio Accessories"],
      [/\b(video capture card)\b/i,"Cameras & Photography > Camera Accessories"],
      [/\b(anker prime wireless charging station|wireless charging station|3-in-1 charger)\b/i,"Phones & Tablets > Wireless Chargers"],
      [/\b(pilot do tv|tv remote|remote control.*tv|rc802n|rc3000)\b/i,"TV & Home Theater > Remote Controls"],
      [/\b(dji phantom.*(tablet|phone)|uchwyt.*dji phantom|tablet holder.*dji phantom)\b/i,"Cameras & Photography > Camera Accessories"],
      [/\b(anker prime wireless charging station|wireless charging station|3-in-1 charger)\b/i,"Phones & Tablets > Wireless Chargers"],
      [/\b(zasilacz antenowy|wzmacniacz dvb[- ]?t2|antenna power supply|tv antenna amplifier)\b/i,"TV & Home Theater > Antennas & Accessories"],
      [/\b(satel perfecta|alarm control panel|alarm bezprzewodowy satel|zestaw alarmowy satel)\b/i,"Smart Home > Sensors & Alarms"],
      [/\b(tablet battery|bateria tablet)\b/i,"Phones & Tablets > Batteries & Power Supplies"],
      [/\b(hdmi cable|kabel hdmi)\b/i,"TV & Home Theater > Cables & Accessories"],
      [/\b(phone mount|phone holder|crab phone mount|car phone mount)\b/i,"Phones & Tablets > Phone Mounts & Holders"],
      [/\b(power bank|portable charger|battery pack|wireless power bank)\b/i,"Phones & Tablets > Power Banks & Portable Chargers"],
      [/\b(i ?phone|apple i ?phone)\b/i,"Phones & Tablets > Smartphones > Apple iPhone"],
      [/\b(samsung galaxy (?:s|z|a|m|f|note)\s?\d*|galaxy s\d+|galaxy z\w*|galaxy a\d+)\b/i,"Phones & Tablets > Smartphones > Samsung Galaxy"],
      [/\b(google pixel|pixel phone)\b/i,"Phones & Tablets > Smartphones > Google Pixel"],
      [/\b(smartphone|mobile phone|cell phone|android phone|android smartphone)\b/i,"Phones & Tablets > Smartphones > Other Android Smartphones"],
      [/\b(basic phone|feature phone)\b/i,"Phones & Tablets > Basic Phones"],
      [/\b(i ?pad|apple tablet)\b/i,"Phones & Tablets > Tablets > Apple iPad"],
      [/\b(samsung galaxy tab|galaxy tab)\b/i,"Phones & Tablets > Tablets > Samsung Galaxy Tab"],
      [/\b(windows tablet|surface pro|surface go)\b/i,"Phones & Tablets > Tablets > Windows Tablets"],
      [/\b(android tablet|tablet computer|tablet pc|tablet)\b/i,"Phones & Tablets > Tablets > Android Tablets"],
      [/\b(e reader|e-reader|kindle)\b/i,"Phones & Tablets > E-Readers"],
      [/\b(macbook|mac book)\b/i,"Computers > Laptops > Apple MacBook"],
      [/\b(chromebook)\b/i,"Computers > Laptops > Chromebooks"],
      [/\b(gaming laptop|laptop gaming)\b/i,"Computers > Laptops > Gaming Laptops"],
      [/\b(mobile workstation|workstation laptop)\b/i,"Computers > Laptops > Mobile Workstations"],
      [/\b(2[- ]in[- ]1 laptop|convertible laptop|laptop tablet)\b/i,"Computers > Laptops > 2-in-1 & Convertible Laptops"],
      [/\b(business laptop)\b/i,"Computers > Laptops > Business Laptops"],
      [/\b(windows laptop|windows notebook)\b/i,"Computers > Laptops > Windows Laptops"],
      [/\b(laptop|notebook|ultrabook)\b/i,"Computers > Laptops"],
      [/\b(gaming desktop|gaming pc)\b/i,"Computers > Desktop Computers > Gaming Desktops"],
      [/\b(workstation|cad workstation|professional workstation)\b/i,"Computers > Desktop Computers > Workstations"],
      [/\b(all[- ]in[- ]one pc|all[- ]in[- ]one computer|imac)\b/i,"Computers > Desktop Computers > All-in-One PCs"],
      [/\b(mini pc|mini computer)\b/i,"Computers > Desktop Computers > Mini PCs"],
      [/\b(desktop computer|desktop pc|pc tower|tower pc)\b/i,"Computers > Desktop Computers > Tower PCs"],
      [/\b(graphics card|gpu)\b/i,"Computers > Computer Components > Graphics Cards"],
      [/\b(processor|cpu)\b/i,"Computers > Computer Components > Processors & CPUs"],
      [/\b(motherboard)\b/i,"Computers > Computer Components > Motherboards"],
      [/\b(ram memory|memory kit|ddr[345])\b/i,"Computers > Computer Components > RAM & Memory"],
      [/\b(ssd|solid state drive|hard drive|hdd)\b/i,"Computers > Computer Components > SSD & Hard Drives"],
      [/\b(computer monitor|monitor)\b/i,"Computers > Monitors"],
      [/\b(keyboard|computer mouse|router|network switch)\b/i,"Computers"],
      [/\b(camera|dslr|mirrorless|camcorder|webcam|camera lens|tripod|action cam)\b/i,"Cameras & Photography"],
      [/\b(headphones|earbuds|earphones|speaker|microphone|soundbar|audio)\b/i,"Audio"],
      [/\b(television|smart tv|projector|home theater|streaming device|tv mount)\b/i,"TV & Home Theater"],
      [/\b(smart home|smart plug|smart bulb|security camera|smart doorbell|home hub)\b/i,"Smart Home"],
      [/\b(smartwatch|fitness tracker|vr headset|virtual reality)\b/i,"Wearable Technology"],
      [/\b(dash cam|dashcam|gps navigation|carplay|android auto|car audio|backup camera)\b/i,"Car Electronics"]
    ],
    "Fashion": [
      [/\b(brubeck active wool|czapka merino)\b/i,"Accessories > Hats & Caps"],
      [/\b(goomee.*hair loop|hair loop set|hair tie set)\b/i,"Accessories > Hair Accessories"],
      [/\b(koszulka meska|koszulka patriotyczna)\b/i,"Men's Clothing > T-Shirts & Polos"],
      [/\b(flip flops?|claquettes)\b/i,"Shoes > Sandals"],
      [/\b(dream pairs.*flip flops|comfortable arch support flip flops)\b/i,"Shoes > Sandals"],
      [/\b(bruno marc.*(socks?|sock)|cotton crew athletic dress socks)\b/i,"Clothing > Socks"],
      [/\b(blissy silk scrunchie|blissy.*scrunchie)\b/i,"Accessories > Hair Accessories"],
      [/\b(aeriscape|aeroraise|leisure path)\b/i,"Shoes > Sneakers"],
      [/\b(guardian orbit)\b/i,"Shoes > Kids' Shoes"],
      [/\b(breloczek karabinczyk glowa konia|horse head keychain)\b/i,"Accessories > Keychains & Key Rings"],
      [/\b(brocchi travel toiletry bag|travel toiletry bag|toiletry bag)\b/i,"Bags & Luggage > Toiletry Bags"],
      [/\b(shone 001[- ]?002|shone)\b/i,"Shoes > Kids' Shoes"],
      [/\b(marella sport.*(coat|jacket|knitted))\b/i,"Women's Clothing > Jackets & Coats"],
      [/\b(wigs?|lace wigs?|glueless wigs?|hair extensions|pre cut lace)\b/i,"Accessories > Wigs & Hair Extensions"],
      [/\b(leather belt|mens belt|men's belt)\b/i,"Accessories > Belts"],
      [/\b(ankle boot|chelsea boot|booties)\b/i,"Shoes > Boots"],
      [/\b(espadrille|espadrilles)\b/i,"Shoes > Sandals"],
      [/\b(headwrap|head band|headband)\b/i,"Accessories > Hair Accessories"],
      [/\b(miniskirt|pleated skirt)\b/i,"Women's Clothing > Skirts"],
      [/\b(dress|skirt|blouse|women's top|women clothing|leggings|women jeans|women jacket|lingerie|swimwear|bikini)\b/i,"Women's Clothing"],
      [/\b(men's shirt|men's jeans|men clothing|men jacket|polo shirt|men trousers|men underwear)\b/i,"Men's Clothing"],
      [/\b(kids clothing|girls clothing|boys clothing|school uniform)\b/i,"Kids' Clothing"],
      [/\b(dress)\b/i,"Clothing > Dresses"],
      [/\b(t[- ]?shirts?|tees?|tops?)\b/i,"Clothing > T-Shirts & Tops"],
      [/\b(shirts?|blouses?)\b/i,"Clothing > Shirts & Blouses"],
      [/\b(jeans|trousers|pants)\b/i,"Clothing > Jeans & Trousers"],
      [/\b(shorts?)\b/i,"Clothing > Shorts"],
      [/\b(jackets?|coats?)\b/i,"Clothing > Jackets & Coats"],
      [/\b(hoodies?|sweatshirts?|sweaters?)\b/i,"Clothing > Sweatshirts & Hoodies"],
      [/\b(activewear|sportswear|leggings|tracksuit)\b/i,"Clothing > Activewear"],
      [/\b(underwear|lingerie|sleepwear|pajamas?|pyjamas)\b/i,"Clothing > Underwear & Sleepwear"],
      [/\b(socks?|skarpet(y|ki))\b/i,"Clothing > Socks"],
      [/\b(gold ring|engagement ring|pierscionek)\b/i,"Jewelry > Rings"],
      [/\b(neck gaiter)\b/i,"Accessories > Scarves"],

      [/\b(shoes|sneakers|boots|sandals|heels|flats|slippers)\b/i,"Shoes"],
      [/\b(handbag|tote bag|purse|wallet|backpack|suitcase|duffel|luggage)\b/i,"Bags & Luggage"],
      [/\b(jewelry|jewellery|necklace|bracelet|earrings|ring)\b/i,"Jewelry"],
      [/\b(sunglasses|eyewear|belt|hat|cap|scarf|gloves|hair accessory|bonnet|headwrap)\b/i,"Accessories"]
    ],
    "Babies": [
      [/\b(seysso baby penguin|baby penguin.*koncowki|baby penguin.*heads)\b/i,"Hygiene & Wellness > Baby Grooming"],
      [/\b(blissy toddler pillowcase)\b/i,"Nursery > Bedding"],
      [/\b(brush[- ]?baby|baby toothpaste|pasta do zebow dla dzieci)\b/i,"Hygiene & Wellness > Baby Health"],
      [/\b(cherry baby perfume|baby perfume)\b/i,"Hygiene & Wellness > Baby Fragrances"],
      [/\b(tweezerman baby manicure|baby manicure kit|baby nail kit)\b/i,"Hygiene & Wellness > Baby Grooming"],
      [/\b(mustela|barrier cream|emollient cream)\b/i,"Hygiene & Wellness > Baby Skin Care"],
      [/\b(baby tous|new baby)\b/i,"Hygiene & Wellness > Baby Fragrances"],
      [/\b(baby massage oil|baby body oil)\b/i,"Hygiene & Wellness > Baby Skin Care"],
      [/\b(diaper|nappy|changing pad|diaper bag|diaper pail)\b/i,"Diaper Changing"],
      [/\b(baby wash|baby shampoo|baby bath)\b/i,"Hygiene & Wellness > Baby Bath"],
      [/\b(baby lotion|baby cream|baby oil|baby butter|baby balm|baby wipes)\b/i,"Hygiene & Wellness > Baby Skin Care"],
      [/\b(bottle|nipple|breast pump|breastfeeding|high chair|bottle warmer|baby formula)\b/i,"Feeding & Nursing"],
      [/\b(stroller|pushchair|pram|travel system)\b/i,"Strollers & Accessories"],
      [/\b(infant car seat|convertible car seat|booster seat|car seat base)\b/i,"Car Seats & Accessories"],
      [/\b(baby carrier|baby sling|marsupial)\b/i,"Baby Carriers"],
      [/\b(baby monitor|safety gate|corner guard|cabinet lock)\b/i,"Baby Safety"],
      [/\b(crib|nursery|crib mattress|changing table|baby bedding|nursery decor)\b/i,"Nursery"],
      [/\b(newborn|infant|baby clothes|baby clothing|baby bodysuit|baby sleepsuit)\b/i,"Baby Clothing"],
      [/\b(teether|rattle|baby toy|activity gym|bath toy|pacifier|soother)\b/i,"Baby Toys"]
    ],
    "Home & Living": [
      [/\b(dywan|dywany|rug|carpet)\b/i,"Home Décor"],
      [/\b(fotel wiszacy|hustawka|fotel ogrodowy|kosz hustawka|bujany ogrodowy)\b/i,"Furniture > Outdoor Furniture"],
      [/\b(tetris icon light)\b/i,"Lighting > Table & Floor Lamps"],
      [/\b(vango magma flask|termos|kubeczki jednorazowe|podstawka korkowa)\b/i,"Kitchen & Dining > Drinkware"],
      [/\b(wypelnienie pudelka prezentowego)\b/i,"Home Décor > Decorative Objects"],
      [/\b(noga pajak|tv cabinet|wooden tv cabinet)\b/i,"Furniture > Living Room Furniture"],
      [/\b(naklejki dekoracyjne motylki)\b/i,"Home Décor > Decorative Objects"],
      [/\b(thermoval.*heating mat)\b/i,"Home Improvement > Electrical"],
      [/\b(nice hopp|nice hopp era|zestaw automatyki do bramy)\b/i,"Home Improvement > Electrical"],
      [/\b(aeriscape|aeroraise|leisure path)\b/i,"Home Décor > Decorative Objects"],
      [/\b(sloik.*pet|pet plastic jar|plastic pet jar)\b/i,"Kitchen & Dining > Food Storage"],
      [/\b(aeriscape|baskets imprimees en 3d|3d printed baskets)\b/i,"Home Décor > Decorative Objects"],
      [/\b(sloik.*pet|pet plastic jar|plastic pet jar)\b/i,"Kitchen & Dining > Food Storage"],
      [/\b(butelka pet|pet 200ml|bottle with dispenser)\b/i,"Kitchen & Dining > Drinkware"],
      [/\b(zestaw do dekoracji na swieta|swiateczny diy|christmas decoration kit|holiday decoration set)\b/i,"Home Décor > Seasonal Decor"],
      [/\b(pudelko niespodzianka ze zdjeciami|photo surprise box)\b/i,"Home Décor > Decorative Objects"],
      [/\b(decanter|carafe|water pitcher|drinking glass set|glass set|kubek)\b/i,"Kitchen & Dining > Drinkware"],
      [/\b(kanapa|sofa bed|sofa|couch)\b/i,"Furniture > Living Room Furniture"],
      [/\b(desk light|desk lamp)\b/i,"Lighting > Desk Lamps"],
      [/\b(sofa|couch|bed frame|dresser|wardrobe|dining table|office chair|bookcase|furniture)\b/i,"Furniture"],
      [/\b(cookware|bakeware|kitchen|knife|cutlery|tableware|mug|cup|glassware|food storage|tea strainer|tea infuser|tea filter)\b/i,"Kitchen & Dining"],
      [/\b(bedsheet|sheet set|duvet|comforter|pillow|blanket|towel|bath mat|shower curtain)\b/i,"Bedding & Bath"],
      [/\b(wall art|wall decor|mirror|candle|vase|decorative|clock|diffuser)\b/i,"Home Décor"],
      [/\b(storage|organizer|shelving|closet|laundry basket|storage bin)\b/i,"Storage & Organization"],
      [/\b(cleaning|detergent|laundry|paper towel|tissue|air freshener)\b/i,"Cleaning & Household"],
      [/\b(lamp|lighting|light fixture|ceiling light|desk lamp)\b/i,"Lighting"],
      [/\b(hardware|paint|plumbing|electrical|home improvement|door lock)\b/i,"Home Improvement"]
    ],
    "Appliances": [
      [/\b(makita vc2000l|industrial vacuum cleaner)\b/i,"Floor Care > Vacuum Cleaners"],
      [/\b(electric cooler|portable cooler|everfrost)\b/i,"Kitchen Appliances > Portable Coolers"],
      [/\b(robot vacuum|roborock|xiaomi mi robot)\b/i,"Floor Care > Robot Vacuums"],
      [/\b(tz80001b|coffee machine cleaning tablets|tabletki czyszczace do ekspresow)\b/i,"Kitchen Appliances > Coffee Machine Accessories"],
      [/\b(coffee machine|espresso machine|blender|mixer|air fryer|microwave|toaster|food processor|refrigerator)\b/i,"Kitchen Appliances"],
      [/\b(washing machine|washer|dryer|iron|steamer)\b/i,"Laundry Appliances"],
      [/\b(vacuum|robot vacuum|steam cleaner)\b/i,"Floor Care"],
      [/\b(air conditioner|fan|heater|air purifier|humidifier|dehumidifier)\b/i,"Climate Control"],
      [/\b(hair dryer|electric shaver|epilator|electric toothbrush)\b/i,"Personal Appliances"]
    ],
    "Garden": [
      [/\b(seeds?|bulbs?|fertilizer|soil|planter|flower pot|watering|irrigation|garden tool)\b/i,"Gardening"],
      [/\b(leaf blower|cordless blower|dmuchawa akumulatorowa)\b/i,"Lawn Care > Leaf Blowers"],
      [/\b(lawn mower|trimmer|edger|leaf blower|lawn treatment)\b/i,"Lawn Care"],
      [/\b(patio|outdoor furniture|grill|barbecue|canopy|garden decor)\b/i,"Outdoor Living"],
      [/\b(pool|spa|hot tub)\b/i,"Pools & Spas"]
    ],
    "Pets": [
      [/\b(pet spray|deodorizing.*pet|finishing.*pet spray)\b/i,"Pet Grooming & Health > Deodorizing & Finishing Sprays"],
      [/\b(dog food|dog treat)\b/i,"Dogs > Dog Food & Treats"],
      [/\b(dog harness|dog leash|dog collar)\b/i,"Dogs > Collars, Leashes & Harnesses"],
      [/\b(dog bed)\b/i,"Dogs > Beds & Furniture"],
      [/\b(dog)\b/i,"Dogs"],
      [/\b(cat food|cat treat)\b/i,"Cats > Cat Food"],
      [/\b(cat litter|litter box)\b/i,"Cats > Litter & Litter Boxes"],
      [/\b(cat)\b/i,"Cats"],
      [/\b(bird|avian)\b/i,"Birds"],[/\b(aquarium|fish tank|fish food)\b/i,"Fish & Aquatics"],
      [/\b(hamster|rabbit|guinea pig|small animal)\b/i,"Small Animals"]
    ],
    "Toys & Games": [
      [/\b(bankrut|scrabble|toy story.*skaczace widelce)\b/i,"Board Games & Puzzles > Board Games"],
      [/\b(karty do gry|nicol bolas scheme|fifa 365.*karty|fifa 365 2020)\b/i,"Board Games & Puzzles > Card Games"],
      [/\b(harmonijek kontrastowych|harmonijki kontrastowe)\b/i,"Creative & Learning > Musical Toys"],
      [/\b(playmata|mata do gry)\b/i,"Game Tables & Surfaces > Play Surfaces"],
      [/\b(cegla.*klocki|klocki.*650 sztuk)\b/i,"Building & Construction > Building Sets"],
      [/\b(tor lukowy|tor łukowy|piko.*skala g|modelowy tor)\b/i,"Model Kits"],
      [/\b(funko pop)\b/i,"Dolls & Figures > Action Figures"],
      [/\b(bburago|burago|szkielet wyciety laserem)\b/i,"Model Kits"],
      [/\b(kostki do gry)\b/i,"Board Games & Puzzles > Dice & Accessories"],
      [/\b(karty piotrus)\b/i,"Board Games & Puzzles > Card Games"],
      [/\b(ravensburger.*(gra|game)|dzieci kontra rodzice)\b/i,"Board Games & Puzzles > Board Games"],
      [/\b(secret life of pets.*(game|gra)|snakes and ladders)\b/i,"Board Games & Puzzles > Board Games"],
      [/\b(secret life of pets.*(game|gra)|snakes and ladders)\b/i,"Board Games & Puzzles > Board Games"],
      [/\b(jigapix pets|nintendo ds)\b/i,"Video Games > Video Games > Nintendo DS"],
      [/\b(model statku|drewniany model statku|wooden ship model)\b/i,"Model Kits"],
      [/\b(lego|building block|construction set|building set)\b/i,"Building & Construction"],
      [/\b(doll|action figure|figurine)\b/i,"Dolls & Figures"],
      [/\b(board game|card game|puzzle|jigsaw)\b/i,"Board Games & Puzzles"],
      [/\b(ride on|playhouse|outdoor toy|water toy)\b/i,"Outdoor Play"],
      [/\b(art and craft|craft kit|stem toy|educational toy|learning toy)\b/i,"Creative & Learning"],
      [/\b(video game|gaming console|controller|gaming headset)\b/i,"Video Games"]
    ],
    "Food & Grocery": [
      [/\b(osulloc|tea|kombucha)\b/i,"Beverages > Tea"],
      [/\b(pasta|rice)\b/i,"Pantry Staples > Pasta & Rice"],
      [/\b(cooking oil|olive oil)\b/i,"Pantry Staples > Cooking Oils"],
      [/\b(sauce|condiment)\b/i,"Pantry Staples > Sauces & Condiments"],
      [/\b(flour|baking|canned food)\b/i,"Pantry Staples"],
      [/\b(chocolate|candy|cookie|biscuit|chips|snack)\b/i,"Snacks & Sweets"],
      [/\b(coffee)\b/i,"Beverages > Coffee"],
      [/\b(tea)\b/i,"Beverages > Tea"],
      [/\b(water)\b/i,"Beverages > Water"],
      [/\b(juice|soft drink|beverage)\b/i,"Beverages"],
      [/\b(organic|gluten free|vegan|dietary food)\b/i,"Specialty & Organic"],
      [/\b(gift basket|honey|gourmet|gift set)\b/i,"Food Gifts"]
    ],
    "Books & Media": [
      [/\b(mulan bd)\b/i,"Movies & TV > Blu-ray"],
      [/\b(addams family.*(dvd|seasons)|ash burn baby burn.*scd dvd)\b/i,"Movies & TV > DVD"],
      [/\b(cd nowa|cd stare|album.*cd|cd album|5cd|12cd|baby s gang.*album|mate o.*pentecoste live|love songs from the 50|stare tasmy|baby s gang challenger|cd twoje imie|plyta cd|piosenki maluszka|dmx.*cd|svensson.*trio|psychocountry|monilove.*cd)\b/i,"Music > CDs"],
      [/\b(malowanki|maluszkowe malowanie|kolorowanka|koloruje|czytaj i koloruj|dzikie zwierzeta.*odkrywam dzwieki|milly the monkey|zwierzeta na wsi)\b/i,"Books > Children's Books"],
      [/\b(repetytorium|chemia lo|egzamin osmoklasisty|gramatyka angielska|czytanie ze zrozumieniem|amici d italia|podrecznik|jezyk angielski)\b/i,"Books > Education & Reference"],
      [/\b(travelbook|bali i lombok|budapeszt i balaton|kenia podroze|europa xxl political|rough guides)\b/i,"Books > Travel & Geography"],
      [/\b(wielkie klamstewka|salwa honorowa|firefly lane|mroczniejszy odcien magii|zakochani do szalenstwa|pancerne serce|wilczerka|rejwach|odrodzeni|antygona|dziewczynka z parku|szkola zycia)\b/i,"Books > Fiction"],
      [/\b(gospodarka pasieczna|man s search for meaning|traktat o wladzy|europa burzliwy|ewangelia wg sw jana|swieta pani objawienia|1000 pytan ekonomia|1000 pytan)\b/i,"Books > Nonfiction"],
      [/\b(historia powszechna|wampire knight|manga|nadejscie nocy|obliczenia kwantowe|zbior zadan|wymiary zycia|9z dziewieciu swiatow|pomysl na rocznice|twoje imie)\b/i,"Books"],
      [/\b(pop jr tv songs|azuli presents miami|miami 2002|cd dvd)\b/i,"Music > CDs"],
      [/\b(korona krolow|mulan.*\b(bd|blu[- ]?ray)\b|toy story 4.*dvd|dvd|scd dvd)\b/i,"Movies & TV > DVD"],
      [/\b(cd twoje imie|twoje imie.*cd|plyta cd|płyta cd)\b/i,"Music > CDs"],
      [/\b(nadejscie nocy|wymiary zycia|obliczenia kwantowe|zbior zadan|pomysl na rocznice)\b/i,"Books > Nonfiction"],
      [/\b(ac dc let there be rock|little mix.*salute|baby boy snoop dogg|percussion collin currie|bartok.*ravel.*two pianos|pardon madame)\b/i,"Music > CDs"],
      [/\b(baby driver.*dvd|ash burn baby burn)\b/i,"Movies & TV > DVD"],
      [/\b(ac dc let there be rock|little mix.*salute|baby boy snoop dogg|percussion collin currie|bartok.*ravel.*two pianos|pardon madame)\b/i,"Music > CDs"],
      [/\b(peppa pig.*holiday|percy jackson|ksiezniczka i ksiaze|maria konopnicka dzieciom)\b/i,"Books > Children's Books"],
      [/\b(czarnogora pascal holiday)\b/i,"Books > Travel & Geography"],
      [/\b(koniec z eddym|perfekcyjna maszyna do czytania|have a nice day mankind)\b/i,"Books > Nonfiction"],
      [/\b(pride and prejudice)\b/i,"Books > Fiction"],
      [/\b(how to set up an online store)\b/i,"Books > Business & Finance"],
      [/\b(maria konopnicka dzieciom|kolorowanka z naklejkami)\b/i,"Books > Children's Books"],
      [/\b(czuly narrator|amiel irit|jan iii waza|sekret tatiany|kobieta mojego meza)\b/i,"Books > Nonfiction"],
      [/\b(yes yessongs|pardon madame)\b/i,"Music > CDs"],
      [/\b(diagnoza psychiatryczna|psychiatric diagnosis|language leader|upper[- ]intermediate|myenglishlab)\b/i,"Books > Education & Reference"],
      [/\b(terminator genisys|terminator.*4k)\b/i,"Movies & TV > Blu-ray"],
      [/\b(littlest pet shop.*(ksiazka|book|wyklejania))\b/i,"Books > Children's Books"],
      [/\b(diagnoza psychiatczna|psychiatric diagnosis|language leader|upper[- ]intermediate|myenglishlab)\b/i,"Books > Education & Reference"],
      [/\b(weekend w rytmie polo tv|iggy pop tv eye|tv eye 1977)\b/i,"Music > CDs"],
      [/\b(malo lat mam|616 naklejek|sticker book|naklejek.*czytam)\b/i,"Books > Children's Books"],
      [/\b(diagnoza psychiatryczna|psychiatric diagnosis|language leader|upper[- ]intermediate|myenglishlab)\b/i,"Books > Education & Reference"],
      [/\b(ibanez dcs50d|pasek do gitary|guitar strap)\b/i,"Music > Instruments > Guitar Accessories > Guitar Straps"],
      [/\b(love books|zabawy manualne)\b/i,"Books > Children's Books"],
      [/\b(amici d.?italia|libro dello studente|podrecznik|student book|textbook)\b/i,"Books > Education & Reference"],
      [/\b(pop jr tv songs|azuli presents miami|miami 2002|2xcd|cd\+dvd)\b/i,"Music > CDs"],
      [/\b(rough guides|travel guide|kenia podroze)\b/i,"Books > Travel & Geography"],
      [/\b(littlest pet shop.*(koloruj|czytaj|color|book|kolorowanka)|harry potter|rowling)\b/i,"Books > Children's Books"],
      [/\b(smart books|poznaje swiat|wielkie kolorowanie|littlest pet shop.*(coloring book|kolorowanka))\b/i,"Books > Children's Books"],
      [/\b(sila nawyku|george orwell)\b/i,"Books > Nonfiction"],
      [/\b(cd lotto|elite feline)\b/i,"Music > CDs"],
      [/\b(lord of the rings|wladca pierscieni|2dvd|blu[- ]?ray)\b/i,"Movies & TV > DVD"],
      [/\b(activate b1|activebook|george orwell|sila nawyku)\b/i,"Books > Education & Reference"],
      [/\b(cd lotto|elite feline)\b/i,"Music > CDs"],
      [/\b(book|ebook|novel|textbook|guide|manual)\b/i,"Books"],
      [/\b(cd|vinyl|record|digital music)\b/i,"Music"],
      [/\b(dvd|blu ray|movie|film)\b/i,"Movies & TV"],
      [/\b(magazine|periodical|journal)\b/i,"Magazines & Periodicals"]
    ],
    "Office & Technology": [
      [/\b(ad blocker ultimate for windows|adblocker ultimate for windows)\b/i,"Software > Security & Antivirus"],
      [/\b(adblocker ultimate for windows)\b/i,"Software > Security & Antivirus"],
      [/\b(moleskine.*baby|passion journal baby)\b/i,"Office Supplies > Desk Accessories"],
      [/\b(mp3 schneiden|findmyfiles|find my files|file organizer|antibrowser|startupstar|undeleter|washandgo|converter4video)\b/i,"Software > Utilities"],
      [/\b(paper|pen|pencil|stationery|filing|binder|desk accessory)\b/i,"Office Supplies"],
      [/\b(software|antivirus|security suite|productivity app|utility|file recovery)\b/i,"Software"],
      [/\b(printer|scanner|shredder|calculator|conference phone)\b/i,"Office Electronics"],
      [/\b(cable|adapter|usb hub|networking accessory|computer peripheral)\b/i,"IT Accessories"]
    ],
    "Tools & DIY": [
      [/\b(makita|mlot udarowy|młot udarowy|impact hammer|wycinarka hydrauliczna|wycinak reczny|wycinak ręczny)\b/i,"Power Tools"],
      [/\b(farba wodna w sprayu|water spray paint|paint spray)\b/i,"Paint, Adhesives & Finishing"],
      [/\b(noz krozkowy|n[oó]ż kr[aą]żkowy|rotary cutter)\b/i,"Hand Tools"],
      [/\b(drill|saw|sander|grinder|impact driver|power tool)\b/i,"Power Tools"],
      [/\b(screwdriver|wrench|pliers|hammer|hand tool)\b/i,"Hand Tools"],
      [/\b(drill bit|saw blade|sanding|tool battery|tool charger)\b/i,"Power Tool Accessories"],
      [/\b(tool storage|workbench|safety gear|measuring tool)\b/i,"Workshop & Safety"]
    ],
    "Travel": [
      [/\b(macy.?s dual-purpose refillable travel bottle|macy.?s.*travel bottle)\b/i,"Travel Accessories > Packing Organizers"],
      [/\b(wall map|mapa scienna|mapa kodowa|postal code map)\b/i,"Maps & Guides > Wall Maps"],
      [/\b(suitcase|carry on|luggage|duffel bag|travel backpack)\b/i,"Luggage"],
      [/\b(passport|packing cube|travel pillow|luggage tag|travel adapter)\b/i,"Travel Accessories"],
      [/\b(camping|hiking|adventure travel)\b/i,"Outdoor & Adventure Travel"]
    ]
  };
  for (const [pattern, name] of maps[category] || []) if (pattern.test(text)) return name;
  return "Other";
}

export function categoryFor(advertiser, product) {
  const title = textOf([product?.title, product?.englishTitle, product?.name].filter(Boolean).join(" "));
  const merchantName = textOf(advertiser?.name || "");

  // Product identity must outrank broad merchant/source labels. These three
  // catalog records were incorrectly selected as Automotive in the 2026-12-02
  // SHOP video: forklift lifting equipment, a 3D-printer filter and bicycle
  // tire levers are not car parts.
  if (/\byitamotor\b/i.test(title) && /\bforklift jib boom crane attachment\b/i.test(title)) return "Industrial & Scientific";
  if (/\bcreality k2\b/i.test(title) && /\bair filter\b/i.test(title) && /\bcreality\b/i.test(merchantName)) return "Industrial & Scientific";
  if (/ropam/i.test(title)) return "Security & Safety";
  // An in-car infant camera is a vehicle safety/electronics accessory, not a computer monitor.
  if (/\b(in[- ]?car baby monitor|car baby monitor|rear seat baby monitor)\b/i.test(title)) return "Automotive";

  // High-confidence product identities recovered from the 29 Nov catalogue audit.
  // Additional high-confidence identities from the latest Allegro Other sample.
  const sampleDescription = textOf(String(product?.description || product?.longDescription || "").slice(0, 2200));
  if (/\b(dzianina dres|dzianina bawelniana|tkanina obiciowa|skaj derma|guma dziana|zestaw do haftu|nici miyuki|koraliki preciosa|koraliki drewniane|promarker|zestaw akwareli cotman|pedzle malarskie|vallejo model color)\b/i.test(title + " " + sampleDescription)) return "Arts, Crafts & Sewing";
  if (/\b(miuosh|eld[oó]|wsrh|onar cbbs|w[e.]n[a.]|peja|slums attack|mielzky|pi[eę]c dwa|warszafski deszcz|[sś]liwa pe[lł]en etat|blacha fama|pih kino nocne|szad cz[lł]owiek duch|pokahontaz|rest dixon37|reto kruk|borixon|jongmen|kaczor most na rzece|dj soina|hypsteria|disco polo jesien zima)\b/i.test(title) || /\b(various artists|oryginalna plyta kompaktowa|plyta cd)\b/i.test(title + " " + sampleDescription)) return "Books & Media";
  if (/\b(desk[aę] barlinecka|pod[lł]oga drewniana|zestaw prysznicowy|bateria wannowa|zestaw wannowo prysznicowy|fotel ergonomiczny biurowy|uchwyt na rower do domu)\b/i.test(title)) return "Home & Living";
  if (/\b(bojler|ogrzewacz wody|podgrzewacz wody)\b/i.test(title)) return "Appliances";
  if (/\b(orteza stawu kolanowego|stabilizator.*kolan|pulsoksymetr|oxymetr)\b/i.test(title + " " + sampleDescription)) return "Health & Wellness";
  if (/\b(szachy.*turniejowe|szachownica|model chevrolet impala|auto world.*1:64|skylanders spyro)\b/i.test(title)) return "Toys & Games";
  if (/\b(uchwyt.*rowerowy|rog[iy] kierownicy|mostek.*rower|wspornik.*roweru|z[eę]batka.*sunrace|lampki.*led.*rower|lampki one vision|zestaw szczotek.*roweru|narz[eę]dzia rowerowe|lyzki do (?:zdejmowania )?opon)\b/i.test(title)) return "Sports";
  const productDescriptionEvidence = textOf(String(product?.description || product?.longDescription || "").slice(0, 3000));
  const hasBookIdentity = /\b(author|authors|author:|autor|autorzy|wydawca|wydawnictwo|isbn)\b/i.test(productDescriptionEvidence);
  const hasBookFormat = /\b(oprawa|rok wydania|strony|liczba stron|pages|ean)\b/i.test(productDescriptionEvidence);
  if (hasBookIdentity && hasBookFormat) return "Books & Media";
  if (/\btensor\s*flow\b/i.test(title) || /\b(american beauty dvd|recepta na sukces w biznesie beauty)\b/i.test(title)) return "Books & Media";
  if (/\brohto mentholatum.*eye drops\b/i.test(title)) return "Health & Wellness";
  if (/\b(issa(?:\s*tm)? 4 plus|issa(?:\s*tm)? 4 fuchsia|issa(?:\s*tm)? 4 smile|issa(?:\s*tm)? 4 bundle|issa(?:\s*tm)? hybrid replacement brush head)\b/i.test(title)) return "Health & Wellness";
  if (/\bbeauty formulas pasta\b/i.test(title)) return "Health & Wellness";
  if (/\bissa(?:\s*tm)? (?:hybrid|mini|4|tongue cleaner)\b/i.test(title)) return "Health & Wellness";
  if (/\bpeach(?:\s*tm)? 2\b/i.test(title)) return "Health & Wellness";
  if (/\bbeauty formulas\b/i.test(title) && /\b(oral care|dental floss|interdental|toothbrush|toothpaste|niciowy|szczoteczki)\b/i.test(title + " " + productDescriptionEvidence)) return "Health & Wellness";
  if (/\b(tv series tarot|tarot deck)\b/i.test(title)) return "Toys & Games";
  if (/\b(nakamichi velcro tie|velcro tie for organizing.*cables)\b/i.test(title)) return "Office & Technology";
  if (/\b(tweezers.*electronics esd|pęseta electronics esd)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(luna(?:\s*tm)? 4 body|igoggles protective glasses|bear(?:\s*tm)? fuchsia|bear(?:\s*tm)? 2|faq(?:\s*tm)? ritual jar|faq(?:\s*tm)? 102 topaz|ufo(?:\s*tm)? 3 mini|ufo(?:\s*tm)? fuchsia|iris(?:\s*tm)? 2 fuchsia|manuka honey|unice plus vip|cnp laboratory|espada bha pha|skin1004.*pdrn|abib.*pdrn)\b/i.test(title)) return "Beauty";
  // Focused root-category corrections for the Electronics and Beauty backlog.
  if (/\b(abelssoft file organizer|organize your computer)\b/i.test(title)) return "Office & Technology";
  if (/\b(tensor\s*flow 13 practical projects|high performance python effective programming|czarnohora)\b/i.test(title)) return "Books & Media";
  if (/\b(rexing 4 port tesla docking station|tesla docking station)\b/i.test(title)) return "Automotive";
  if (/\b(portable tv for the kitchen|14 usb hdmi antenna)\b/i.test(title)) return "TVs & Home Cinema";
  if (/\b(ks 3000 3000 w petrol generator|ks 10000e|hybrid generator set|konner sohnen.*generator)\b/i.test(title)) return "Energy, Solar & Electric Mobility";
  if (/\b(electronic kitchen scale|glass glasscale precise touch)\b/i.test(title)) return "Appliances";
  if (/\b(eufy fami\s?lock|fami\s?lock s3 max|satel alarm wireless system|perfecta 16 lte|alarm set.*bosch|bosch sms sensors siren)\b/i.test(title)) return "Security & Safety";
  if (/\b(eufy permanent outdoor lights|permanent outdoor lights e22)\b/i.test(title)) return "Home & Living";
  if (/\b(lampa camping ledlenser ml6|ledlenser ml6 connect|powerful led flashlight xhp160)\b/i.test(title)) return "Sports";
  if (/\b(hp 653 black ink|3ym75ae)\b/i.test(title)) return "Office & Technology";
  if (/\b(pioneer mvh s120ub|radio samochodowe mp3 flac)\b/i.test(title)) return "Automotive";
  if (/\b(anker soundcore work.*typeless|ai note taker.*voice dictation)\b/i.test(title)) return "Office & Technology";
  if (/\b(nutrafol.*(defense|longevity)|dht support nutraceutical)\b/i.test(title)) return "Health & Wellness";
  if (/\b(issa(?:\s*tm)? hybrid replacement brush head|issa(?:\s*tm)? mini hybrid|issa(?:\s*tm)? 4 plus|issa(?:\s*tm)? tongue cleaner|tongue cleaner cool black)\b/i.test(title)) return "Health & Wellness";
  if (/\b(peach(?:\s*tm)? 2 peach|peach(?:\s*tm)? 2.*hair removal)\b/i.test(title)) return "Health & Wellness";
  if (/\b(braided bobbin cord|bobbin cord 3mm)\b/i.test(title)) return "Arts, Crafts & Sewing";
  // Fifth high-confidence pass from the remaining Allegro queue.
  if (/\b(wielka kolekcja komiksow marvela|marvel.*thor|opowiesc o poczatku wielka historia wszystkiego|zeamsone hundred bands|zeamsone 777|w e n a montana max|young multi nowa fala|young multi trapstar|zyt toster 6 miejsc po przecinku|cerkoderm 5|smurfs.*dzungla klopotow|kolorowe perypetie smerfow|lek ks arkadiusz pasnik)\b/i.test(title)) return /\b(cerkoderm 5)\b/i.test(title) ? "Beauty" : "Books & Media";
  if (/\b(olejek zapachowy zapach swiat|olejek zapachowy.*boze narodzenie)\b/i.test(title)) return "Home & Living";
  if (/\b(naszywka termo haftowana|naszywka.*100x35mm)\b/i.test(title)) return "Fashion";
  if (/\b(naklejki piankowe|naklejki z filcu|dziurkacz ozdobny|wykrojnik dies|oczka metalowe z podkladka|eyelets with washer)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(d addario ej43|d addario exp115|olympia hqe 1052|olympia hqe 1046|struny elektryczne 10 52|struny elektryczne 11 49|krazek podstawka na nozke wiolonczelowa)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(szczoteczka soniczna dla dzieci smilesonic kids|szczoteczka soniczna smilesonic up|szczoteczka wybielajaca ze srebrem white\s?wash|medyczny pulsoksymetr|pulsometr oximeter|sanitas poduszka elektryczna)\b/i.test(title)) return "Health & Wellness";
  if (/\b(srut jsb exact|srut jsb jumbo|srut.*wiatrowek)\b/i.test(title)) return "Sports";
  if (/\b(spro power spod kolowrotek|kolowrotek spro)\b/i.test(title)) return "Sports";
  if (/\b(buty do tanca taneczne|buty taneczne latino|buty do tanca.*cyrkoniami)\b/i.test(title)) return "Fashion";
  if (/\b(szczotka do czyszczenia super b.*lancucha|super b.*freewheel|chain cleaning brush)\b/i.test(title)) return "Sports";
  if (/\b(m tac naszywka taktyczna|naszywka taktyczna rzep pvc|valknut laser cut)\b/i.test(title)) return "Sports";
  if (/\b(hugo duze scinki|tkanina obiciowa hugo|sciinki skrawki koncowki)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(sciagacz prazkowany|sciagacz gladki|panel bawelna|panel dres|legendy lasu zima rys|wilk boho|mis cool na pasach)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(ak interactive 024 dark streaking grime|ak interactive 10019 chipping|ak interactive 10028 earth brown|ak interactive 10036 bronze|ak interactive 10020 red primer|weathering kredka)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(kurtka na klatke piersiowa oraz rece|kurtka uciskowa 16 komorowa|pressmatic pm 24000d)\b/i.test(title + " " + productDescriptionEvidence)) return "Health & Wellness";
  if (/\b(8 gwiazdek naszywka termo|naszywka termiczna)\b/i.test(title)) return "Fashion";
  // Fourth high-confidence pass from the live Other-product report.
  if (/\b(split shungite|shungite silicon quartz|rose quartz.*shungite|shungite.*water filter)\b/i.test(title + " " + productDescriptionEvidence)) return "Home & Living";
  if (/\b(mom maria natalia tymanska|warzywniak forgotten flavors|opracowanie streszczenie zeszyt 4 iliada|fabryka jutra szymon holownia|wersal prawo krwi elizabeth massie|dar ks arkadiusz pasnik|milosc ks arkadiusz pasnik)\b/i.test(title)) return "Books & Media";
  if (/\b(reebok reversible cross\s?fit top bra|duze nozyczki krawieckie|sznurek makrama bobbiny|sznurek.*makramy|igly do grubego haftu|john james.*haftu|wykrojnik dies saksofon)\b/i.test(title + " " + productDescriptionEvidence)) return /\b(reebok reversible cross\s?fit top bra)\b/i.test(title) ? "Fashion" : "Arts, Crafts & Sewing";
  if (/\b(klamerki drewniane|wooden clothespins)\b/i.test(title)) return "Home & Living";
  if (/\b(sanitas poduszka elektryczna|electric heating pad|poduszka elektryczna 100 w|spray do czyszczenia.*aparatu|hearing aid cleaning spray)\b/i.test(title + " " + productDescriptionEvidence)) return "Health & Wellness";
  if (/\b(tr[óo]jnik rozgalezienie do systemow|trojnik rozgalezienie|siłownik amb162|silownik amb162|danfoss.*actuator)\b/i.test(title + " " + productDescriptionEvidence)) return "Tools & DIY";
  if (/\b(a9402 model samochodu do sklejania|citroen 2 cv model kit|model car kit)\b/i.test(title)) return "Toys & Games";
  if (/\b(pikmin 3 deluxe switch|pikmin 3 deluxe)\b/i.test(title)) return "Gaming";
  if (/\b(srut jsb exact jumbo|pellets.*air gun|srut.*wiatrowek|airgun pellets)\b/i.test(title)) return "Sports";
  if (/\b(karpiowe tri pod|anaconda x covery pod|stanowisko tri pod|carp rod pod)\b/i.test(title)) return "Sports";
  if (/\b(przypinka albania flaga|przypinka algieria|pins flaga|flag lapel pin)\b/i.test(title)) return "Fashion";
  if (/\b(peja slums attack remisja|peja remisja|peja.*25 godzin|eldo 27 reedycja|donguralesko latajace ryby)\b/i.test(title)) return "Books & Media";
  if (/\b(akumulator bateria li\s?po|li\s?po 7 4v 2600mah|airsoft.*lipo battery|battery.*airsoft)\b/i.test(title + " " + productDescriptionEvidence)) return "Sports";
  if (/\b(evans e14er15 e ring|e ring.*drum|drum dampener ring)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(laser krzyzowy 3x360 leica|leica lino l6rs|cross line laser level)\b/i.test(title)) return "Tools & DIY";
  if (/\b(vandoren sr204|stroik do sax|sax sopran reed|d addario exp115|struny elektryczne 11 49)\b/i.test(title)) return "Musical Instruments & Studio";
  // Third high-confidence pass: resolve the remaining clear product identities.
  if (/\b(felt wipers|przecieraki filcowe|air gun barrel)\b/i.test(title + " " + productDescriptionEvidence)) return "Sports";
  if (/\b(elastic rope expander|rubber for tarpaulins|rope for tarpaulin)\b/i.test(title + " " + productDescriptionEvidence)) return "Tools & DIY";
  if (/\b(i m on fire for you|seduce me abbie glines|sandy part 2 aleksander janowski|esy floresy zezi|and stop smoke|what about poland tomasz lis|shades of nature chrostina rose|perfect manners malgorzata|europe for holidays 10 most beautiful islands|idea croatia|villa under a crazy star|the happiness trigger|nutrition modern nutrition knowledge|culinary album a question for breakfast|codzienna medytacja|manewry mixtape|wiersze wasci|miodzio hodowac pszczoly|my little primer shapes)\b/i.test(title)) return "Books & Media";
  if (/\bsticky notes bookmarks star wars\b/i.test(title + " " + productDescriptionEvidence)) return "Office & Technology";
  if (/\b(bo 09 open ear hooks|open ear hooks with a ball|silver pr 925|zlot[e]? obraczki|wedding rings 8k|comfort fit model op 2)\b/i.test(title)) return "Fashion";
  if (/\b(disposable non woven caps|disposable nonwoven caps|czepki z wlokniny|cap disposable non woven)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(central unit 230v pcb radio|centrala sterujaca do bramy|proteco q60s|gate control unit)\b/i.test(title + " " + productDescriptionEvidence)) return "Security & Safety";
  if (/\b(tactical led flashlight|powerful rechargeable usb zoom|latarka taktyczna led|latarka taktyczna)\b/i.test(title + " " + productDescriptionEvidence)) return "Sports";
  if (/\b(assassin s creed valhalla|assassin creed.*dlc|droga berserka dlc)\b/i.test(title)) return "Gaming";
  if (/\b(horse warming ointment|horse cooling ointment|konska masc|końska maść)\b/i.test(title + " " + productDescriptionEvidence)) return "Pets";
  if (/\b(sewing set needles threads case|zestaw do szycia|zestaw krawiecki)\b/i.test(title + " " + productDescriptionEvidence)) return "Arts, Crafts & Sewing";
  if (/\b(erko pr 33 z5|set of universal hand press|hand press set of dies|wycinak erko)\b/i.test(title + " " + productDescriptionEvidence)) return "Industrial & Scientific";
  if (/\b(rico plasticover clarinet reed|clarinet reed|stroik do klarnetu)\b/i.test(title + " " + productDescriptionEvidence)) return "Musical Instruments & Studio";
  if (/\b(obturator.*glasses|pink cover placed on glasses|zaslepka do okularow)\b/i.test(title + " " + productDescriptionEvidence)) return "Health & Wellness";
  if (/\b(donguralesko latajace ryby|wedding disco polo 2cd|2cd mig masters|latajace ryby.*cd)\b/i.test(title)) return "Books & Media";
  if (/\b(bl[łl]yszczaca delikatna dzianina|dzianina kolor rozowy|knitted fabric)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(olejek zapachowy 12ml|naturalne aromaty|aromatyczny olejek|fragrance oil 12ml)\b/i.test(title)) return "Home & Living";
  if (/\b(adler ad 7427 termofor elektryczny|electric hot water bottle|termofor elektryczny)\b/i.test(title)) return "Health & Wellness";
  if (/\b(plozy hokejowe|hockey skates|croxer optima exima)\b/i.test(title)) return "Sports";
  if (/\b(undercarp stopery plywajaca kukurydza|stopery do kulek|fishing corn stopper)\b/i.test(title)) return "Sports";
  if (/\b(rozdzielacz capricorn do podlogowki|manifold heating|rozdzielacz do ogrzewania podlogowego)\b/i.test(title)) return "Tools & DIY";
  if (/\b(zasilacz do cisnieniomierzy omron|omron m2 m3 m4 m6 m7 power adapter)\b/i.test(title)) return "Health & Wellness";
  if (/\b(rakieta tenisowa dla dzieci babolat|babolat pure drive 25 junior)\b/i.test(title)) return "Sports";
  if (/\b(set of 9 christmas wafer|oplatki wigilijne|christmas wafer prayer)\b/i.test(title)) return "Food & Grocery";
  if (/\b(blok akwarelowy canson|canson xl watercolor|watercolor block)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(bbb bbo 85 suport|bottomfit 24mm|mtb bottom bracket)\b/i.test(title)) return "Sports";
  if (/\b(olejek zapachowy|fragrance oil|aroma oil)\b/i.test(title) && /\b(12ml|tiramisu|sloneczny poranek|wanilia|yerba mate|wino rozane|tulipan)\b/i.test(title)) return "Home & Living";
  // High-confidence identities recovered from the post-reclassification Other queue.
  if (/\b(modnie i trampki weszly na salony|klimat to o czym dorosli ci nie mowia|36 questions that changed everything|cutting edge 3ed|really as many as 130 columns|the nemesis s j kincaid|attention anger natuli|in the chains of the big three|fortifications of the duchy of warsaw|no game no life|clinical diagnostics of animals|where you no longer feel fear|zygmunt bauman liquid life|seraph of the end|my hero academia|vigilante my hero academia|cormoran strike|what will happen to america|idea croatia|samaradiso|sum of small joys|odrodzone krolestwo|nutrition modern nutrition knowledge|pan tadeusz|365 facts about bees|financial crime volume|the mark of the priest|elzbieta cherezinska the reborn kingdom)\b/i.test(title)) return "Books & Media";
  if (/\b(steppenwolf live 1970|na czasie jesien 2014|hity na czasie jesien|abba.*visitors)\b/i.test(title) || /\b(format vinyl|wykonawca|lista utworow)\b/i.test(productDescriptionEvidence) && /\b(lp|cd|album|plyta)\b/i.test(productDescriptionEvidence)) return "Books & Media";
  if (/\b(koszyk druciany|koszyczek druciany|koszyk zanetow|koszyczek zanetow|sp[łl]awik|live bait float|swinger bite indicator|pudelko na akcesoria wedkarskie|baza do parasola wedkarskiego|okuma rtx|gst net holder|dumbells mckarp|mckarp.*bait|jaxon.*bait)\b/i.test(title + " " + productDescriptionEvidence)) return "Sports";
  if (/\b(welna czesankowa|czesanka filc|solabela artist brushes|stemple silikonowe|hot glue stick|nozyczki do papieru biurowe|fiskars office paper scissors|glitter self adhesive tape|glitter tape|zatrzask klasyczny|snap closure|linden wood.*blocks|drewno lipowe do rzezbienia|fusima pink quartz|kwarc rozowy.*kulka)\b/i.test(title + " " + productDescriptionEvidence)) return "Arts, Crafts & Sewing";
  if (/\b(koszula meska defender|defender mk2 tropical|rashguard longsleeve|pit bull rashguard)\b/i.test(title)) return "Fashion";
  if (/\b(kabina prysznicowa skladana|shower cabin|shower enclosure|gel agent preparation poison for silverfish|trutka na rybiki|silverfish)\b/i.test(title + " " + productDescriptionEvidence)) return "Home & Living";
  if (/\b(piramida wieza edukacyjna|uno flip|saboteur duel|kangaroo charades|gra sylaby nauka czytania|position game erotic|mtg 5x saproling token|crobat 33 119 cosmos holo|grylls bear shark attack)\b/i.test(title)) return "Toys & Games";
  if (/\b(spawarka migomat|spawarka inwertorowa|weldman power arc|mig 330w|technical hose|waz techniczny pvc|afriso 4 way mixing valve|zawor mieszajacy arv 486|white nut with ring fi18|pp nut with warranty ring|disposable protective gloves hdpe|rekawice ochronne|central unit 230v pcb radio|centrala sterujaca do bramy)\b/i.test(title + " " + productDescriptionEvidence)) return "Industrial & Scientific";
  if (/\b(karcher hds 8 18|hot water steam washer|pressure washer|myjka karcher)\b/i.test(title + " " + productDescriptionEvidence)) return "Tools & DIY";
  if (/\b(astron evening primrose|wiesiolek dwuletni nasiona|nasiona ratunek dla watroby|nasiona.*astron)\b/i.test(title + " " + productDescriptionEvidence)) return "Garden";
  if (/\b(astron pau darco|pau darco|astron milk thistle|ostropest plamisty|astron root teasel|korzen szczeć|astron gojnik|gojnik.*herbatka|elecampane root|oman korzen ciety)\b/i.test(title + " " + productDescriptionEvidence)) return "Health & Wellness";
  if (/\b(vitacolloids|srebro koloidalne|nano srebro)\b/i.test(title + " " + productDescriptionEvidence)) return "Health & Wellness";
  if (/\b(jordan expand fresh dental floss|nic dentystyczna|dental floss)\b/i.test(title)) return "Health & Wellness";
  if (/\b(chinese acupuncture rubber cupping|banki akupunkturowe|acupuncture cups)\b/i.test(title + " " + productDescriptionEvidence)) return "Health & Wellness";
  if (/\b(ep double wooden agogo|agogo guiro|wooden janissary jingle stick|jingle stick|castanet sea animals|drewniane kastaniety)\b/i.test(title + " " + productDescriptionEvidence)) return "Musical Instruments & Studio";
  if (/\b(yamaha pa 130|yamaha pa130a|yamaha pa 130b)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(astron gojnik|gojnik.*tea|lebanese sage tea|oplatki wigilijne)\b/i.test(title + " " + productDescriptionEvidence)) return "Food & Grocery";
  if (/\b(audi ori led reading lamp|audi.*cigarette lighter|vw volkswagen bulik gas lighter)\b/i.test(title)) return "Automotive";
  if (/\b(kellys pacific.*water bottle basket|koszyk na bidon.*kellys|rear hub.*dartmoor|dartmoor reel v 2|rowerowa piasta)\b/i.test(title + " " + productDescriptionEvidence)) return "Sports";
  if (/\b(glasses cleaner key ring|czyścik do okularow|czyscik do okularow)\b/i.test(title + " " + productDescriptionEvidence)) return "Fashion";
  if (/\b(car engraving pendant heart|zawieszka grawerowana|glass figurine|figurka szklana|szklana figurka)\b/i.test(title + " " + productDescriptionEvidence)) return "Home & Living";
  if (/\b(carabiner.*survival|karabinczyk.*survival|kapaan multifunctional bag|torba wielofunkcyjna kapaan)\b/i.test(title + " " + productDescriptionEvidence)) return "Sports";
  if (/\b(presto cover.*classic|pokrowiec na gitare klasyczna)\b/i.test(title + " " + productDescriptionEvidence)) return "Musical Instruments & Studio";
  if (/\b(rebok reversible crossfit top|reebok.*crossfit top|manto tape wraps|bandaże bokserskie|bandaze bokserskie)\b/i.test(title + " " + productDescriptionEvidence)) return "Sports";
  if (/\b(snap closure classic|zatrzask klasyczny)\b/i.test(title + " " + productDescriptionEvidence)) return "Arts, Crafts & Sewing";
  if (/\b(technical hose 25x4|cellfast 20 209|waz techniczny 25x4)\b/i.test(title)) return "Tools & DIY";
  if (/\b(koszyk zanetow(?:y|a|e)|koszyczek zanetow(?:y|a|e)|koszyk do zanety|koszyczek do zanety)\b/i.test(title)) return "Sports";
  if (/\b(igly polplaskie|igly do maszyny szycia|igly do szycia|schmetz 130\/705h|organ combi|akcesoriow krawieckich|zestaw akcesoriow krawieckich)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(skaj derma|eko[- ]?skora|ekoskora|material obiciowy)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(koszulka do biegania|koszulka termoaktywna|spokey.*becool)\b/i.test(title)) return "Sports";
  if (/\b(spodenki|spodnie|bojowki|bluzy|bluza|koszulka meska|koszulka damska)\b/i.test(title)) return "Fashion";
  if (/\b(promethea|warren xiii|komiks|komiksy|zakladka do ksiazki|abba:.*\bcd\b|steppenwolf.*\blp\b)\b/i.test(title) || /\b(cd|lp|vinyl record)\b/i.test(title)) return "Books & Media";
  if (/\b(czepek medyczny|czepki medyczne|maseczka jednorazowa ochronna|maseczki ochronne)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(piramida edukacyjna|rebel gra na skrzydlach|gra edukacyjna.*brain\s?box|brain\s?box|pluszowa pszczola)\b/i.test(title)) return "Toys & Games";
  if (/\b(zoom a1x four|multiefekt instrumentalny)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(primera mild and perfect pore peeling pads|innisfree collagen green tea ceramide bounce cream|b ready cicaffeine trouble reset cream)\b/i.test(title)) return "Beauty";
  if (/\b(liberon lakier pozlacajacy|lakier pozlacajacy stare zloto)\b/i.test(title)) return "Tools & DIY";
  if (/\b(ropam neo?\s?gsm|zestaw alarmowy neo?\s?gsm|alarm neo?\s?gsm ip 64)\b/i.test(title)) return "Security & Safety";
  if (/\b(studzienka wodomierzowa|studzienka wodomierzowa st1)\b/i.test(title)) return "Tools & DIY";
  if (/\b(kola rusztowania|kola do rusztowan|kola.*rusztowan|rusztowania.*kola)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(mieszanka z macierzanka|mieszanka z koprem wloskim|mieszanka bertram|przyprawy i ziola)\b/i.test(title)) return "Food & Grocery";
  if (/\b(fusima (?:karneol|agat)|agat (?:zielony|niebieski|mszysty)|karneol kula)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(krzyzyk metalowy wiszacy|otwieracz stalowy do butelek)\b/i.test(title)) return "Home & Living";
  if (/\b(galmet bojler|bojler tower|wymiennik tower)\b/i.test(title)) return "Appliances";
  if (/\b(suwmiarka trojpunktowa|micrometer|mikrometr)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(aculief|akupresura lagodzi napiecie)\b/i.test(title)) return "Health & Wellness";


  // Third high-confidence pass: resolve obvious identities in Allegro's Other feed.
  if (/\b(kordonek ariadna aria|single jersey|oczka metalowe kaletnicze|juta folk etno|sznurek.*makram|papier do scrapbookingu|ak interactive.*(pigment|farba|rust)|tamiya enamel|gunze.*flat|vallejo farba model color)\b/i.test(title + " " + productDescriptionEvidence)) return "Arts, Crafts & Sewing";
  if (/\b(haczyki jigowe mustad|haczyki jig mustad|wobler rapala|rapala flat rap|mustad 3277|mustad 3275|knog lampka przod|knog lampka przód|linka do roweru gerda flex|gerda kombo flex|adidas biustonosz sportowy)\b/i.test(title)) return "Sports";
  if (/\b(vandoren.*stroik|rico la voz.*stroik|rockboard flat.*kabel|ebs pcf.*kabel|jaj[oó] marakas|jajo marakas)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(gry na pc.*edu kids|gry na pc robaki 3d|flat out 2 pc klucz steam)\b/i.test(title)) return "Gaming";
  if (/\b(a9399 model samochodu do sklejania|a9385 model samolotu do sklejania|gwh l4818 mig|rwd 8 pws zestaw podarunkowy|saneczki drewniane sklejka ozdoba)\b/i.test(title)) return /\b(saneczki drewniane)\b/i.test(title) ? "Home & Living" : "Toys & Games";
  if (/\b(100x bateria.*vinnic|vinnic l1154|lr44 ag13|wyswietlacz lcd 4x20|wyświetlacz lcd 4x20|hd44780)\b/i.test(title)) return "Electronics";
  if (/\b(worki syntetyczne do karcher|worki.*karcher.*wd2|makita odkurzacz vc4210m)\b/i.test(title)) return /\b(makita odkurzacz vc4210m)\b/i.test(title) ? "Tools & DIY" : "Home & Living";
  if (/\b(candica swiece do swie(c|ć)owania uszu|candica.*konchy|candica.*hopi|orgasm control zel|masc mumijo|maść mumijo)\b/i.test(title)) return "Health & Wellness";
  if (/\b(malina lisc maliny rozdrobniony|malina liść maliny rozdrobniony)\b/i.test(title)) return "Food & Grocery";
  if (/\b(notes format a5 okładka|notes format a5 okladka)\b/i.test(title)) return "Office & Technology";
  if (/\b(karykatury chrzescijanstwa|karykatury chrześcijaństwa)\b/i.test(title)) return "Books & Media";
  // Fourth high-confidence pass: product identities remaining in Allegro's Other feed.
  if (/\b(oczy 3d orange|oczy 3d.*woblery|haczyki.*mustad|ciezarek.*flat pear|ciężarek.*flat pear|fox.*flat pear|wobler rapala)\b/i.test(title)) return "Sports";
  if (/\b(rico la voz.*stroik|vandoren.*stroik|jajo jajko marakas|marakas czerwone|marakas zielone)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(gra karciana uno|uno rodzinna mattel|mtg together forever|skoczki paw psi patrol|50649 mowiace pioro|mówiące pióro.*clementoni)\b/i.test(title)) return "Toys & Games";
  if (/\b(flat out 2 pc klucz steam)\b/i.test(title)) return "Gaming";
  if (/\b(meska czapka zimowa under armour|męska czapka zimowa under armour)\b/i.test(title)) return "Fashion";
  if (/\b(pilarka lancuchowa aku mak ita|pilarka lancuchowa akumulator makita|makita duc353)\b/i.test(title)) return "Tools & DIY";
  if (/\b(de\s*walt.*(dcd778|dcf787)|wiertarka wkretarka de\s*walt dcd778)\b/i.test(title)) return "Tools & DIY";
  if (/\b(sznurek bawelniany makrama|sznurek bawełniany makrama|druty prym knitpro|miyuki.*nici nylonowe|miyuki bugle|farba emaliowa xf16|tamiya enamel|gwh l4818 mig)\b/i.test(title)) return /\b(gwh l4818 mig)\b/i.test(title) ? "Toys & Games" : "Arts, Crafts & Sewing";
  if (/\b(wieszak uchwyt rowerowy scienny|wieszak uchwyt rowerowy ścienny|ochraniacze na kolana i lokcie.*kubus puchatek|ochraniacze na kolana i łokcie)\b/i.test(title)) return "Sports";
  if (/\b(materac 180x200)\b/i.test(title)) return "Home & Living";
  if (/\b(gry na pc.*flat out 2|flat out 2 pc)\b/i.test(title)) return "Gaming";
  if (/\b(glowki do szczoteczek teesa|główki do szczoteczek teesa|blaupunkt dts801 szczoteczka soniczna)\b/i.test(title)) return "Health & Wellness";
  if (/\b(acetuvue revitalens|acuvue revitalens|plyn do soczewek acuvue|płyn do soczewek acuvue)\b/i.test(title)) return "Health & Wellness";
  if (/\b(gaudi encyklopedia sztuki|gaudi encykloedia sztuki|wujek sknerus donald ostatni z klanu)\b/i.test(title)) return "Books & Media";
  if (/\b(polskie monety obiegowe.*album)\b/i.test(title)) return "Books & Media";
  // High-confidence Polish Allegro backlog identities from the latest Other audit.
  if (/\b(uwaga koncentruje sie|egzamin osmoklasisty|korpus gwardii w bitwie|rok w lesie|zakochani do szalenstwa|syberia i rosyjska|eduwidma rzeczy|przed moim domem|karol i habsburg|wieden i dolina dunaju|gramatyka angielska|pancerne serce|wilczerka|rejwach|czytanie ze zrozumieniem|eliza nie zgadza sie|reprezentacje mistrzostw swiata|1000 pytan ekonomia|basniobor|przyjaciel sigrid nunez|suszonki zachowaj smak|sienkiewicz krzyzacy|chce czytac i pisac|dlaczego przestalem byc lewakiem|to nie deszcz to ludzie|otworz okienko wasy i ogony|plec poczytajmy razem)\b/i.test(title)) return "Books & Media";
  if (/\b(cd nowy horyzont|no sky is the limit|savage jon historia punk rocka|teatr ciszy i inne wloskie)\b/i.test(title)) return "Books & Media";
  if (/\b(yamaha msp3|aktywne monitory studyjne|studio monitor speakers?)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(zestaw do czyszczenia konserwowania broni|mil[- ]?tec.*czyszczenia broni)\b/i.test(title)) return "Sports";
  if (/\b(sworzen nachylenia kolumny yamaha|sruba m6 mocowania linki hamulca|buzzer z generatorem.*cofania)\b/i.test(title)) return "Automotive";
  if (/\b(szkicownik do akwareli|smlt watercolor|smlt universal pad|smlt calligraphy|farby akwarelowa|gansai tambi|toho round|haikucards|sznurek bawelniany bawelenka)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(renifer z gwiazdka ozdoba|renifer ozdoba na choinke)\b/i.test(title)) return "Home & Living";
  if (/\b(rura drenarska|latarka warsztatowa|pierścień zabezpieczający zębatki|pierscien zabezpieczajacy zebatki)\b/i.test(title)) return "Tools & DIY";
  if (/\b(chusteczki higieniczne bezzapachowe|velvet nature)\b/i.test(title)) return "Health & Wellness";
  if (/\b(zacisk sznurka regulator stoper odziezowy)\b/i.test(title)) return "Fashion";
  if (/\b(baw sie z nami figurami|tmnt wojownicze zolwie ninja donatello poczatki)\b/i.test(title)) return "Toys & Games";

  // Second evidence-based Polish Allegro backlog pass.
  if (/\b(michalunio portugalski rozmowki|gran canaria pascal lajt|tallin i estonia|ryszard czajkowski podroznik|nieswoiste choroby zapalne jelit|friedrich von hayek pieniadz|pierscien rybaka|do metodologii nauki o cywilizacji|splatane umysly|bozy bojownicy trylogia|rachunek sumienia kosciola|grun osb eucharystia|tajemnica biblioteki|tajemnica kawiarni|tajemnica diamentow|tajemnica gazety|tajemnica urodzin|slownik polskie czasowniki|ulica szalonej rzeki|petla sokolnika|smierc achillesa|zawrot glowy peter abrahams|szczypta smierci|tam gdzie ostatnia swieci|aplikacja radcowska|niewczesne rozwazania|pascal lajt)\b/i.test(title)) return "Books & Media";
  if (/\b(ac[ /-]?dc.*ballbreaker|ballbreaker.*cd|ariana grande thank u next cd|death before disco party bullet cd|80s symphonic bowie|2x winyl)\b/i.test(title)) return "Books & Media";
  if (/\b(1szt silikonowy gryzak|klips do smoczka silikonowy)\b/i.test(title)) return "Babies";
  if (/\b(brubeck kominiarka termoaktywna)\b/i.test(title)) return "Fashion";
  if (/\b(exit kickback multi[- ]?station rebounder|pilka rusalka do zonglowania|mgp madd gear carve elite stunt hulaj\w*|pop up kulki plywajace|stopery do kulek proteinowych|guma ripper 4d herring|savage gear 4d herring|przypony cormoran profiline|keitech swing impact|mikado komin chimney neck warmer)\b/i.test(title)) return "Sports";
  if (/\b(legends of eisenwald pc klucz steam)\b/i.test(title)) return "Gaming";
  if (/\b(okulary ochronne pomaranczowe|okulary ochronne transparentne|zestaw sklapeli|wybijak do fox f32)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(mgp madd gear carve elite stunt hulaj\w*)\b/i.test(title)) return "Sports";
  if (/\b(vichy homme antyperspirant|okulary.*solarium uva uvb)\b/i.test(title)) return "Beauty";
  if (/\b(krem myjacy tena wash cream|bandaż elastyczny samoprzylepny|bandaz elastyczny samoprzylepny|lignina w arkuszach)\b/i.test(title)) return "Health & Wellness";
  if (/\b(autopot zestaw|autopot set|autopot auto[- ]?nawadniania)\b/i.test(title)) return "Garden";
  if (/\b(spawarka welder fantasy tig|studnia wodomierzowa|kola rusztowanie|latarka led cob mini brelok|noz ratowniczy bezpieczenstwa)\b/i.test(title)) return "Tools & DIY";
  if (/\b(oslona lancucha woerd slicer)\b/i.test(title)) return "Sports";
  if (/\b(mini djembe.*meinl)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(blanco evol[- ]?s volume)\b/i.test(title)) return "Home & Living";
  if (/\b(gra klebuszki)\b/i.test(title)) return "Toys & Games";
  if (/\b(fusima bicone|fusima jaspis|fusima noc kairu|fusima czerwony jaspis|mulina ariadna|szkicownik na spirali)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(ropam neogsm)\b/i.test(title)) return "Security & Safety";
  if (/\b(figurka szklana.*(kobra|labedz|papuga))\b/i.test(title)) return "Home & Living";
  // Polish Allegro and cross-merchant identity rules from the latest audit.
  // Broader, high-confidence Polish product vocabulary and audit corrections.
  if (/\b(ksiazka|podrecznik|lektura|lektury|powiesc|powiesci|czytanki|czytaj|malowanki|kolorowanka|travelbook|gospodarka pasieczna|wielkie klamstewka|salwa honorowa|sny dzieci|traktat o wladzy|odrodzeni|antygona|europa burzliwy|szkola zycia|dziewczynka z parku|firefly lane|man s search for meaning|repetytorium|chemia lo|milly the monkey|bali i lombok|budapeszt i balaton|mroczniejszy odcien magii|ewangelia wg sw jana|swieta pani objawienia|ksiazka do wyklejania|kiedy sie wypelnily dni|maluszkowe malowanie)\b/i.test(title)) return "Books & Media";
  if (/\b(cd nowa|cd stare|album.*cd|cd album|5cd|12cd|baby s gang.*album|mate o.*pentecoste live|love songs from the 50|stare tasmy|baby s gang challenger|cd twoje imie|plyta cd|piosenki maluszka|dmx.*cd|svensson.*trio|psychocountry|the jesus.*mary chain.*album|monilove.*cd)\b/i.test(title)) return "Books & Media";
  if (/\b(mulan bd|addams family.*(dvd|seasons)|ash burn baby burn.*dvd)\b/i.test(title)) return "Books & Media";
  if (/\b(piko.*(tor|track)|tor lukowy|modelowy tor|bankrut.*gra|scrabble|playmata|mata do gry|karty do gry|nicol bolas scheme|kapitan nauka.*gra|loteryjka|harmonijek kontrastowych|cegla.*klocki|klocki.*650 sztuk|toy story.*skaczace widelce|fifa 365.*karty|fifa 365 2020)\b/i.test(title)) return "Toys & Games";
  if (/\b(tkanina|tkaniny|material obiciowy|nici do szycia|wstazka|tasiemka|konfetti|brokat|kredki polycolor|noz krazkowy)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(dywan|dywany|rug|carpet|fotel wiszacy|hustawka|fotel ogrodowy|tetris icon light|vango magma flask|podstawka korkowa|kubeczki jednorazowe|wypelnienie pudelka prezentowego)\b/i.test(title)) return "Home & Living";
  if (/\b(brubeck active wool|czapka merino|koszulka meska|koszulka patriotyczna|goomee.*hair loop|hair loop set|hair tie set)\b/i.test(title)) return "Fashion";
  if (/\b(benlee.*(boxing gloves|rekawice bokserskie)|rekawice bokserskie|boxing gloves|stroj bramkarski|goalkeeper kit|abu garcia|ciezarek karpiowy|glowka mikado|jig head|sturmey archer|race face.*crank|saddle cover|victorinox.*(farmer|skipper|scyzoryk)|bagnet m57|zestaw do czyszczenia broni|wycior)\b/i.test(title)) return "Sports";
  if (/\b(black cushion|cushion spf|primera nia cica|soft finish loose powder|innisfree.*(pore mask|retinol|skinbooster|black tea|special care mask)|holitual.*resurfacing peel|laneige.*sleeping mask|pavise uv camera|ayunche.*bonding mask|mamonde.*smoothing cream|iope bio conditioning essence|moschino toy 2 bubble gum gift set|innersense mini travel (hydration|volumizing) trio)\b/i.test(title)) return "Beauty";
  if (/\b(beurer hk|cpap|krzemionka balsam|shilajit|codeage.*capsules|alpha gpc|magtein|taurine|mosquito repellent bracelet|profcare krem rozgrzewajacy|nozyczki medyczne do szwow|beef liver capsules)\b/i.test(title)) return "Health & Wellness";
  if (/\b(ffp2|n95|respirator mask|erko wycinak|wycinak okragly|pedal nozny|foot pedal switch)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(xiaomi mi band.*(strap|pasek)|pasek do xiaomi mi band|dc power extension|przedluzacz zasilania dc)\b/i.test(title)) return "Electronics";
  if (/\b(white pearl.*(teeth whitening|whitening kit|wybielania)|zestaw do wybielania|teeth whitening strips|whitening strips)\b/i.test(title)) return "Beauty";
  if (/\b(savage gear seeker|misiek ciezarek grippa|misiek ciezarek|seeker isp)\b/i.test(title)) return "Sports";
  if (/\b(multibond[- ]?83|silicone grease|smar silikonowy z teflonem)\b/i.test(title)) return "Tools & DIY";
  if (/\b(toy wars|ziemianski toy wars)\b/i.test(title)) return "Books & Media";
  if (/\b(rexing hard travel case|trailer wiring harness|7 way coiled abs cord|trailer.*(harness|cord|cable)|semi truck.*(plug|cord|cable))\b/i.test(title)) return "Automotive";
  if (/\b(ksiazka|podrecznik|lektura|lektury|powiesc|powiesci|czytanki|czytaj|malowanki|kolorowanka|travelbook|gospodarka pasieczna|wielkie klamstewka|salwa honorowa|sny dzieci|traktat o wladzy|odrodzeni|antygona|europa burzliwy|szkola zycia|dziewczynka z parku|firefly lane|man s search for meaning|repetytorium|chemia lo|milly the monkey|bali i lombok|budapeszt i balaton|mroczniejszy odcien magii|ewangelia wg sw jana|swiet a pani objawienia|ksiazka do wyklejania)\b/i.test(title)) return "Books & Media";
  if (/\b(cd nowa|cd stare|album.*cd|cd album|5cd|12cd|baby s gang.*album|mate o.*pentecoste live|love songs from the 50|stare tasmy|baby s gang challenger|cd twoje imie)\b/i.test(title)) return "Books & Media";
  if (/\b(piko.*(tor|track)|tor lukowy|modelowy tor|bankrut.*gra|scrabble|playmata|mata do gry|karty do gry|nicol bolas scheme|kapitan nauka.*gra|loteryjka|harmonijek kontrastowych|cegla.*klocki|klocki.*650 sztuk|toy wars|toy story.*skaczace widelce|fifa 365.*karty|fifa 365 2020)\b/i.test(title)) return "Toys & Games";
  if (/\b(tkanina|tkaniny|material obiciowy|nici do szycia|wstazka|tasiemka|konfetti|brokat|kredki polycolor|noz krazkowy|swiat origami)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(dywan|dywany|rug|carpet|fotel wiszacy|hustawka|fotel ogrodowy|tetris icon light|vango magma flask|podstawka korkowa|kubeczki jednorazowe|wypelnienie pudelka prezentowego)\b/i.test(title)) return "Home & Living";
  if (/\b(brubeck active wool|czapka merino|koszulka meska|koszulka patriotyczna|goomee.*hair loop|hair loop set|hair tie set)\b/i.test(title)) return "Fashion";
  if (/\b(benlee.*(boxing gloves|rekawice bokserskie)|rekawice bokserskie|boxing gloves|stroj bramkarski|goalkeeper kit|abu garcia|ciezarek karpiowy|glowka mikado|jig head|sturmey archer|race face.*crank|saddle cover|victorinox.*(farmer|skipper|scyzoryk)|bagnet m57|zestaw do czyszczenia broni|wycior)\b/i.test(title)) return "Sports";
  if (/\b(black cushion|cushion spf|primera nia cica|soft finish loose powder|innisfree.*(pore mask|retinol|skinbooster|black tea|special care mask)|holitual.*resurfacing peel|laneige.*sleeping mask|pavise uv camera|ayunche.*bonding mask|mamonde.*smoothing cream)\b/i.test(title)) return "Beauty";
  if (/\b(beurer hk|cpap|krzemionka balsam|shilajit|codeage.*capsules|alpha gpc|magtein|taurine|mosquito repellent bracelet|profcare krem rozgrzewajacy)\b/i.test(title)) return "Health & Wellness";
  if (/\b(ffp2|n95|respirator mask|erko wycinak|wycinak okragly|pedal nozny|foot pedal switch)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(xiaomi mi band.*(strap|pasek)|pasek do xiaomi mi band)\b/i.test(title)) return "Electronics";
  if (/\b(frp moto)\b/i.test(merchantName) && /\b(125cc dirt bikes?|dirt bikes?|spring seat|training wheels|wheelie bar|seat upgrade kit)\b/i.test(title)) return "Automotive";

  // Audit-driven merchant and multilingual identity corrections.
  if (/\bsobelia\b/i.test(merchantName)) return "Beauty";
  if (/\bunice\b/i.test(title) && /\b(gift card|gift voucher|coupon|discount code|special offer|membership|vip|surprise box|bundle deal)\b/i.test(title)) return "Beauty";
  if (/\bunice\b/i.test(merchantName) && /\b(gift card|gift voucher|coupon|discount code|special offer|membership|vip|surprise box|bundle deal)\b/i.test(title)) return "Beauty";
  if (/\b(e cosmetics|ecosmetics|the fragrance outlet|fragrance outlet)\b/i.test(merchantName) && /\b(gift card|gift voucher|coupon|discount code)\b/i.test(title)) return "Beauty";
  if (/\brexing installation service\b/i.test(title)) return "Automotive";
  if (/\b(frp moto)\b/i.test(merchantName) && /\b(125cc dirt bikes?|dirt bikes?|spring seat|training wheels|wheelie bar|seat upgrade kit)\b/i.test(title)) return "Automotive";
  if (/\b(sweet tooth cherry baby.*spray|spray para el cuerpo)\b/i.test(title) && /\bsobelia\b/i.test(merchantName)) return "Beauty";
  if (/\b(toy story 4.*dvd|toy story.*\b(dvd|blu[- ]?ray)\b|mulan \(bd\)|korona krolow|korona królow)\b/i.test(title)) return "Books & Media";
  if (/\b(historia powszechna|wampire knight|manga|nadejscie nocy|nadejście nocy|obliczenia kwantowe|zbior zadan|zbiór zadań|wymiary zycia|wymiary życia|9z dziewieciu swiatow|pomysl na rocznice|pomysł na rocznice|twoje imie|twoje imię|plaster miodu|ksiazka|książka|podrecznik|podręcznik)\b/i.test(title)) return "Books & Media";
  if (/\b(wedk[aą]|wędk[aą]|abu garcia|svartzonker|kretlik|krętlik|fishing rod|fishing swivel)\b/i.test(title)) return "Sports";
  if (/\b(makita.*(mlot|młot)|mlot udarowy|młot udarowy|wycinarka hydrauliczna|wycinak reczny|wycinak ręczny|farba wodna w sprayu)\b/i.test(title)) return "Tools & DIY";
  if (/\b(rotary cutter|noz krozkowy|n[oó]ż kr[aą]żkowy)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(soundcore work.*(bracelet|necklace)|power ?conf s3 speakerphone)\b/i.test(title)) return "Electronics";
  if (/\b(sweet tooth cherry baby.*spray|lip scrub|bouncy.*firm sleeping mask|no[- ]?sebum|retinol cica repair ampoule|uv shield sunstick|chestnut shell pads|chestnut shell hydrating mask|airy veil curl|scalp strengthening clinic scaler|cicaffeine trouble reset cleansing foam|salon10 protein treatment)\b/i.test(title)) return "Beauty";
  if (/\b(blissy silk pillowcase)\b/i.test(title)) return "Home & Living";
  if (/\b(koszulka m[eę]ska|t[- ]?shirt|shirt)\b/i.test(title) && /\b(patriotyczna|orzel|orzeł|polski)\b/i.test(title)) return "Fashion";
  if (/\b(pride and prejudice|how to set up an online store|maria konopnicka dzieciom|czuly narrator|pardon madame|kobieta mojego meza|sekret tatiany|have a nice day mankind|amiel irit|jan iii waza|yes yessongs|kolorowanka z naklejkami)\b/i.test(title)) return "Books & Media";

  // Specific catalogue identities outrank misleading source categories and specialist merchants.
  if (/\b(aeriscape|aeroraise|leisure path|guardian orbit)\b/i.test(title) && /\b(baskets?|chaussures|zapatos|shoes?|enfants|children)\b/i.test(title)) return "Fashion";
  if (/\b(tc electronic hall of fame|tc electronic polytune|modal electronics cobalt8m|ibanez dcs50d|pasek do gitary|guitar strap|zaczep do paska gitarowego|sonor hs 2000|drum hardware|prima soloist|latin percussion lp182|jingle kick|hamilton kb130e|athletic kb-6 statyw|pokrowiec mic-cb1)\b/i.test(title)) return "Musical Instruments & Studio";
  if (/\b(funko pop|bburago|burago|kostki do gry k[0-9]|szkielet wyciety laserem)\b/i.test(title)) return "Toys & Games";
  if (/\b(rexing h3|electronic animal caller|trail cam|trail camera|rexing m1s monocular|rexing hiking backpacking compass|peltor sporttac|manns ripper|mann s ripper|ripper 45mm|oakley flak 2 0|oakley flak|wioslarz powietrzny|rowing machine|sport arsenal art 312|brubeck athletic|komin termoaktywny|odlo performance warm|fischer shop kit)\b/i.test(title)) return "Sports";
  if (/\b(bio psyllium|bio chlorella|bio spirulina|omegaregen sport|omegaregen|myova myoplus|muppy|vestibular plate|orthodontic plate|yango berberyna|berberine premium|cliganic mosquito repellent|nozyczki chirurgiczne|nożyczki chirurgiczne|beauty formulas micro heads|colodent|elmex|tasznik pospolity)\b/i.test(title)) return "Health & Wellness";
  if (/\b(b ready true tone lotion|aestura|espoir protailor|illiyoon|innisfree no-sebum|mamonde pore shrinker|wax kolagenowa odzywka|seni care.*krem do stop|pharmaceris n krem|christophe robin shade variation|igk good behavior juicy baby|baby blonde|dermalogica gray travel bag|skinceuticals small travel bag|f3 systems.*magic curling|clio.*conceal palette|sisley paris sisleya|elemis pro-collagen|oribe rough luxury|virtue healing oil|innersense mini travel color trio)\b/i.test(title)) return "Beauty";
  if (/\b(rexing cpw 1|wireless apple car play adapter|rexing obd2 scanner|obd2 scanner|rexing fuse tap|add a circuit adapter|rexing type c charger|motul 8100)\b/i.test(title)) return "Automotive";
  if (/\b(rexing card viewer|kingston canvas|microsdxc|micro sd card|micro sdxc|sd card reader|kabel mini jack.*rca|mini jack.*rca|baseus usb-c cable|baseus usb c cable|hdmi to micro hdmi adapter|video capture card|baby yoda.*(stojak|stand)|stojak.*telefon.*baby yoda|uchwyt na tablet dla dji|dji mini 2.*tablet|soundcore nebula carry case|life q30|soundcore p30i|soundcore v20i|space one pro|bluetooth headphone|over-ear headphone)\b/i.test(title)) return "Electronics";
  if (/\b(hikvision.*(intercom|ip panel)|5tech verus.*intercom|genway.*intercom|video intercom|eufy fami\s?lock|smart lock)\b/i.test(title)) return "Security & Safety";
  if (/\b(makita vc2000l|industrial vacuum cleaner)\b/i.test(title)) return "Appliances";
  if (/\b(odlo performance warm|bruno marc.*(socks?|sock)|cotton crew athletic dress socks|blissy silk scrunchie|blissy.*scrunchie|dream pairs.*flip flops|comfortable arch support flip flops)\b/i.test(title)) return "Fashion";
  if (/\b(baby driver.*dvd|ash burn baby burn|baby boy snoop dogg|little mix.*salute|ac dc let there be rock|peppa pig.*holiday|percy jackson|ksiezniczka i ksiaze|koniec z eddym|perfekcyjna maszyna do czytania|czarnogora pascal holiday|percussion collin currie|bartok.*ravel.*two pianos|czuly narrator)\b/i.test(title)) return "Books & Media";
  if (/\b(szydelko tulip|pompony pluszowe|zestaw do robienia swiec|zestaw do robienia świec|soy candle making|wloczka himalaya medical baby|wloczka medical baby|klamra plastikowa 25mm|duraflex clasp|sianko sizal|tasiemki wstazeczki|tasiemka wstazka|ribbon set)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(noga pajak|tv cabinet|wooden tv cabinet|naklejki dekoracyjne motylki|thermoval.*heating mat)\b/i.test(title)) return "Home & Living";
  if (/\b(blissy toddler pillowcase|seysso baby penguin|seyssso baby penguin|baby penguin.*koncowki|baby penguin.*heads)\b/i.test(title)) return "Babies";
  if (/\b(macy.?s dual-purpose refillable travel bottle|macy.?s.*travel bottle|rexing hard travel case replacement)\b/i.test(title)) return "Travel";
  if (/\b(adblocker ultimate for windows)\b/i.test(title)) return "Office & Technology";
  if (/\b(zestaw sztuccow outwell|outwell bbq set)\b/i.test(title)) return "Sports";
  if (/\b(thermoval.*heating mat)\b/i.test(title)) return "Home & Living";


  if (RUNNING_ACCESSORY_TITLE.test(title)) return "Sports";
  if (SERVICE_TITLE.test(title)) return REPAIR_SERVICE_TITLE.test(title) ? "Repair & Circular Economy" : "Other";
  if (SCALE_MODEL_TITLE.test(title)) return "Toys & Games";
  const isNonLuxuryModelOrMedia = LUXURY_NON_VEHICLE_TITLE.test(title);
  const isLuxuryCar = !isNonLuxuryModelOrMedia &&
    !AUTOMOTIVE_PARTS_TITLE.test(title) &&
    !AUTOMOTIVE_ACCESSORY_TITLE.test(title) &&
    LUXURY_CAR_BRAND_TITLE.test(title) &&
    (LUXURY_CAR_MODEL_TITLE.test(title) || LUXURY_CAR_CONTEXT_TITLE.test(title));
  if ((!isNonLuxuryModelOrMedia && LUXURY_ASSET_TITLE.test(title)) || isLuxuryCar) return "Luxury & Prestige";
  // Pet-specific products must not be captured by generic Toys & Games keywords.
  if (PET_PRODUCT_TITLE.test(title)) return "Pets";
  // Paper/stationery notebooks belong to Office & Technology, while notebook computers remain Electronics.
  if (PAPER_NOTEBOOK_TITLE.test(title)) return "Office & Technology";
  if (SHOE_STORAGE_TITLE.test(title)) return "Home & Living";
  if (SHOE_CARE_TITLE.test(title) || SHOE_BAG_TITLE.test(title)) return "Fashion";
  // Keep infant footwear in Babies, sports footwear in Sports, and ordinary
  // fashion footwear in Fashion > Shoes. Never let merchant-level rules scatter shoes.
  if (BABY_SHOE_TITLE.test(title) && !FOOTWEAR_ACCESSORY_TITLE.test(title)) return "Babies";
  if (FASHION_FOOTWEAR_TITLE.test(title) && !FOOTWEAR_ACCESSORY_TITLE.test(title) &&
      (SPORTS_FOOTWEAR_TITLE.test(title) || /\bpadel iberico\b/.test(merchantName))) return "Sports";
  if (FASHION_FOOTWEAR_TITLE.test(title) && !FOOTWEAR_ACCESSORY_TITLE.test(title)) return "Fashion";

  // Keep the specialist Padel Iberico inventory together in Sports; its
  // subcategory classifier separates rackets, balls, bags and sportswear.
  if (/padel iberico/.test(merchantName)) return "Sports";
  if (AUTOMOTIVE_VEHICLE_TITLE.test(title) || AUTOMOTIVE_PARTS_TITLE.test(title) ||
      AUTOMOTIVE_ACCESSORY_TITLE.test(title) || AUTOMOTIVE_CARE_TITLE.test(title)) return "Automotive";
  // These merchants have a single, clearly defined catalogue focus; apply
  // their identity before generic words such as "projector" or "cushion cover".
  if (/\bnilight\b|\boedro\b|\bksp performance\b/.test(merchantName)) return "Automotive";
  if (/\bforeo\b|\bstylevana\b/.test(merchantName)) return "Beauty";
  if (/\bchow sang sang\b/.test(merchantName)) return "Luxury & Prestige";
  if (/\baurzen\b/.test(merchantName)) return "TVs & Home Cinema";
  if (/\bcreality\b/.test(merchantName)) return "Industrial & Scientific";
  if (/\bosulloc\b/.test(merchantName)) return "Food & Grocery";
  if (/\bmaps international\b/.test(merchantName)) return "Travel";
  if (/\b(gift card|gift voucher|coupon|discount code|special offer|membership|vip exclusive link)\b/i.test(title)) return "Other";
  if (/\bfragrance outlet\b/.test(merchantName)) return "Beauty";
  if (/\b(two slash four|glaze lip changer|strobing face cube|lip changer|face cube)\b/i.test(title)) return "Beauty";
  if (/\b(papier scrapbookingu|scrapbooking paper|scrapbook paper|p13 the garden of books)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(medisept velox|velox spray|demoxoft|eyelid cleanser|colgate plax|mouthwash|oral rinse)\b/i.test(title)) return "Health & Wellness";
  if (/\b(satel perfecta|alarm bezprzewodowy satel|zestaw alarmowy satel)\b/i.test(title)) return "Electronics";
  if (/\b(night vision goggles|night vision binoculars|rexing b1)\b/i.test(title)) return "Sports";
  if (/\brexing\b/i.test(merchantName) && /\b(adhesive mount|gps module|dash cam mount|dash camera mount)\b/i.test(title)) return "Automotive";
  if (/\bbaby rose\b/i.test(title) && /\b(lip|makeup|glaze|cosmetic)\b/i.test(title)) return "Beauty";
  if (/\blittlest pet shop\b/i.test(title) && /\b(koloruj|czytaj|color|book|kolorowanka)\b/i.test(title)) return "Books & Media";
  if (/\b(harry potter|rowling|rough guides|kenia podroze)\b/i.test(title)) return "Books & Media";
  if (/\b(massage gun|percussion massager)\b/i.test(title)) return "Health & Wellness";
  if (/\bvitalbeautie\b/i.test(title)) return "Health & Wellness";
  if (/\bshone 001[- ]?002\b/i.test(title)) return "Fashion";
  if (/\b(color wow root cover up|root cover up)\b/i.test(title)) return "Beauty";
  if (/\bjigapix pets\b/i.test(title)) return "Toys & Games";
  if (/\bbutelka pet\b/i.test(title)) return "Home & Living";
  if (/\brexing\b/i.test(merchantName) && /\b(l4 series|dash cam|dash cams|dash camera|dash cameras)\b/i.test(title)) return "Automotive";
  if (/\bmarella sport\b/i.test(title) && /\b(coat|jacket|knitted)\b/i.test(title)) return "Fashion";
  if (/\bbaby glow\b/i.test(title) && /\b(palette|highlighter|makeup|glow)\b/i.test(title)) return "Beauty";
  if (/\b(pop jr tv songs|azuli presents miami|miami 2002|2xcd|cd\+dvd)\b/i.test(title)) return "Books & Media";
  if (/\bmeridol\b/i.test(title)) return "Health & Wellness";
  if (/\bzestaw do dekoracji na swieta|swiateczny diy|christmas decoration kit|holiday decoration set\b/i.test(title)) return "Home & Living";
  if (/\bpomysl dla niej.*diy zdjecia|pomysl dla niego.*diy zdjecia\b/i.test(title)) return "Other";
  if (/\bpudelko niespodzianka ze zdjeciami\b/i.test(title)) return "Home & Living";
  if (/\b(amici d.?italia|libro dello studente|podrecznik|student book|textbook)\b/i.test(title)) return "Books & Media";
  if (/\b(xp orx|metal detector|wykrywacz xp)\b/i.test(title)) return "Sports";
  if (/\b(helikon.*(pouch|zasobnik)|tactical pouch|dump pouch|utility pouch)\b/i.test(title)) return "Sports";
  if (/\b(exploding box|diy album)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(drucik aluminiowy|aluminum craft wire|craft wire|koralikow diy|bead kit|bracelet beads)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\brexing\b/i.test(merchantName) && /\b(gps logger|smart hardwire kit|hardwire kit)\b/i.test(title)) return "Automotive";
  if (/\b(crickle daisy|baby bloom powder brush)\b/i.test(title)) return "Beauty";
  if (/\b(sloik.*pet|pet plastic jar|plastic pet jar)\b/i.test(title)) return "Home & Living";
  if (/\b(secret life of pets.*(game|gra)|snakes and ladders)\b/i.test(title)) return "Toys & Games";
  if (/\b(method feeder|feeder pellet|pellet.*method feeder)\b/i.test(title)) return "Sports";
  if (/\b(aeriscape.*baskets|baskets imprimees en 3d|3d printed baskets)\b/i.test(title)) return "Home & Living";
  if (/\b(anker prime wireless charging station|wireless charging station|3-in-1 charger)\b/i.test(title)) return "Electronics";
  if (/\b(dedcool|madonna lilly|andis cool care|clipper blade cleaner|clipper lubricant|woodys beard|beard and tattoo oil|beard oil)\b/i.test(title)) return "Beauty";
  if (/\b(cr-wood|wood filament|wood pla|laser engraving acrylic|acrylic sheets)\b/i.test(title) || /[\u30A0-\u30FF\u4E00-\u9FFF]/.test(title)) return "Industrial & Scientific";
  if (/\b(oral[- ]?b|toothbrush heads|replacement brush heads|koncowki do szczoteczki|koncowka do szczoteczki)\b/i.test(title)) return "Health & Wellness";
  if (/\b(bateria tablet|tablet battery)\b/i.test(title)) return "Electronics";
  if (/\b(sila nawyku|cd lotto|elite feline|littlest pet shop.*(coloring book|kolorowanka))\b/i.test(title)) return "Books & Media";
  if (/\b(vitajuwel)\b/i.test(title)) return "Home & Living";
  if (/\bunice\b/i.test(merchantName) && /\b(elastic|headwrap|head wrap|headband|head cap|wig cap)\b/i.test(title) && !/\b(coupon|gift card|gift voucher|surprise box|vip|exclusive link|discount)\b/i.test(title)) return "Fashion";
  if (/\b(essential oil|olejek eteryczny|sandalwood oil|olejki eteryczne)\b/i.test(title)) return "Health & Wellness";
  if (/\b(decanter|carafe|water pitcher|drinking glass set|glass set)\b/i.test(title)) return "Home & Living";
  if (/\bsoundcore eye mask\b/i.test(title)) return "Health & Wellness";
  if (/\bactivate b1\b|\bactivebook\b/i.test(title)) return "Books & Media";
  if (HAIR_APPAREL_TITLE.test(title)) return "Beauty";
  if (HOME_DECOR_TITLE.test(title)) return "Home & Living";
  // High-specificity identity corrections found in the live catalogue audit.
  if (/\b(etude sunprise|sunprise mild watery light|about tone blur powder pact|clarinsmen super moisture face balm|fwee blurry pudding pot|bioliq|crickle daisy.*powder brush|baby bloom powder brush|dedcool madonna lilly|andis cool care|woodys beard.*oil)\b/i.test(title)) return "Beauty";
  if (/\b(aeriscape|aeroraise|leisure path).*baskets?.*3d|\bbaskets?.*3d.*(aeriscape|aeroraise|leisure path)\b/i.test(title)) return "Home & Living";
  if (/\b(peltor sporttac|mata.*jogi|yoga mat|lebron 8|nike.*lebron|wykrywacz xp|xp orx|helikon.*(pouch|zasobnik)|utility pouch|dump pouch|method feeder|feeder pellet|pellet.*method feeder|bielizna termoaktywna|exercise dress|outdoor voices)\b/i.test(title)) return "Sports";
  if (/\b(ibanez dcs50d|pasek do gitary|guitar strap|zaczep do paska gitarowego|terminator genisys|littlest pet shop.*(ksiazka|book|wyklejania)|diagnoza psychiatryczna|language leader|myenglishlab|iggy pop tv eye|tv eye 1977|weekend w rytmie polo tv|sonor hs 2000|drum hardware)\b/i.test(title)) return "Books & Media";
  if (/\b(exploding box|diy album|drucik aluminiowy|aluminum craft wire|craft wire|koralikow diy|diy zestaw koralikow|zestaw koralikow|macrame cord|sznurek do makramy)\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\b(vitalbeautie.*(energy shot|collagen liftshot|super essential)|metabolic maintenance same)\b/i.test(title)) return "Health & Wellness";
  if (/\b(elgydium|szczoteczka do zebow|toothbrush|toothpaste)\b/i.test(title) && !/\b(brush[- ]?baby|baby toothpaste|pasta do zebow dla dzieci)\b/i.test(title)) return "Health & Wellness";
  if (/\b(brush[- ]?baby|baby toothpaste|pasta do zebow dla dzieci)\b/i.test(title)) return "Babies";
  if (/\b(moleskine.*baby|passion journal baby)\b/i.test(title)) return "Office & Technology";
  if (/\b(topeak modula cage|bottle cage|koszyk na butelki)\b/i.test(title)) return "Sports";
  if (/\b(sloik.*pet|pet plastic jar|plastic pet jar)\b/i.test(title)) return "Home & Living";
  if (/\b(secret life of pets.*(game|gra)|snakes and ladders)\b/i.test(title)) return "Toys & Games";
  if (/\b(pilot do tv|tv remote|rc802n|rc3000|dji phantom.*(tablet|phone)|uchwyt.*dji phantom|anker prime wireless charging station|wireless charging station|3-in-1 charger)\b/i.test(title)) return "Electronics";
  if (/\b(brocchi travel toiletry bag|travel toiletry bag|toiletry bag)\b/i.test(title)) return "Fashion";
  if (/\b(rexing type[- ]?c gps logger|gps logger|smart hardwire kit|hardwire kit)\b/i.test(title)) return "Automotive";
  // High-confidence product identities confirmed by the latest storefront audit.
  // These rules prevent misleading merchant/source labels from overriding the item itself.
  if (/\bgivenchy black (?:t shirt|hoodie) photographic negative\b/i.test(title)) return "Fashion";
  if (/\bpavise uv camera\b/i.test(title)) return "Beauty";
  if (/\btrailer wiring harness\b/i.test(title)) return "Automotive";
  if (/\brexing (?:48a tesla extension cord|j1772 32a extension cable|nacs to ccs adapter for evs)\b/i.test(title)) return "Automotive";
  if (/\binnisfree special care mask foot\b/i.test(title)) return "Beauty";
  if (/\bcool water game.*davidoff desodorante\b/i.test(title)) return "Beauty";
  // High-confidence identities from the current Other-product sample.
  if (/\b(karty piotrus|ravensburger.*(gra|game)|dzieci kontra rodzice)\b/i.test(title)) return "Toys & Games";
  if (/\b(aestura|espoir protailor be glow sheer powder|illiyoon md red-itch cure balm|innisfree no-sebum moisture powder|mamonde pore shrinker bakuchiol pad)\b/i.test(title)) return "Beauty";
  if (/\b(yango berberyna|berberine premium|cep ortho opaska na kostke)\b/i.test(title)) return "Health & Wellness";
  if (/\b(manns ripper|ripper 45mm)\b/i.test(title)) return "Sports";
  if (/\b(nice hopp|nice hopp era|zestaw automatyki do bramy)\b/i.test(title)) return "Home & Living";
  if (/\b(nostradamus.*steam key|steam key.*nostradamus)\b/i.test(title)) return "Gaming";
  if (/\b(breloczek karabinczyk glowa konia|horse head keychain)\b/i.test(title)) return "Fashion";
  // Polish scaffold tower wheels are industrial material-handling parts, not travel goods.
  if (/\b(kola|kolo)\b.*\b(rusztowanie|rusztowania)\b|\b(rusztowanie|rusztowania)\b.*\b(kola|kolo)\b/i.test(title)) return "Industrial & Scientific";
  // Exact Polish catalogue identities: keep product type ahead of the generic Travel advertiser fallback.
  if (/\b(zestaw alarmowy neogsm|neogsm ip 64)\b/i.test(title)) return "Security & Safety";
  if (/\b(maska maseczka jednorazowa ochronna|maseczka jednorazowa ochronna)\b/i.test(title)) return "Industrial & Scientific";
  if (/\b(mieszanka z macierzanka i hyzopem|macierzanka i hyzop)\b/i.test(title)) return "Food & Grocery";
  if (/\bfusima karneol\b/i.test(title)) return "Arts, Crafts & Sewing";
  if (/\botwieracz stalowy do butelek\b/i.test(title)) return "Home & Living";
  if (/\brebel gra edukacyjna alfabet abc brainbox\b/i.test(title)) return "Toys & Games";
  if (/\bgalmet bojler tower\b/i.test(title)) return "Appliances";
  if (/\bsuwmiarka trojpunktowa limit\b/i.test(title)) return "Industrial & Scientific";
  if (/\baculief akupresura\b/i.test(title)) return "Health & Wellness";
  const structuredProductEvidence = textOf([
    product?.productType,
    product?.googleProductCategory
  ].join(" "));
  const specialCategory = matchRule(title, SPECIAL_CATEGORY_RULES);
  if (specialCategory) return specialCategory;
  // A concrete cosmetic identity outranks weak marketing/model words such as
  // "baby", "babies", or a baby-themed brand/collection name.
  // Explicit makeup objects outrank "Baby" used as a shade or collection name.
  if (MAKEUP_ITEM_TITLE.test(title) || MAKEUP_ITEM_TITLE.test(structuredProductEvidence)) return "Beauty";
  // Products explicitly intended for infants remain in Babies.
  if (BABY_CARE_TITLE.test(title)) return "Babies";
  if (
    BEAUTY_PRODUCT_TITLE.test(title) ||
    COSMETIC_ITEM_TITLE.test(title) ||
    COSMETIC_ITEM_TITLE.test(structuredProductEvidence)
  ) return "Beauty";
  if (FASHION_ACCESSORY_TITLE.test(title)) return "Fashion";
  if (/\bkaiya baby\b/i.test(merchantName) && BABY_APPAREL_SIZE_TITLE.test(title)) return "Babies";
  if (HAIR_APPAREL_TITLE.test(title)) return "Fashion";

  if (/\bcamera[- ]ready\b/i.test(title) && /\b(e cosmetics|ecosmetics|beauty)\b/i.test(merchantName)) return "Beauty";
  if (TRAVEL_HEALTH_TITLE.test(title)) return "Health & Wellness";
  if (TRAVEL_BEAUTY_TITLE.test(title) && /\b(e cosmetics|ecosmetics|fragrance|fragranceshop|perfume|beauty)\b/i.test(merchantName)) return "Beauty";
  if (/\btoy boy\b/i.test(title) && /\b(fragrance|perfume|fragranceshop|e cosmetics|ecosmetics)\b/i.test(merchantName)) {
    return "Beauty";
  }

  const titleMatch = matchRule(title, RULES);
  if (titleMatch) return titleMatch;

  const advertiserName = textOf(advertiser?.name || product?.advertiserName || "");
  // Known specialist advertiser identity outranks generic descriptions and source taxonomy.
  if (/\babelssoft\b/i.test(advertiserName)) return "Office & Technology";
  const advertiserMatch = matchRule(advertiserName, ADVERTISER_RULES);
  if (advertiserMatch) return advertiserMatch;

  // Read the actual product description only after explicit title and merchant signals.
  const description = textOf(String(product?.description || product?.longDescription || "").slice(0, 3000));
  const descriptionMatch = uniqueDescriptionCategory(description, RULES);
  if (descriptionMatch) return descriptionMatch;

  // Structured source categories are weak fallback evidence only; explicit
  // product identity and known advertiser identity have already been checked.
  const structured = textOf([product?.productType, product?.googleProductCategory, product?.sourceCategory].join(" "));
  const structuredMatch = matchRule(structured, RULES);
  return structuredMatch || "Other";
}

export function visualCategoryOverride(check, product) {
  if (!product || !product.title) return null;
  const title = textOf(product.title);
  if (/\b(gift card|gift voucher|coupon|discount code|special offer|membership|vip exclusive link|installation service|setup service|service fee)\b/i.test(title)) return null;
  const textOnlyProduct = { ...product, category: "", subcategory: "", sourceCategory: "", advertiserCategory: "" };
  const merchantName = product.advertiserName || product.merchantName || "";
  const textCategory = categoryFor({ name: merchantName }, textOnlyProduct);
  if (textCategory !== "Other") return null;
  if (!check || check.status !== "possible_mismatch" || check.visualAction !== "reclassify") return null;
  if (Number(check.confidence || 0) < 0.8 || Number(check.margin || 0) < 0.2) return null;
  return typeof check.detectedCategory === "string" && check.detectedCategory.trim() ? check.detectedCategory.trim() : null;
}

export function visualSubcategoryOverride(check, category) {
  if (!check || check.visualSubcategoryAction !== "apply") return null;
  if (check.detectedCategory && check.detectedCategory !== category) return null;
  if (Number(check.visualSubcategoryConfidence || 0) < 0.55 || Number(check.visualSubcategoryMargin || 0) < 0.15) return null;
  return typeof check.visualSubcategoryPath === "string" && check.visualSubcategoryPath.trim() ? check.visualSubcategoryPath.trim() : null;
}
