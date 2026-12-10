import fs from "node:fs/promises";
import assert from "node:assert/strict";
import { categoryFor, subcategoryFor, visualCategoryOverride, visualSubcategoryOverride } from "../lib/product-category.js";

const advertiser = { name: "Toy Story Travel & Toys", parentCategory: "Travel", childCategory: "Toys" };
const cases = [
  ["Michalunio Portugalski Rozmówki na każdy wyjazd", "Books & Media"],
  ["Gran Canaria. Pascal Lajt.", "Books & Media"],
  ["Nieswoiste choroby zapalne jelit", "Books & Media"],
  ["Friedrich von Hayek Pieniądz i kryzysy", "Books & Media"],
  ["Boży bojownicy. Trylogia Husycka. Tom 2. Audiobook", "Books & Media"],
  ["Tajemnica Biblioteki Biuro Detektywistyczne Lassego", "Books & Media"],
  ["AC/DC: Ballbreaker (CD)", "Books & Media"],
  ["Ariana Grande Thank U, Next CD Wydanie Zagraniczne", "Books & Media"],
  ["1szt silikonowy gryzak miś polarny", "Babies"],
  ["1szt klips do smoczka silikonowy popielaty miś", "Babies"],
  ["Brubeck kominiarka termoaktywna Jony Srebra L/XL", "Fashion"],
  ["Exit Kickback multi-station Rebounder trenażer piłkarski", "Sports"],
  ["Piłka Rusałka Do Żonglowania 7 cm Biała", "Sports"],
  ["Mgp Madd Gear Carve Elite Stunt hulajnoga wyczyn", "Sports"],
  ["Pop Up Kulki pływające 60g czekolada czosnek", "Sports"],
  ["Keitech Swing Impact 2 5cm Bluegill Flash", "Sports"],
  ["Legends Of Eisenwald Pc Klucz Steam Bonus", "Gaming"],
  ["Okulary Ochronne Pomarańczowe", "Industrial & Scientific"],
  ["Zestaw sklapeli 50 elementów", "Industrial & Scientific"],
  ["Vichy Homme Antyperspirant w Kulce 72h 50 ml", "Beauty"],
  ["Krem myjący Tena Wash Cream ProSkin 1000 ml", "Health & Wellness"],
  ["Autopot Zestaw Easy2Grow 80x 8,5L Flexi Tank 750L", "Garden"],
  ["Spawarka Welder Fantasy Tig Bi-power 210 Acdc 230V 200A", "Tools & DIY"],
  ["Osłona łańcucha Woerd Slicer 20/22", "Sports"],
  ["Mini Djembe 8 Meinl HDJ5 Python Design", "Musical Instruments & Studio"],
  ["Blanco Evol-s Volume prawa W Kolorze Stali 525211", "Home & Living"],
  ["Gra Kłębuszki zabawna gra rodzinna o kotkach", "Toys & Games"],
  ["Fusima bicone 3 mm Multicolor 50szt.", "Arts, Crafts & Sewing"],
  ["Mulina Ariadna Pełna kolorystyka", "Arts, Crafts & Sewing"],
  ["Ropam NeoGSM-IP-64 Alarm Do Domu WiFi App Gsm", "Security & Safety"],
  ["Figurka szklana, Kobra Zielona mała", "Home & Living"],
  ["Dzianina dres. Piłki-flagi Na Granacie", "Arts, Crafts & Sewing"],
  ["Nici Miyuki nylonowe Nutmeg 50 m", "Arts, Crafts & Sewing"],
  ["Zestaw akwareli Cotman Studio W&N 45 szt.", "Arts, Crafts & Sewing"],
  ["Vallejo Model Color 207 Orange Fluo", "Arts, Crafts & Sewing"],
  ["Miuosh Pan z Katowic", "Books & Media"],
  ["Various Artists Hypsteria 001", "Books & Media"],
  ["Deska Barlinecka naturalna Dąb Mount Hayes", "Home & Living"],
  ["Ogrzewacz wody bojler Galmet Fox 80L", "Appliances"],
  ["Stabilizator Żelowa Orteza Stawu Kolanowego", "Health & Wellness"],
  ["Pulsoksymetr medyczny napalcowy Bluetooth Teesa", "Health & Wellness"],
  ["Zestaw prysznicowy podtynkowy termostat deszczownica Mexen Cube", "Home & Living"],
  ["Fotel Ergonomiczny Biurowy Obrotowy Diablo Chairs", "Home & Living"],
  ["Szachy drewniane Turniejowe Nr 5", "Toys & Games"],
  ["Mostek wspornik BBB BHS-01 roweru", "Sports"],
  ["Lampki One Vision 1.0 Set LED", "Sports"],
  ["One Tool 8.0 Narzędzia rowerowe", "Sports"],

  ["Zestaw do czyszczenia konserwowania broni krótkiej pistoletu Mil-Tec", "Sports"],
  ["Uwaga! Koncentruję Się 4 Ćwiczenia Na Koncentrację", "Books & Media"],
  ["Sworzeń Nachylenia Kolumny Yamaha 6EE-G3160-00", "Automotive"],
  ["Rok w lesie. Emilia Dziubak", "Books & Media"],
  ["Egzamin ósmoklasisty z matematyki Aksjomat Toruń", "Books & Media"],
  ["Zakochani do szaleństwa Eloisa James", "Books & Media"],
  ["Yamaha MSP3 Aktywne Monitory Studyjne 2 szt para", "Musical Instruments & Studio"],
  ["Wiedeń i dolina Dunaju. Pascal Lajt", "Books & Media"],
  ["Gramatyka Angielska 3 Szkoła Podstawowa", "Books & Media"],
  ["CD Nowy Horyzont No Sky Is The Limit", "Books & Media"],
  ["Smlt Watercolor. Szkicownik do akwareli A3. 280g", "Arts, Crafts & Sewing"],
  ["Toho Round 11o-49 Opaque Jet 100 g", "Arts, Crafts & Sewing"],
  ["Sznurek bawełniany Bawełenka 5mm", "Arts, Crafts & Sewing"],
  ["Latarka warsztatowa 24+3 Led z magnesem", "Tools & DIY"],
  ["Rura Drenarska Bez Otworów Dren Fi 160", "Tools & DIY"],
  ["Renifer Z Gwiazdką ozdoba Zawieszka Drewniana 8cm", "Home & Living"],
  ["Buzzer z Generatorem 3V-24V 12V Przerywany Cofania", "Automotive"],
  ["Zacisk sznurka regulator stoper odzieżowy 2szt", "Fashion"],
  ["Chusteczki Higieniczne bezzapachowe Velvet Nature 3W", "Health & Wellness"],

  // Brand/model words are weak evidence: classify by what the product actually is.
  // Wigs and extensions follow the explicit Beauty > Hair Care browse taxonomy.
  ["BRUNO MARC CrossFlex Lite Polish Men's Non Slip Smart Casual Oxfords", "Fashion"],
  ["DREAM PAIRS Rhinestone Pointed Toe Slingback Pumps", "Fashion"],
  ["DREAM PAIRS Classic Chelsea Ankle Booties", "Fashion"],
  ["Rexing Installation Service", "Automotive"],
  ["Ecosmetics Gift Card - $25", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Gift Card - $100", "Beauty", { advertiser: { name: "The Fragrance Outlet" } }],
  ["UNICE $99 Surprise Box -- Valued $330", "Beauty", { advertiser: { name: "UNice" } }],
  ["Historia Powszechna Wiek XIX Andrzej Chwalba", "Books & Media"],
  ["Wampire Knight Matsuri Hino Manga Watanuki 1-5", "Books & Media"],
  ["Wędka Ryobi Arctica cast 1,83 m 12-30g Pike", "Sports"],
  ["Makita Młot Udarowy HR5202C", "Tools & DIY"],
  ["Soundcore Work Adjustable Wearable Bracelet for soundcore Work AI Voice Recorder", "Electronics"],
  ["PowerConf S3 Speakerphone", "Electronics"],
  ["Sweet Tooth Cherry Baby - Sabrina Carpenter Spray para el cuerpo 236 ml", "Beauty", { advertiser: { name: "Sobelia" } }],
  ["Toy Story 4 (DVD) Disney Pixar", "Books & Media"],
  ["Koszulka Męska Patriotyczna Orzeł Herb Polski Wot", "Fashion"],
  ["FRP Spring Seat Upgrade Kit", "Automotive", { advertiser: { name: "FRP Moto Affiliate" } }],
  ["Blissy Silk Pillowcase - King | Matcha", "Home & Living"],
  ["1:22,5 Tor łukowy 15 st. skala G Piko G-R5 35215", "Toys & Games"],
  ["Black Cushion SPF34 PA++ 02_RYAN", "Beauty"],
  ["Wypełnienie pudełka prezentowego ze zdjęciami", "Home & Living"],
  ["Zimowa Czapka Merino Brubeck Active Wool S/m", "Fashion"],
  ["Skórzane Rękawice Bokserskie Benlee Fighter Sparingowe Treningowe_12 oz.", "Sports"],
  ["Dywan Juliet loft industrialny beżowy szary 200x300", "Home & Living"],
  ["Maska Maseczka Ochronna Filtrująca FFP2 N95", "Industrial & Scientific"],
  ["Poduszka rozgrzewająca Beurer HK Comfort 100W", "Health & Wellness"],
  ["Filtr gąbkowy CPAP Prisma Line (2 sztuki)", "Health & Wellness"],
  ["10 Harmonijek kontrastowych dla Maluchów", "Toys & Games"],
  ["Mulan (BD) 2021", "Books & Media"],
  ["CD Stare Taśmy Kryzys czytelnictwa", "Books & Media"],
  ["Tkanina Kosmos biały granatowe tło wz1380", "Arts, Crafts & Sewing"],
  ["Fotel Wiszący Bujany Ogrodowy Kosz Huśtawka Kokon", "Home & Living"],
  ["Pasek Do Xiaomi MI Band 5 Xiaomi MI Band 6 Mocna Opaska Zamienna Czarny", "Electronics"],
  ["Mulan (BD) 2021", "Books & Media"],
  ["Piosenki Maluszka Travel Song Płyta CD", "Books & Media"],
  ["Kiedy się wypełniły dni w 70 rocznicę Kampanii", "Books & Media"],
  ["Goomee Active The Markless Hair Loop Set", "Fashion"],
  ["125cc Dirt Bikes for Youth, Teens & Adults", "Automotive", { advertiser: { name: "FRP Moto Affiliate" } }],
  ["Rexing Hard Travel Case Replacement", "Automotive"],
  ["White Pearl System 10 Dni Zestaw Do Wybielania", "Beauty"],
  ["Savage Gear Seeker ISP 9,8cm 23g 04-Black Pearl", "Sports"],
  ["Multibond-83 (500g) Smar Silikonowy Z Teflonem", "Tools & DIY"],
  ["Moschino Toy 2 Bubble Gum Gift Set", "Beauty"],
  ["Ziemiański Toy wars", "Books & Media"],


  ["Victorinox 0.8271.26 scyzoryk Farmer X Alox", "Sports"],

  ["BRUNO MARC Men s Comfortable Flip Flops", "Fashion"],
  ["AeroCloud Claquettes imprimées en 3D - White / 40", "Fashion"],
  ["Color #613 Blonde 1 Bundle Deal for All Hair Textures", "Beauty", { advertiser: { name: "RSE- ISEE Hair, BGMgirl and WigFever" } }],

  ["Anker Nano Power Bank (5K, MagGo, Slim) Sky Blue", "Electronics"],
  ["Espoir Fresh Setting Powder", "Beauty"],
  ["OSULLOC Samdayeon Original Milk Tea (10 sticks)", "Food & Grocery"],
  ["AdBlocker Ultimate for Windows", "Office & Technology"],
  ["Instant Firmx Temporary Face Tightener Cream", "Beauty"],
  ["Clinique Smart Custom-Repair Eye Treatment", "Beauty"],
  ["Divine Youth Oil by L'Occitane for Unisex", "Beauty"],
  ["Etui na Ramię do Biegania Samsung S10 S20 Fe S21", "Sports"],
  ["Baby Lips Moisturizing Lip Balm", "Beauty", { advertiser: { name: "Babies & Kids Store" } }],
  ["M2U Nyc Metallic Liquid Lip | Baby Coral (Light Peach) 0.21Oz", "Beauty"],
  ["[From 20 Inches] 13x4 Bye Bye Slip Lace Frontal Water Wave Glueless Drawstring Wig", "Beauty", { description: "Product description mentions lipstick, mascara and beauty cosmetics as unrelated examples." }],
  ["Baby Doll Matte Liquid Lipstick", "Beauty", { advertiser: { name: "Baby Fashion Brand" } }],
  ["Baby Pink Waterproof Mascara", "Beauty", { advertiser: { name: "Babies Store" } }],
  ["Baby Glow Hydrating Face Cream", "Beauty", { advertiser: { name: "Baby & Kids Shop" } }],
  ["Babies Collection Women's Concealer", "Beauty", { advertiser: { name: "Babies Collection" } }],
  ["Noodle & Boo Baby Balm For Face And Body - Fragrance Free 3.4Oz", "Babies"],
  ["Le Bebe Jacadi Eau De Toilette For Baby (Alcohol Free) 3.4Oz", "Babies"],
  ["Vacation Baby Oil Spf 30 3.4Oz", "Babies"],
  ["Mustela Vitamin Barrier Cream For Baby", "Babies"],
  ["Pod Organics Vitamin C Baby Wash", "Babies"],
  ["Baby Sleep Sack Organic Cotton", "Babies"],
  ["Toy Story Eau de Parfum 100ml", "Beauty", { description: "Luxury fragrance for women" }],
  ["Toy Story Perfume Gift Set", "Beauty", { category: "Toys & Games" }],
  ["Compact Digital Camera 24MP", "Electronics", { description: "Small camera ideal for trips" }],
  ["Samsung Galaxy S26 Ultra", "Electronics"],
  ["Apple iPhone 17 Pro Max", "Electronics"],
  ["Samsung Galaxy Tab S11", "Electronics"],
  ["Apple MacBook Pro", "Electronics"],
  ["Ferrari 296 GTB", "Luxury & Prestige"],
  ["Lamborghini Revuelto", "Luxury & Prestige"],
  ["Hummer H2", "Luxury & Prestige"],
  ["Private Jet Charter", "Luxury & Prestige"],
  ["Exclusive Villa for Sale", "Luxury & Prestige"],
  ["Patek Philippe Nautilus", "Luxury & Prestige"],
  ["Rolex Submariner", "Luxury & Prestige"],
  ["Original Oil Painting by Collector", "Luxury & Prestige"],
  ["Bentley Cologne for Men by Bentley Eau de Toilette Spray", "Beauty"],
  ["Model Maisto Bugatti Chiron Sport 1:24", "Toys & Games"],
  ["Le Mans '66 (Ford vs Ferrari) DVD", "Books & Media"],
  ["Electronic Throttle Body fits for Chevy Hummer Buick GMC Isuzu Vehicles", "Automotive"],
  ["Mirrorless Camera with Travel Case", "Electronics"],
  ["Ceramic Coffee Mug", "Home & Living", { advertiser: { name: "Beauty Store" } }],
  ["Wooden Toy Train", "Toys & Games", { advertiser: { name: "Beauty Store" } }],
  ["Moisturising Face Cream", "Beauty"],
  ["Moisturizing Face Cream", "Beauty"],
  ["Hydrating Facial Moisturiser", "Beauty"],
  ["Leather Travel Suitcase", "Travel"],
  ["Baby Stroller", "Babies"],
  ["Baby Doll", "Toys & Games"],
  ["Dog Toy", "Pets"],
  ["Dog Toy with Rope", "Pets"],
  ["Cat Toy with Feather", "Pets"],
  ["Puppy Chew Toy", "Pets"],
  ["Dog Treats Chicken Recipe", "Pets"],
  ["Cat Litter Clumping Formula", "Pets"],
  ["Travel Mug", "Home & Living"],
  ["Office Chair", "Home & Living"],
  ["Digital Camera Bag", "Electronics"],
  ["Wireless Bluetooth Headphones", "Electronics"],
  ["Apple iPhone 17 Pro", "Electronics"],
  ["PlayStation 5 Slim Console", "Gaming"],
  ["Nike Court Tennis Shoes", "Sports"],
  ["Women's Running Shoes", "Sports"],
  ["Etui na Ramię do Biegania Samsung S10 S20 Fe S21", "Sports"],
  ["Cotton Summer Dress", "Fashion"],
  ["Cordless Power Drill", "Tools & DIY"],
  ["Stainless Steel Refrigerator", "Appliances"],
  ["Paperback Science Book", "Books & Media"],
  ["Organic Ground Coffee", "Food & Grocery"],
  ["Dog Food Storage Container", "Pets"],
  ["Garden Hose", "Garden"],
  ["Hair Extensions 20 Inch", "Beauty"],
  ["Unclassified Special Item", "Other", { advertiser: { name: "General Retailer" } }],
  ["Ahava Brightening Mud Mask Face Masks 1.7Oz", "Beauty"],
  ["Rude Return Of The Jeteye 35 Eyeshadows Palette - Book 4 1.34Oz", "Beauty"],
  ["Rude Splash Liner Eyeliner | Comic Book", "Beauty"],
  ["Farmhouse Fresh Fluffy Bunny Shea Butter Hand Cream 2Oz", "Beauty"],
  ["Sundae Body Whipped Shower Foam - Very Vanilla 8.9Oz", "Beauty"],
  ["Moschino Toy Boy Coffret - 3Pc", "Beauty", { advertiser: { name: "FragranceShop.com" } }],
  ["Moschino Toy Boy Gift Set", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Michael Kors Underwire Baby Doll Tankini Top In New Navy - S", "Fashion"],
  ["Rexing Rexing-MSD-64GB microSDXC UHS-3 Memory Card with Adapter", "Electronics"],
  ["Rexing M1S Monocular", "Sports", { description: "4K IR Night Vision Digital Monocular with 8x Zoom" }],
  ["UNice Deep Wave Malaysian Remy Hair 3 Bundles Deal", "Beauty"],
  ["Premium High-Stretch Ice Silk Sleep Bonnet for Braids", "Fashion"],
  ["Safe for Sensitive Ears Starlight Spark Cubic Zirconia Stud Earrings", "Fashion"],
  ["UNice Bubble Gum Pink Wash Bag Makeup Bag", "Beauty"],
  ["Electric Curling Iron Wand Fast Heating", "Beauty"],
  ["UNice 8 Pairs 3D False Eyelashes Cat Eye", "Beauty"],
  ["Lace Tint Pen for Seamless Natural Hairline", "Beauty"],
  ["UNice Skin Melt HD Lace Body Wave Human Hair Wig Camera Ready Styling", "Beauty"],
  ["Vitajuwel Via Heat Tea Strainer", "Home & Living"],
  ["Rexing Installation Service", "Automotive"],
  ["Patchology Rose Hydrating Under Eye Masks - 5Pair", "Beauty"],
  ["Biotherm Blue Peptides Eyes & Lips Contour Reshaper Eye Cream", "Beauty"],
  ["Covergirl Perfect Blend Eyeliner | Black Brown", "Beauty"],
  ["Le 9 De Givenchy Multi Finish Eyeshadows Palette", "Beauty"],
  // In-car baby monitors are rear-seat vehicle cameras, not desktop monitors.
  ["Rexing BC500 In-Car Baby Monitor HD 1080p", "Automotive"],
  ["Baby Sleep Sack Organic Cotton", "Babies"],
  ["Shiseido Sports Bb Broad Spectrum Spf 50+ Wetforce", "Beauty"],
  ["Super Pack Drop Shot Carat Pro Padel Racket", "Sports"],
  ["Jane Iredale Oval Blender Brush", "Beauty"],
  ["Etafor Portable Blender | Black", "Appliances"],
  ["Mac Love Me Liquid Lipcolour | Whatta Doll", "Beauty"],
  ["Lovery Dinosaur Egg Bath Bombs - Gift Toys With Dino Surprises Inside", "Beauty"],
  ["Kaloo Les Amis Eau D'ambiance Spray + Free Penguin Soft Toy", "Beauty"],
  ["Mac Kohl Power Eye Pencil | Feline", "Beauty"],
  ["R+Co Motorcycle Flexible Gel 5 Oz", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Sam Edelman Lavina Buckle Mule In Natural", "Fashion"],
  ["Charlotte Tilbury Luxury Palette | Pillow Talk Dreams", "Beauty"],
  ["Drowsy Pillow Scrunchie | Dusty Gold", "Fashion"],
  ["Nox Ml10 Pro Cup Silver By Miguel Lamperti 2027", "Sports", { advertiser: { name: "Padel Iberico ES" } }],
  ["Farmhouse Fresh Triple Shot Caramel Coffee Body Polish", "Beauty"],
  ["Cliganic Mosquito Repellent Patches", "Health & Wellness"],
  ["Aveda Botanical Kinetics Energizing Eye Creme", "Beauty"],
  ["Abelssoft FileCryptor 2025 | Daten verschlüsseln", "Office & Technology"],
  ["JetDrive 9 | Defragmentiert Deine Festplatte", "Office & Technology"],
  ["Mediatheken Downloader 2025 | Legal von ARD herunterladen", "Office & Technology"],
  ["Myova Myoplus Tablets 120Ct", "Health & Wellness"],
  ["UNice Pre Cut Lace Natural Black Water Wave Hair No Baby Hair", "Beauty"],
["Miracle Fruit Oil Miracle Fruit Seed Oil Treatment - 1.7Oz", "Beauty"],
  ["Naturemary Relaxing Blend Blooming Garden Escape Bath Teas", "Beauty"],
  ["Bougies La Francaise Scented Candle | Blue Garden", "Home & Living"],
  ["Jean Paul Gaultier Le Beau Paradise Garden Eau De Perfum", "Beauty"],
  ["Olivia Garden Ceramic Ion Thermal Hairbrush", "Beauty"],
  ["Cliganic Organic Rosehip Seed Oil", "Beauty"],
  ["L'erbolario Eye Contour Cream With Camelia And Grape Seed", "Beauty"],
  ["Chi Luxury Black Seed Oil Intense Repair Hot Oil Treatment", "Beauty"],
  ["Chi Deep Brilliance Finish Flexible Hold Spray", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Klara Native Mountain Pepperleaf Exfoliant", "Beauty"],
  ["Cannuka Cbd Calming Eye Balm", "Beauty"],
  ["Tarte Maracuja Tinted Hydrator Honey Shade", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["UNice Honey Blonde Highlighted Body Wave Hair Bundles", "Beauty"],
  ["4on Totalgrip Paste 50 Ml Overgrips", "Sports", { advertiser: { name: "Padel Iberico ES" } }],
  ["Patchology Lip Service Gloss-To-Balm Treatment", "Beauty"],
  ["Farmhouse Fresh Honey Lavender Fine Sea Salt Body Scrub", "Beauty"],
  ["Matrix Food For Soft Rich Hydrating Treatment Mask", "Beauty"],
  ["Palmers Hair Food Formula", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["NuFace Trinity Pro Facial Toning Kit", "Beauty"],
  ["Glamnetic Handheld UV LED Lamp", "Beauty"],
  ["Givenchy Black T-Shirt Photographic Negative Cotton - S", "Fashion", { advertiser: { name: "eCosmetics.com" } }],
  ["Givenchy Black Hoodie Photographic Negative Fleece", "Fashion", { advertiser: { name: "eCosmetics.com" } }],
  ["Pavise UV Camera", "Beauty"],
  ["Trailer Wiring Harness", "Automotive"],
  ["Rexing 48A Tesla Extension Cord", "Automotive"],
  ["Rexing J1772 32A Extension Cable", "Automotive"],
  ["Rexing NACS to CCS Adapter for EVs", "Automotive"],
  ["Innisfree Special Care Mask-Foot", "Beauty"],
  ["Cool Water Game - Davidoff Desodorante 75 ml", "Beauty"],
  ["Millefiori Icon Classic Car Air Freshener", "Automotive"],
  ["Voluspa 3 Wick Decorative Tin Candle | Gardenia Colonia 12Oz", "Home & Living"],
  ["Acqua Di Parma Luce Di Colonia Diffuser - 6Oz", "Home & Living"],
  ["Brocchi Travel Toiletry Bag | Black", "Fashion"],
  ["Bebe Silver Body Mist 8.4Oz", "Beauty"],
  ["Brocchi Foldable Dual-Power Mini Travel Dryer", "Beauty"],
  ["Digital air fryer 6 quart", "Appliances"],
  ["Ceramic table lamp for living room", "Home & Living"],
  ["Goomee The Markless Hair Loop Set | Holiday Edition", "Fashion"],
  ["Free People Next Vacation Top In - Xl | Ivory Combo", "Fashion"],
  ["Organic Cotton Drawstring Comfy Jogger Lightning Pants - Shell - 6-9 Months", "Babies", { advertiser: { name: "Kaiya Baby" } }],
  ["Organic Cotton Drawstring Comfy Jogger Lightning Pants - Khaki - Newborn", "Babies", { advertiser: { name: "Kaiya Baby" } }],
  ["Smashbox Camera-Ready Party Favors Gift Set Gift Set 3Pc", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Valmont V-Lift Eye Anti-Wrinkle Eye Contour Cream", "Beauty"],
  ["Mustela Vitamin Barrier Cream For Baby", "Babies"],
  ["Pod Organics Vitamin C Baby Wash", "Babies"],
  ["Sun Bum After Sun Cool Down Lotion", "Beauty"],
  ["Inopro Advanced Teeth Whitening Strips", "Beauty"],
  ["Vorsorge Paket 2026 Umfangreicher Ratgeber Dokumente", "Books & Media"],
  ["Abelssoft StartupStar 2025", "Office & Technology", { advertiser: { name: "Abelssoft Int" } }],
  ["Abelssoft Undeleter 2025", "Office & Technology", { advertiser: { name: "Abelssoft Int" } }],
  ["Abelssoft WashAndGo 24", "Office & Technology", { advertiser: { name: "Abelssoft Int" } }],
  ["UNice Pre Cut Lace Natural Black Water Wave Curly Drawstring No Baby Hair", "Beauty"],
  ["Le Specs Air Heart Cat-Eye Sunglasses", "Fashion"],
["Rexing CPW-1 Wireless Apple CarPlay Adapter", "Automotive"],
  ["Rexing Smart Hardwire Kit with 360 Motion Detection", "Automotive"],
  ["UNice Hair 3pcs/pack Peruvian Virgin Hair Loose Wave", "Beauty"],
  ["UNice Sport-Friendly Glueless Curly Wig", "Beauty"],
  ["Chi Tea Tree Oil Travel Kit", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Clinique Travel Size Take The Day Off Cleansing Balm", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Style And Grace Travel Cup Gift Bath And Body Gift Sets", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Joe's Jeans The Hi Honey Skinny Ankle Jeans In Divine", "Fashion"],
  ["Women's Drawstring Jogger Pants", "Fashion"],
  ["Lovery Almond Milk And Honey Body Butter", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Savannah Bee Company Whipped Honey Gift Set", "Food & Grocery"],
  ["Vacation Arizona Lip Balms 3Pc", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Nuda Self Tan Travel Kit", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Teaology Yoga Care Radiance Butter Shower Scrub", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Chrome By Azzaro And Versace Pour Homme By Versace - Default Title", "Beauty", { advertiser: { name: "Perfumania.com" } }],
  ["OSULLOC Camellia Forest Tea (20 count)", "Food & Grocery", { advertiser: { name: "Amore Mall" } }],
  ["FRP Moto Sahara 40 40cc Kids ATV for Ages 6+ — Dual Disc Brakes - Green / Max", "Automotive", { advertiser: { name: "FRP Moto Affiliate" } }],
  ["RotoSound Roto R11-54 whites 11-54 struny elektryk", "Musical Instruments & Studio", { advertiser: { name: "Allegro.pl" } }],
  ["Zima Winter- mała harmonijka", "Musical Instruments & Studio", { advertiser: { name: "Allegro.pl" } }],
  ["Tamiya Extra Thin Quick Setting 87182 Klej 40ml", "Arts, Crafts & Sewing", { advertiser: { name: "Allegro.pl" } }],
  ["Dmuchawa akumulatorowa 54V DeWALT DCMBA572N Body", "Garden", { advertiser: { name: "Allegro.pl" } }],
  ["Tabletki czyszczące do ekspresów Siemens TZ80001B Oryginalne", "Appliances", { advertiser: { name: "Allegro.pl" } }],
  ["Ładowarka słoneczna telefonu panel słoneczny 42W", "Energy, Solar & Electric Mobility", { advertiser: { name: "Allegro.pl" } }],
  ["Mediseptol H naturalny płyn do dezynfekcji 5 L", "Health & Wellness", { advertiser: { name: "Allegro.pl" } }],
  ["Podbierak Jaxon Safe Extra Strong teleskop aluminium długość 1,90m", "Sports", { advertiser: { name: "Allegro.pl" } }],
  ["3x Główka jigowa Dragon X-fine 1,5g hak 01", "Sports", { advertiser: { name: "Allegro.pl" } }],
  ["PG Sox Skarpety Antypoślizgowe Niebieskie r. 37-41", "Fashion", { advertiser: { name: "Allegro.pl" } }],
  ["Złoty Pierścionek Zaręczynowy 585 z Cyrkonią r.12", "Fashion", { advertiser: { name: "Allegro.pl" } }],
  ["Protective Neck Gaiter", "Fashion", { advertiser: { name: "FRP Moto Affiliate" } }],
  ["Vitajuwel Via Heat Tea Strainer", "Home & Living"],
  ["Divine Youth Oil by L'Occitane for Unisex", "Beauty", { advertiser: { name: "L'Occitane" } }],
  ["Clinique Smart Custom-Repair Eye Treatment", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Instant Firmx Temporary Face Tightener Cream", "Beauty", { advertiser: { name: "eCosmetics.com" } }],
  ["Rexing Hard Travel Case Replacement", "Automotive"],
  ["Millefiori Icon Classic Car Air Freshener", "Automotive"],

  ["Koszyk zanetowy do dalekich rzutow 40g, rakieta", "Sports"],
  ["Abba: The Visitors (CD)", "Books & Media"],
  ["Igly polplaskie Schmetz 130/705H Suk jersey 5x70", "Arts, Crafts & Sewing"],
  ["Spokey Koszulka do biegania termiczna Becool 60", "Sports"],
  ["Promethea Tom 3 Alan Moore Nowy folia", "Books & Media"],
  ["Steppenwolf Live 1970 LP", "Books & Media"],
  ["Skaj Derma Eko-skora Dolaro kolor jasny bez 1 Mb", "Arts, Crafts & Sewing"],
  ["Krotkie Spodenki Spodnie Bojowki Wojskowe Helikon Bdu Szorty Olive", "Fashion"],
  ["Zestaw akcesoriow krawieckich do szycia komplet 10 szt", "Arts, Crafts & Sewing"],
  ["Safari obrazki maluszka", "Books & Media", { description: "EAN 9788381810340. Autor: Miroslawa Kwiecinska. Wydawnictwo AWM. Strony: 12. Oprawa twarda." }],
  ["Czepki Medyczne Czepek Z Wlokniny 100SZT Biale", "Industrial & Scientific"],
  ["Piramida edukacyjna. Literki ksiazeczka.", "Toys & Games"],
  ["Zoom A1X Four Multiefekt Instrumentalny", "Musical Instruments & Studio"],
  ["Primera Mild and Perfect Pore Peeling Pads 60ea", "Beauty"],
  ["Rebel Gra Na Skrzydlach Ptaki Oceanii Pl dodatek", "Toys & Games"],
  ["INNISFREE Collagen Green Tea Ceramide Bounce Cream 50ML", "Beauty"],
  ["Liberon Lakier Pozlacajacy Stare Zloto 0,03L", "Tools & DIY"],
  ["Pluszowa pszczola Billy", "Toys & Games"],
  ["Studzienka wodomierzowa ST1 DN400", "Tools & DIY"],
  ["Zakladka Do Ksiazki Dla Dzieci Zwierzatka", "Books & Media"],
  ["Kola kolo Rusztowanie Rusztowania 4 SZT 900 Kg", "Industrial & Scientific"],
  ["Zestaw Alarmowy NeoGSM-IP-64 WiFi App Gsm Dotykowy", "Security & Safety"],
  ["Maska Maseczka Jednorazowa Ochronna 3W 100 Szt", "Industrial & Scientific"],
  ["Mieszanka z macierzanka i hyzopem proszek 40g Bio", "Food & Grocery"],
  ["Fusima karneol kula 4 mm 30 szt", "Arts, Crafts & Sewing"],
  ["Otwieracz Stalowy Do Butelek Zodiak Koziorozec", "Home & Living"],
  ["Rebel Gra edukacyjna Alfabet Abc BrainBox", "Toys & Games"],
  ["Galmet Bojler Tower 300L Sgw(s) 26-308000N", "Appliances"],
  ["Suwmiarka Trojpunktowa Limit 4-45mm 23940109", "Industrial & Scientific"],
  ["Aculief Akupresura Lagodzi napiecie stres 3 Szt", "Health & Wellness"],
  ["Oczy 3D Orange fluo do woblerów 3 mm", "Sports", { advertiser: { name: "Allegro.pl" } }],
  ["Rico LaVoz RJC10HD stroik do saksofonu altowego", "Musical Instruments & Studio", { advertiser: { name: "Allegro.pl" } }],
  ["Gra karciana Uno rodzinna Mattel", "Toys & Games", { advertiser: { name: "Allegro.pl" } }],
  ["Mtg Together Forever Rare", "Toys & Games", { advertiser: { name: "Allegro.pl" } }],
  ["FlatOut 2 Pc klucz Steam", "Gaming", { advertiser: { name: "Allegro.pl" } }],
  ["Męska Czapka Zimowa Under Armour", "Fashion", { advertiser: { name: "Allegro.pl" } }],
  ["Pilarka Łańcuchowa Akumulator Makita DUC353 2x 6Ah", "Tools & DIY", { advertiser: { name: "Allegro.pl" } }],
  ["DeWalt DCK2060D2T wkrętarka DCD778 DCF787", "Tools & DIY", { advertiser: { name: "Allegro.pl" } }],
  ["Sznurek Bawełniany Makrama 5mm 100m", "Arts, Crafts & Sewing", { advertiser: { name: "Allegro.pl" } }],
  ["Główki Do Szczoteczek Teesa Sonic Black Medium", "Health & Wellness", { advertiser: { name: "Allegro.pl" } }],
  ["Płyn Do Soczewek Acuvue Revitalens 360 ml", "Health & Wellness", { advertiser: { name: "Allegro.pl" } }],
  ["Gaudi encyklopedia sztuki Arkady", "Books & Media", { advertiser: { name: "Allegro.pl" } }],
  ["Wujek Sknerus Donald Ostatni Z Klanu Tom 4", "Books & Media", { advertiser: { name: "Allegro.pl" } }],
  ["Kordonek Ariadna Aria 5 120x2 425m kolor 361", "Arts, Crafts & Sewing", { advertiser: { name: "Allegro.pl" } }],
  ["Single jersey Syrenka i konik morski", "Arts, Crafts & Sewing", { advertiser: { name: "Allegro.pl" } }],
  ["Oczka metalowe kaletnicze 10 mm 10 sztuk Czarne", "Arts, Crafts & Sewing", { advertiser: { name: "Allegro.pl" } }],
  ["Candica Świece do świecowania uszu Hopi 5 par", "Health & Wellness", { advertiser: { name: "Allegro.pl" } }],
  ["Gry na Pc- Edu Kids 16 gier edukacyjnych", "Gaming", { advertiser: { name: "Allegro.pl" } }],
  ["Knog lampka przód Plus czarna Usb", "Sports", { advertiser: { name: "Allegro.pl" } }],
  ["Wyświetlacz LCD 4x20 20x4 Big HD44780", "Electronics", { advertiser: { name: "Allegro.pl" } }],
  ["100x Bateria Vinnic L1154 LR44 AG13", "Electronics", { advertiser: { name: "Allegro.pl" } }],
  ["Haczyki jigowe Mustad 32775-NI Long", "Sports", { advertiser: { name: "Allegro.pl" } }],
  ["Vandoren CR504 Stroik do klarnetu", "Musical Instruments & Studio", { advertiser: { name: "Allegro.pl" } }],
  ["Rockboard Flat 140 Gold kabel 140cm", "Musical Instruments & Studio", { advertiser: { name: "Allegro.pl" } }],
  ["Ak Interactive 2042 Dark Rust Pigment", "Arts, Crafts & Sewing", { advertiser: { name: "Allegro.pl" } }],
  ["A9399 Model samochodu do sklejania Corvette 78", "Toys & Games", { advertiser: { name: "Allegro.pl" } }],
  ["Worki Syntetyczne do Karcher WD2", "Home & Living", { advertiser: { name: "Allegro.pl" } }],
  ["Makita Odkurzacz VC4210M 1200W Autoclean", "Tools & DIY", { advertiser: { name: "Allegro.pl" } }],
  ["Notes format A5 okładka z ekoskóry", "Office & Technology", { advertiser: { name: "Allegro.pl" } }],
  ["Malina liść maliny rozdrobniony 500g", "Food & Grocery", { advertiser: { name: "Allegro.pl" } }],
  ["Karykatury Chrześcijaństwa M Dziewiecki", "Books & Media", { advertiser: { name: "Allegro.pl" } }],
  ["TensorFlow. 13 practical projects", "Books & Media", { advertiser: { name: "Allegro.pl" } }],
  ["American Beauty (DVD)", "Books & Media", { advertiser: { name: "Allegro.pl" } }],
  ["Recepta na sukces w biznesie beauty Klaudia Krab", "Books & Media", { advertiser: { name: "Allegro.pl" } }],
  ["Rohto Mentholatum Pro Eye Drops For Computer User 15ml", "Health & Wellness"],
  ["issa™ 4 plus Lavender", "Health & Wellness"],
  ["Beauty Formulas Pasta Sensitive Gentle Whitening", "Health & Wellness"],
  ["Nakamichi Velcro tie for organizing 5m cables", "Office & Technology"],
  ["ISSA Hybrid Replacement Brush Head Cobalt Blue", "Health & Wellness"],
  ["ISSA mini 3 Wild Strawberry Sonic Electric Toothbrush", "Health & Wellness"],
  ["PEACH 2 Peach Hair Removal Device", "Health & Wellness"],
  ["Beauty Formulas Active Oral Care Dental Floss Mint Waxed", "Health & Wellness"],
  ["TV Series Tarot Card Deck", "Toys & Games"],
  ["Abelssoft File Organizer 2025 Organize your computer", "Office & Technology"],
  ["Rexing 4-Port Tesla Docking Station", "Automotive"],
  ["Portable TV for the Kitchen 14 USB HDMI Antenna", "TVs & Home Cinema"],
  ["Konner & Sohnen KS 3000 3000 W Petrol Generator", "Energy, Solar & Electric Mobility"],
  ["Electronic Kitchen Scale Glass GlasScale Precise Touch", "Appliances"],
  ["eufy FamiLock S3 Max", "Security & Safety"],
  ["eufy Permanent Outdoor Lights E22 150ft", "Home & Living"],
  ["Satel Alarm Wireless System Perfecta 16 LTE", "Security & Safety"],
  ["Lampa camping Ledlenser ML6 Connect WL Bluetooth", "Sports"],
  ["HP 653 Black Ink 5 ml 3YM75AE", "Office & Technology"],
  ["Pioneer MVH-S120UB Radio samochodowe MP3 Flac", "Automotive"],
  ["Anker Soundcore Work Typeless AI Note Taker Voice Dictation", "Office & Technology"],
  ["Nutrafol Defense DHT Support Nutraceutical 60Ct", "Health & Wellness"],
  ["ISSA Hybrid Replacement Brush Head Cobalt Blue", "Health & Wellness"],
  ["PEACH 2 Peach Hair Removal Device", "Health & Wellness"],
  ["FAQ Ritual Jar", "Beauty"],
  ["CNP Laboratory Derma Answer Active Boost PDRN Ampule", "Beauty"],
  ["Skin1004 Madagascar Centella PDRN 1.5 Cream", "Beauty"],
  ["Czarnohora Red M Troll Mapy Wig", "Books & Media"],
  ["Braided bobbin cord 3mm 100m Rose gold", "Arts, Crafts & Sewing"],
  ["Wielka Kolekcja Komiksow Marvela 142 Thor", "Books & Media"],
  ["Olejek zapachowy Zapach Swiat Boze Narodzenie", "Home & Living"],
  ["8 gwiazdek Naszywka Termo Haftowana 100x35mm", "Fashion"],
  ["Naklejki Piankowe serca 120 sztuk", "Arts, Crafts & Sewing"],
  ["D Addario EJ43 Pro-Arte miekki naciag", "Musical Instruments & Studio"],
  ["Szczoteczka soniczna dla dzieci Smilesonic Kids", "Health & Wellness"],
  ["Opowiesc o poczatku Wielka historia wszystkiego", "Books & Media"],
  ["Olympia HQE-1052 struny elektryczne 10-52", "Musical Instruments & Studio"],
  ["Zeamsone Hundred Bands wersja podstawowa", "Books & Media"],
  ["Medyczny Pulsoksymetr Pulsometr Oximeter Napalcowy", "Health & Wellness"],
  ["Spro Power Spod Kolowrotek", "Sports"],
  ["Cerkoderm 5 Regenerujacy krem do twarzy", "Beauty"],
  ["Buty Do Tanca Taneczne Szampanskie Zdobione 6cm", "Fashion"],
  ["Szczotka do czyszczenia Super-B do lancucha i wolnobiegu", "Sports"],
  ["M-Tac Naszywka Taktyczna Rzep PVC Valknut Laser Cut", "Sports"],
  ["Krazek Podstawka na nozke wiolonczelowa", "Musical Instruments & Studio"],
  ["Hugo Duze Scinki Koncowki MIX 0,5 Kg Tkanina Obiciowa", "Arts, Crafts & Sewing"],
  ["Dziurkacz Ozdobny Kwiat duzy", "Arts, Crafts & Sewing"],
  ["AK Interactive 024 Dark Streaking Grime", "Arts, Crafts & Sewing"],
  ["Szczoteczka wybielajaca ze srebrem WhiteWash Ag", "Health & Wellness"],
  ["Oczka metalowe z podkladka 8 14 5 mm 100 sztuk", "Arts, Crafts & Sewing"],
  ["Lek ks Arkadiusz Pasnik", "Books & Media"],
  ["Split shungite Original 150 g Water Filter", "Home & Living"],
  ["#mom Maria Natalia Tymanska", "Books & Media"],
  ["Warzywniak Forgotten flavors Tomasz Purol", "Books & Media"],
  ["Reebok Reversible CrossFit Top Bra size XS", "Fashion"],
  ["Duze Nozyczki Krawieckie Tytanowe Do Tkanin", "Arts, Crafts & Sewing"],
  ["Sznurek makrama Bobbiny 3mm 3PLY skrecany", "Arts, Crafts & Sewing"],
  ["Klamerki drewniane 47mm 12 szt", "Home & Living"],
  ["Wykrojnik Dies Saksofon Z Nutkami", "Arts, Crafts & Sewing"],
  ["Sanitas Poduszka elektryczna 100 W 40x30 cm SHK43", "Health & Wellness"],
  ["Spray do czyszczenia i dezynfekcji aparatu 125ml", "Health & Wellness"],
  ["Igly do grubego haftu John James 2 szt", "Arts, Crafts & Sewing"],
  ["Opracowanie Streszczenie Zeszyt 4 Iliada Homera", "Books & Media"],
  ["Fabryka Jutra Szymon Holownia", "Books & Media"],
  ["A9402 Model samochodu do sklejania Citroen 2 CV", "Toys & Games"],
  ["Pikmin 3 Deluxe Switch", "Gaming"],
  ["Srut Jsb Exact Jumbo do wiatrówek 5,52 250szt", "Sports"],
  ["Stanowisko Karpiowe Tri Pod Anaconda X-Covery Pod", "Sports"],
  ["Danfoss AMB162 120/90 Actuator 082H0223", "Tools & DIY"],
  ["Peja Slums Attack Remisja CD", "Books & Media"],
  ["Akumulator Bateria LiPo 7,4v 2600mAh Airsoft", "Sports"],
  ["Evans E14ER15 E-ring Drum Dampener", "Musical Instruments & Studio"],
  ["Laser krzyzowy 3x360 Leica Lino L6Rs", "Tools & DIY"],
  ["Vandoren SR204 Stroik do Sax Sopran", "Musical Instruments & Studio"],
  ["D Addario EXP115 Struny Elektryczne 11-49", "Musical Instruments & Studio"],
  ["Felt wipers for 5.5 mm .22 inch air gun barrel 100 pcs", "Sports"],
  ["Elastic Rope Expander Rubber for Tarpaulins Fixing Red 5mm 5m", "Tools & DIY"],
  ["I m on fire for you Abbi Glines", "Books & Media"],
  ["Sticky Notes Bookmarks Star Wars Japanese", "Office & Technology"],
  ["BO-09 Open ear hooks with a ball Silver pr. 925", "Fashion"],
  ["Disposable non-woven caps Clip 100 pcs", "Industrial & Scientific"],
  ["Central unit 230V PCB Radio Q60S/R Proteco", "Security & Safety"],
  ["Tactical LED Flashlight Powerful Rechargeable USB Zoom", "Sports"],
  ["Assassins Creed Valhalla PC Droga Berserka DLC", "Gaming"],
  ["Horse Warming Ointment Forte Herbamedicus 250ml", "Pets"],
  ["Sewing Set Needles Threads Case 126 pcs", "Arts, Crafts & Sewing"],
  ["Erko PR 33-Z5 Set of universal hand press and dies", "Industrial & Scientific"],
  ["Rico Plasticover Clarinet Reed 2.0", "Musical Instruments & Studio"],
  ["Obturator a pink cover placed on glasses", "Health & Wellness"],
  ["Donguralesko Latajace Ryby CD", "Books & Media"],
  ["Adler AD 7427 Electric Hot Water Bottle", "Health & Wellness"],
  ["Plozy hokejowe Croxer Optima Exima Black", "Sports"],
  ["Undercarp Stopery plywajaca kukurydza mix", "Sports"],
  ["Rozdzielacz Capricorn do podlogowki 7 obwodow", "Tools & DIY"],
  ["Zasilacz Do Cisnieniomierzy Omron M2 M3 M4 M6 M7", "Health & Wellness"],
  ["Rakieta tenisowa dla dzieci Babolat Pure Drive 25 Junior", "Sports"],
  ["Set of 9 Christmas wafer prayer home blessing picture", "Food & Grocery"],
  ["Blok Akwarelowy Canson XL na spirali A5 300g", "Arts, Crafts & Sewing"],
  ["BBB BBO-85 BottomFit 24mm MTB Bottom Bracket", "Sports"],
  ["Olejek zapachowy 12ml Tiramisu Naturalne Aromaty", "Home & Living"],
  ["Koszyk druciany okragly otwarty Wirek 150g", "Sports"],
  ["Welna czesankowa do filcowania filc 25g", "Arts, Crafts & Sewing"],
  ["Koszula Meska Defender MK2 Tropical Helikon", "Fashion"],
  ["Kabina Prysznicowa Skladana 90X90 Rea Molier Double", "Home & Living"],
  ["Uno Flip", "Toys & Games"],
  ["Spawarka Migomat Magnum MIG 330W MMA", "Industrial & Scientific"],
  ["Karcher HDS 8/18-4 C Hot Water Steam Washer", "Tools & DIY"],
  ["Astron Evening Primrose 1kg Seeds", "Garden"],
  ["Astron Milk Thistle 1kg Seeds", "Health & Wellness"],
  ["Ep Double Wooden Agogo Guiro With Stick", "Musical Instruments & Studio"],
  ["Kellys Pacific Lime Nylon Water Bottle Basket", "Sports"],
  ["Jordan Expand Fresh Dental Floss 25 Meters", "Health & Wellness"],
  ["Chinese Acupuncture Rubber Cupping Cups", "Health & Wellness"],
  ["Cutting Edge 3ed Pre-Intermediate Exercises", "Books & Media"],
  ["Hot Glue Stick 7 mm 6 pcs Brewis Aliga", "Arts, Crafts & Sewing"],
  ["Shower cabin folding 90x90", "Home & Living"],
  ["Kangaroo Charades Game For Kids", "Toys & Games"],
  ["Okuma Rtx-II 3000 FD Limited Series Reel", "Sports"],
  ["Fiskars Office Paper Scissors 17 CM", "Arts, Crafts & Sewing"],
  ["Yamaha PA-130B PA130A PA-130 Power Supply", "Musical Instruments & Studio"],

];

for (const [title, expected, options = {}] of cases) {
  const merchant = options.advertiser || advertiser;
  assert.equal(
    categoryFor(merchant, {
      title,
      ...(options.description ? { description: options.description } : {}),
      ...(options.category ? { category: options.category } : {})
    }),
    expected,
    title
  );
}

assert.equal(categoryFor({ name: "Travel Store", parentCategory: "Travel" }, {
  title: "Toy Story Eau de Parfum",
  category: "Travel",
  sourceCategory: "Travel"
}), "Beauty");
assert.equal(categoryFor({ name: "Beauty Store" }, {
  title: "Ceramic Coffee Mug",
  category: "Beauty",
  sourceCategory: "Beauty"
}), "Home & Living");
assert.equal(categoryFor({ name: "General Retailer" }, {
  title: "Unbranded Item 123",
  category: "Beauty & Personal Care"
}), "Other");
assert.equal(categoryFor({ name: "General Retailer" }, {
  title: "Unbranded Item 123",
  category: "Beauty & Personal Care",
  sourceCategory: "Electronics"
}), "Electronics");
assert.equal(categoryFor({ name: "Model Retailer" }, { title: "Maisto 1:24 Ferrari F40 Diecast Model Car" }), "Toys & Games");
assert.equal(categoryFor({ name: "Shoe Retailer" }, { title: "Women's Ballet Flats Shoes" }), "Fashion");
assert.equal(categoryFor({ name: "eCosmetics.com" }, {
  title: "Be. Professional 1.25 Repairing Argan Oil Vapor Iron With Thermolon Technology Flat Iron",
  sourceCategory: "Toys & Games"
}), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, {
  title: "Alpha Audio kabel instrumentalny 1,5m",
  sourceCategory: "Toys & Games"
}), "Musical Instruments & Studio");
assert.equal(categoryFor({ name: "The Fragrance Outlet" }, {
  title: "Jaguar Vision Sport - 3.4 oz.",
  sourceCategory: "Sports"
}), "Beauty");
assert.equal(categoryFor({ name: "eCosmetics.com" }, {
  title: "Vitajuwel Decanter Era Set - Fitness",
  sourceCategory: "Sports"
}), "Home & Living");
assert.equal(categoryFor({ name: "Dream Pairs Shoes" }, {
  title: "DREAM PAIRS Classic Chelsea Ankle Booties",
  sourceCategory: "Travel"
}), "Fashion");
assert.equal(categoryFor({ name: "Allegro.pl" }, {
  title: "Plecionka Dragon R'n's 8X Invisible 0,12mm/150m",
  sourceCategory: "Other"
}), "Sports");
assert.equal(categoryFor({ name: "Allegro.pl" }, {
  title: "Włóczka Nako Bebe akryl premium 50g",
  sourceCategory: "Babies"
}), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Allegro.pl" }, {
  title: "Rexing Tesla to J1772 Charging Adapter",
  sourceCategory: "Electronics"
}), "Automotive");
assert.equal(categoryFor({ name: "Abelssoft Int" }, {
  title: "mp3 schneiden 2025 | Dein einfaches Musikschnitt-Programm",
  sourceCategory: "Electronics"
}), "Office & Technology");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Alfaparf Milano Evolution Of The Hair Color | 1.11 - Blue Black 2.05Oz", sourceCategory: "Toys & Games" }), "Beauty");
assert.equal(categoryFor({ name: "Perfumania.com" }, { title: "I Peel The Signature Facelift Gel Peel Technology", sourceCategory: "Health & Wellness" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Akumulator Bateria Tablet 7''-9'' 3500mAh", sourceCategory: "Health & Wellness" }), "Electronics");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Naturalny olejek eteryczny 12ml Drzewo Sandałowe", sourceCategory: "Other" }), "Health & Wellness");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Valentino By Mario Valentino Men's Milo 1.5 Logo Leather Belt", sourceCategory: "Toys & Games" }), "Fashion");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Drewniany model statku Western 1:130 Diy", sourceCategory: "Toys & Games" }), "Toys & Games");
assert.equal(categoryFor({ name: "Abelssoft Int" }, { title: "Abelssoft AntiLogger 2025", sourceCategory: "Electronics" }), "Office & Technology");
assert.equal(categoryFor({ name: "Creality" }, { title: "Aeriscape – Baskets imprimées en 3D - Black / 35", sourceCategory: "Industrial & Scientific" }), "Fashion");
assert.equal(categoryFor({ name: "Creality" }, { title: "Guardian Orbit – Chaussures pour enfants imprimées en 3D - Orange / 33", sourceCategory: "Industrial & Scientific" }), "Fashion");
assert.equal(categoryFor({ name: "Dream Pairs, Bruno Marc, Nortiv 8 & Allswift Shoes" }, { title: "BRUNO MARC Men s Cotton Crew Athletic Dress Socks", sourceCategory: "Sports" }), "Fashion");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Omegaregen Sport Cytryna 250 ml", sourceCategory: "Sports" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Myova Myoplus Tablets 120Ct", sourceCategory: "Health & Wellness" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Płytka przedsionkowa silikonowa Muppy duża", sourceCategory: "Health & Wellness" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing H3 Electronic Animal Caller Trail Cam 2.7K Video + 20MP Photo", sourceCategory: "Electronics" }), "Sports");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing M1S Monocular", sourceCategory: "Electronics" }), "Sports");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing CPW-1 Wireless Apple CarPlay Adapter", sourceCategory: "Electronics" }), "Automotive");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Oakley Flak 2.0 Xl Sports Men's Sunglasses - Oo9188-B559", sourceCategory: "Fashion" }), "Sports");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Innersense Mini Travel Color Trio Set For Medium Color-Treated Hair 3Pc", sourceCategory: "Travel" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Seyssso Baby Penguin 2 końcówki dla dzieci 0-18m", sourceCategory: "Other" }), "Babies");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Hikvision DS-KD8003-IME1(B)/EU Video Intercom Module", sourceCategory: "Electronics" }), "Security & Safety");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Funko Pop Tv Umbrella Academy Hazel w/mask 937", sourceCategory: "Electronics" }), "Toys & Games");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Prima Soloist 1/4 skrzypce zestaw Białe", sourceCategory: "Toys & Games" }), "Musical Instruments & Studio");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Księżniczka i Książę. Gotowi do snu.", sourceCategory: "Books & Media" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Baby Driver dvd", sourceCategory: "Babies" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Wax Kolagenowa Odżywka Włosy Zniszczone 200ml", sourceCategory: "Pets" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Motul 8100 X-Clean Efe C2/C3 5W30 5L 505.01", sourceCategory: "Pets" }), "Automotive");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Uchwyt na tablet dla Dji Mini 2 i Air 2 Druk 3D", sourceCategory: "Health & Wellness" }), "Electronics");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Włóczka Himalaya Medical Baby turkus 79246", sourceCategory: "Health & Wellness" }), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Cliganic Mosquito Repellent Patches - Solid 90Ct", sourceCategory: "Health & Wellness" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Blissy Silk Scrunchie Pack - Regular - Red/white/blue", sourceCategory: "Fashion" }), "Fashion");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Pride And Prejudice Jane Austen", sourceCategory: "Other" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "How to set up an online store? Krzysztof Bartnik", sourceCategory: "Other" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Maria Konopnicka Dzieciom", sourceCategory: "Other" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Karty Piotruś Kraina Lodu 2 Trefl 08483", sourceCategory: "Other" }), "Toys & Games");
assert.equal(categoryFor({ name: "Amore Mall" }, { title: "AESTURA Atobarrier 365 Hydro Soothing Cream 60ml", sourceCategory: "Other" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Yango Berberyna Premium 90 Kapsułek", sourceCategory: "Other" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Manns Ripper 45mm Przeźr. żół. sreb. br. czar.grzb", sourceCategory: "Other" }), "Sports");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Zestaw automatyki do bramy Nice Hopp 3xPILOT Lampa", sourceCategory: "Other" }), "Home & Living");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Nostradamus: The Last Prophecy Steam Key Klucz Kod", sourceCategory: "Other" }), "Gaming");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Breloczek karabińczyk głowa konia zielony", sourceCategory: "Other" }), "Fashion");
assert.equal(categoryFor({ name: "Amore Mall" }, { title: "[1+1] ETUDE Sunprise Mild Watery Light Duo Set", sourceCategory: "Toys & Games" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Notatnik Passion Journal Baby Moleskine L", sourceCategory: "Babies" }), "Office & Technology");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Fwee Blurry Pudding Pot Pk01 Baby Soft Pink", sourceCategory: "Babies" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Topeak Modula Cage XL Koszyk na butelki 1,5L Pet", sourceCategory: "Pets" }), "Sports");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Bioliq 35+ zestaw 3 kremów do cery mieszanej", sourceCategory: "Pets" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Elgydium Junior Płyn Do Płukania Dla Dzieci 500ml", sourceCategory: "Food & Grocery" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Szczoteczka Do Zębów Z Bioplastiku Włosie Miękkie", sourceCategory: "Food & Grocery" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Littlest Pet Shop Książka do wyklejania Kd", sourceCategory: "Pets" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Pilot do Tv Thomson RC802N Smart Netflix", sourceCategory: "Electronics" }), "Electronics");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Uchwyt Na Tablet Telefon Do Dji Phantom 2 3 Se", sourceCategory: "Health & Wellness" }), "Electronics");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Sznurek do makramy bawełniany denim 2mm 60m", sourceCategory: "Fashion" }), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Zestaw koralików do robienia bransoletek DIY", sourceCategory: "Tools & DIY" }), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Sonor HS 2000 S Drum Hardware Stand Set", sourceCategory: "Tools & DIY" }), "Musical Instruments & Studio");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Iggy Pop TV Eye 1977 Live CD Nowa", sourceCategory: "Electronics" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Wykrywacz Xp Orx Rc Hf 9,5x5 DD 13-81kHz", sourceCategory: "Fashion" }), "Sports");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Ibanez DCS50D-PBD Pale Blue Denim pasek do gitary", sourceCategory: "Fashion" }), "Musical Instruments & Studio");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Kieszeń Taktyczna Zrzutowa Zasobnik Helikon Competition Utility Pouch Olive", sourceCategory: "Fashion" }), "Sports");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Pudełko Niespodzianka Exploding Box Diy Album", sourceCategory: "Tools & DIY" }), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Drucik aluminiowy Złoty drut 1,2mm 5m Diy", sourceCategory: "Tools & DIY" }), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Kreatywny zestaw Koralików Diy do Bransoletek", sourceCategory: "Tools & DIY" }), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing Type-C GPS Logger Add-On for Type-C Charger", sourceCategory: "Electronics" }), "Automotive");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing Type-C Smart Hardwire Kit with GPS for R4", sourceCategory: "Electronics" }), "Automotive");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Crickle Daisy Bloom Baby Bloom Powder Brush Lavender Scent", sourceCategory: "Babies" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Słoik 100ML Pet Z Nakrętką Aluminiową Słoiczek Pudełko", sourceCategory: "Pets" }), "Home & Living");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Secret Life of Pets 3D Game Snakes and Ladders Gra", sourceCategory: "Pets" }), "Toys & Games");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Pellet 2mm Truskawka 1kg Method Feeder Optimal Baits", sourceCategory: "Food & Grocery" }), "Sports");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Etafor Plus Massage Gun", sourceCategory: "Sports" }), "Health & Wellness");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Shone 001-002 - White - Eu28", sourceCategory: "Sports" }), "Fashion");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Jigapix Pets Nowa !", sourceCategory: "Pets" }), "Toys & Games");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Butelka Pet 200ml z dozownikiem czarnym", sourceCategory: "Pets" }), "Home & Living");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Color Wow Root Cover Up | Medium Brown 0.07Oz", sourceCategory: "Fashion" }), "Beauty");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Marella Sport Sonale Knitted Coat-Jacket In | Blue Jeans", sourceCategory: "Sports" }), "Fashion");
assert.equal(categoryFor({ name: "Amore Mall" }, { title: "MAC Hyper Real Glow Palette Highlighter Glow Baby Glow", sourceCategory: "Babies" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Pop Jr Tv songs CD+DVD Nowa Piosenki z bajek", sourceCategory: "Electronics" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Azuli Presents Miami 2002 David Piccioni 2xCD Nowa", sourceCategory: "Food & Grocery" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "meridol płyn do płukania ust Ochrona Dziąseł 400ml", sourceCategory: "Food & Grocery" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Zestaw do dekoracji na Święta świąteczny Diy", sourceCategory: "Tools & DIY" }), "Home & Living");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Pomysł dla niej/ dla niego Diy zdjęcia", sourceCategory: "Tools & DIY" }), "Other");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing L4 Series 4-Channel Dash Cams with Ultra-Wide Angle", sourceCategory: "Electronics" }), "Automotive");
assert.equal(categoryFor({ name: "Amore Mall" }, { title: "TWO SLASH FOUR Glaze Lip Changer Nu Ginger", sourceCategory: "Health & Wellness" }), "Beauty");
assert.equal(categoryFor({ name: "Amore Mall" }, { title: "TWO SLASH FOUR Strobing Face Cube 2 Purple", sourceCategory: "Health & Wellness" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Papier scrapbookingu P13 The Garden of Books", sourceCategory: "Books & Media" }), "Arts, Crafts & Sewing");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Medisept Velox Spray 5 L Tea Tonic", sourceCategory: "Sports" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Satel Perfecta 16 LTE Alarm Bezprzewodowy", sourceCategory: "Pets" }), "Security & Safety");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing B1 (Black) Night Vision Goggles Binoculars", sourceCategory: "Electronics" }), "Sports");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing Adhesive Mount for V2 Pro AI", sourceCategory: "Electronics" }), "Automotive");
assert.equal(categoryFor({ name: "Rexing" }, { title: "Rexing Type-C GPS Module — 115200 Baud", sourceCategory: "Electronics" }), "Automotive");
assert.equal(categoryFor({ name: "Amore Mall" }, { title: "Alternativestereo Lip Potion Balmy Rose 01 Baby Rose", sourceCategory: "Babies" }), "Beauty");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Littlest Pet Shop Jak w kołowrotku Koloruj czytaj", sourceCategory: "Pets" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Kenia Podróże z pasją Rough Guides", sourceCategory: "Books & Media" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Siła nawyku. Dlaczego robimy to, co robimy", sourceCategory: "Food & Grocery" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "8x Końcówka dla Dzieci do Szczoteczki Oral-B głowice do szczoteczek", sourceCategory: "Food & Grocery" }), "Health & Wellness");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "CD Lotto (Majkowski/Rychlicki/Szpura) Elite Feline", sourceCategory: "Pets" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Littlest Pet Shop Panoramiczna kolorowanka", sourceCategory: "Pets" }), "Books & Media");
assert.equal(categoryFor({ name: "Allegro.pl" }, { title: "Best Seller [Value $315 Gift Card] UNice Women's Day Special Offer", sourceCategory: "Fashion" }), "Beauty");
assert.equal(categoryFor({ name: "UNice" }, { title: "[Random Color] High-elastic blend hugs your head comfortably without slipping or sliding", sourceCategory: "Sports" }), "Fashion");
assert.equal(categoryFor({ name: "eCosmetics.com" }, { title: "Vitajuwel Via Glass Bottle - Fitness", sourceCategory: "Sports" }), "Home & Living");
assert.equal(categoryFor({ name: "Abelssoft Int", parentCategory: "Electronics" }, {
  title: "Abelssoft StartupStar 2025"
}), "Office & Technology");
assert.equal(categoryFor({ name: "UNice", parentCategory: "Beauty" }, {
  title: "UNice Surprise Box Gift Set"
}), "Beauty");


const autoCases = [
  ["Michelin Pilot Sport 4 Tire", "Automotive", "Rims & Tires > Car Tires"],
  ["Universal Side Mirror Replacement", "Automotive", "Car Parts > Mirrors & Glass"],
  ["Car Interior Organizer", "Automotive", "Car Accessories"],
  ["Car Wash Shampoo", "Automotive", "Vehicle Care > Exterior Cleaning"],
  ["Used Cars for Sale - Dealer Inventory", "Automotive", "Vehicles for Sale"],
  ["Baby Pink Lipstick", "Beauty", "Makeup > Lip Makeup"],
  ["Baby Wash for Newborn", "Babies", "Hygiene & Wellness > Baby Bath"]
];
for (const [title, expectedCategory, expectedSubcategory] of autoCases) {
  const actualCategory = categoryFor({ name: "General Retailer" }, { title });
  assert.equal(actualCategory, expectedCategory, title);
  assert.equal(subcategoryFor(actualCategory, { title }), expectedSubcategory, title + " subcategory");
}

const departmentCases = [
  ["Vitamin D3 2000 IU Supplement", "Health & Wellness", "Nutrition > Vitamins, Minerals & Supplements > Vitamin D"],
  ["Digital Blood Pressure Monitor", "Health & Wellness", "Medical Devices & Equipment > Diagnostic & Monitoring Devices"],
  ["First Aid Adhesive Bandages", "Health & Wellness", "First Aid & Wound Care > First Aid"],
  ["Whey Protein Powder", "Health & Wellness", "Nutrition > Sports Supplements > Protein Powders"],
  ["Yoga Mat Non Slip", "Sports", "Fitness & Gym > Yoga & Pilates > Yoga Mats"],
  ["Padel Racket Carbon", "Sports", "Padel"],
  ["Mountain Bike Helmet", "Sports", "Cycling > Helmets & Protection"],
  ["Women's Floral Summer Dress", "Fashion", "Women's Clothing"],
  ["Women's Running Shoes", "Sports", "Running > Running Shoes"],
  ["Men's Leather Sneakers", "Fashion", "Shoes > Sneakers"],
  ["Leather Ankle Boots", "Fashion", "Shoes > Boots"],
  ["Women's Sandals", "Fashion", "Shoes > Sandals"],
  ["Formal Oxford Shoes", "Fashion", "Shoes > Formal Shoes"],
  ["DREAM PAIRS Faux Suede Moccasin Slippers", "Fashion", "Shoes > Slippers"],
  ["BRUNO MARC Men s Classic Metallic Horsebit Loafers", "Fashion", "Shoes > Formal Shoes"],
  ["Single Shoe", "Fashion", "Shoes"],
  ["Men's Leather Wallet", "Fashion", "Bags & Luggage"],
  ["Baby Bottle with Silicone Nipple", "Babies", "Feeding & Nursing"],
  ["Baby Stroller Travel System", "Babies", "Strollers & Accessories"],
  ["Baby Pre-Walker Shoes", "Babies", "Baby Shoes > Pre-Walker Shoes"],
  ["Baby Pink Sneakers", "Fashion", "Shoes > Sneakers"],
  ["Shoe Storage Rack", "Home & Living", "Storage & Organization"],
  ["Leather Shoe Polish", "Fashion", "Accessories"],
  ["Shoe Travel Bag", "Fashion", "Bags & Luggage"],
  ["Stainless Steel Cookware Set", "Home & Living", "Kitchen & Dining"],
  ["Robot Vacuum Cleaner", "Appliances", "Floor Care > Robot Vacuums"],
  ["Dog Harness Adjustable", "Pets", "Dogs > Collars, Leashes & Harnesses"],
  ["LEGO Building Blocks Set", "Toys & Games", "Building & Construction"],
  ["Arabica Coffee Beans", "Food & Grocery", "Beverages > Coffee"],
  ["Laptop Computer 15 inch", "Electronics", "Computers > Laptops"],
  ["Wireless Bluetooth Headphones", "Electronics", "Audio"],
  ["Cordless Power Drill", "Tools & DIY", "Power Tools"],
  ["Carry On Suitcase", "Travel", "Luggage"],
  ["Organic Tomato Seeds", "Garden", "Gardening"]
];
for (const [title, expectedCategory, expectedSubcategory] of departmentCases) {
  const actualCategory = categoryFor({ name: "General Retailer" }, { title });
  assert.equal(actualCategory, expectedCategory, title);
  assert.equal(subcategoryFor(actualCategory, { title }), expectedSubcategory, title + " subcategory");
}

assert.equal(categoryFor({ name: "Padel Iberico ES" }, { title: "Camiseta Head Tie Break Women" }), "Sports");
assert.equal(categoryFor({ name: "Padel Iberico ES" }, { title: "Padel Court Shoes" }), "Sports");
assert.equal(subcategoryFor("Sports", { title: "Padel Court Shoes", advertiserName: "Padel Iberico ES" }), "Sports Apparel > Sports Footwear");
assert.equal(subcategoryFor("Sports", { title: "Camiseta Head Tie Break Women", advertiserName: "Padel Iberico ES" }), "Sports Apparel > Sports Clothing");
assert.equal(subcategoryFor("Sports", { title: "Nox ML10 Pro Cup Padel Racket", advertiserName: "Padel Iberico ES" }), "Padel > Padel Rackets");
assert.equal(subcategoryFor("Sports", { title: "Paletero Padel Bag", advertiserName: "Padel Iberico ES" }), "Padel > Padel Bags");
assert.equal(categoryFor({ name: "Kaiya Baby" }, { title: "All Season Long Sleeve Sleep Sack" }), "Babies");
assert.equal(subcategoryFor("Beauty", { title: "UNice Pre Cut Lace Natural Black Water Wave Hair No Baby Hair" }), "Hair Care > Wigs & Hair Extensions");
assert.equal(subcategoryFor("Babies", { title: "All Season Long Sleeve Sleep Sack", advertiserName: "Kaiya Baby" }), "Baby Clothing > Baby Sleepwear");
assert.equal(subcategoryFor("Babies", { title: "Organic Cotton Snap Bodysuit", advertiserName: "Kaiya Baby" }), "Baby Clothing > Baby Bodysuits");
assert.equal(subcategoryFor("Babies", { title: "Organic Cotton Jogger Pants", advertiserName: "Kaiya Baby" }), "Baby Clothing");

const categoryTree = JSON.parse(await fs.readFile(new URL("../data/category-tree.json", import.meta.url), "utf8"));
function treeHasPath(categoryName, path) {
  const root = categoryTree.categories.find(item => item.name === categoryName);
  if (!root) return false;
  let nodes = root.children || [];
  for (const part of path.split(" > ")) {
    const node = nodes.find(item => (typeof item === "string" ? item : item.name) === part);
    if (!node) return false;
    nodes = typeof node === "string" ? [] : (node.children || []);
  }
  return true;
}
for (const [category, path] of [
  ["Sports", "Sports Apparel > Sports Clothing"],
  ["Sports", "Sports Apparel > Sports Footwear"],
  ["Sports", "Running > Running Shoes"],
  ["Sports", "Running"],
  ["Sports", "Padel > Padel Rackets"],
  ["Sports", "Padel > Padel Bags"],
  ["Babies", "Baby Clothing > Baby Sleepwear"],
  ["Babies", "Baby Clothing > Baby Bodysuits"],
  ["Babies", "Baby Shoes > Pre-Walker Shoes"],
  ["Fashion", "Shoes > Running Shoes"],
  ["Fashion", "Shoes > Sneakers"],
  ["Fashion", "Shoes > Boots"],
  ["Fashion", "Shoes > Sandals"],
  ["Fashion", "Shoes > Formal Shoes"],
  ["Fashion", "Shoes > Slippers"]
]) {
  assert.equal(treeHasPath(category, path), true, "Missing browse-tree path: " + category + " > " + path);
}
for (const [title, category, subcategory] of [...autoCases, ...departmentCases]) {
  assert.equal(treeHasPath(category, subcategory), true, "Missing browse-tree path: " + category + " > " + subcategory + " (" + title + ")");
}
console.log("Amazon.it browse-tree path integrity passed (" + (autoCases.length + departmentCases.length) + " paths).");

assert.equal(categoryFor({ name: "General Retailer" }, { title: "Etui na Ramię do Biegania Samsung S10 S20 Fe S21" }), "Sports");
assert.equal(categoryFor({ name: "General Retailer" }, { title: "BRUNO MARC CrossFlex Lite Polish Men’s Non Slip Smart Casual Oxfords" }), "Fashion");
console.log("Product primary-category and hierarchy tests passed (" + (cases.length + 3 + autoCases.length * 2 + departmentCases.length * 2) + " checks).");

assert.equal(visualCategoryOverride({status:"possible_mismatch",visualAction:"reclassify",detectedCategory:"Beauty",confidence:0.84,margin:0.25},{title:"Mystery Product 123",advertiserName:"General Retailer",sourceCategory:"Other"}),"Beauty");
assert.equal(visualCategoryOverride({status:"possible_mismatch",visualAction:"reclassify",detectedCategory:"Beauty",confidence:0.79,margin:0.30},{title:"Mystery Product 123",advertiserName:"General Retailer",sourceCategory:"Other"}),null);
assert.equal(visualCategoryOverride({status:"possible_mismatch",visualAction:"reclassify",detectedCategory:"Beauty",confidence:0.90,margin:0.19},{title:"Mystery Product 123",advertiserName:"General Retailer",sourceCategory:"Other"}),null);
assert.equal(visualCategoryOverride({status:"possible_mismatch",visualAction:"reclassify",detectedCategory:"Toys & Games",confidence:0.95,margin:0.50},{title:"Be. Professional Flat Iron",advertiserName:"eCosmetics.com",sourceCategory:"Toys & Games"}),null);
assert.equal(visualCategoryOverride({status:"possible_mismatch",visualAction:"reclassify",detectedCategory:"Beauty",confidence:0.95,margin:0.50},{title:"[US Only] $100 OFF Coupon",advertiserName:"UNice"}),null);
assert.equal(visualCategoryOverride({status:"possible_mismatch",visualAction:"review",detectedCategory:"Beauty",confidence:0.62,margin:0.21},{title:"Mystery Product 123",advertiserName:"General Retailer"}),null);
assert.equal(visualCategoryOverride({status:"possible_mismatch",visualAction:"reclassify",detectedCategory:"Beauty",confidence:0.30,margin:0.03},{title:"Mystery Product 123",advertiserName:"General Retailer"}),null);
assert.equal(visualSubcategoryOverride({detectedCategory:"Beauty",visualSubcategoryAction:"apply",visualSubcategoryPath:"Makeup > Lip Makeup",visualSubcategoryConfidence:0.71,visualSubcategoryMargin:0.42},"Beauty"),"Makeup > Lip Makeup");
assert.equal(visualSubcategoryOverride({detectedCategory:"Beauty",visualSubcategoryAction:"apply",visualSubcategoryPath:"Makeup > Lip Makeup",visualSubcategoryConfidence:0.71,visualSubcategoryMargin:0.42},"Fashion"),null);
assert.equal(visualSubcategoryOverride({detectedCategory:"Beauty",visualSubcategoryAction:"apply",visualSubcategoryPath:"Makeup > Lip Makeup",visualSubcategoryConfidence:0.54,visualSubcategoryMargin:0.30},"Beauty"),null);
assert.equal(visualSubcategoryOverride({detectedCategory:"Beauty",visualSubcategoryAction:"apply",visualSubcategoryPath:"Makeup > Lip Makeup",visualSubcategoryConfidence:0.80,visualSubcategoryMargin:0.14},"Beauty"),null);
assert.equal(subcategoryFor("Beauty", { title: "Jaguar Vision Sport - 3.4 oz.", advertiserName: "The Fragrance Outlet" }), "Fragrances & Perfumes");
assert.equal(subcategoryFor("Home & Living", { title: "Vitajuwel Via Glass Bottle - Fitness" }), "Kitchen & Dining > Drinkware");
assert.equal(subcategoryFor("Fashion", { title: "[Random Color] High-elastic blend hugs your head comfortably without slipping or sliding", advertiserName: "UNice" }), "Accessories > Hair Accessories");
assert.equal(subcategoryFor("Office & Technology", { title: "Abelssoft AntiLogger 2025", advertiserName: "Abelssoft Int" }), "Software > Utilities");


const subcategoryCases = [
  ["Beauty", "Ecosmetics Gift Card - $25", "Gift Sets & Vouchers", { advertiserName: "eCosmetics.com" }],
  ["Sports", "Oczy 3D Orange fluo do woblerów", "Fishing > Fishing Tackle"],
  ["Sports", "Fox Edges Flat Pear 100g ciężarek", "Fishing > Fishing Tackle"],
  ["Musical Instruments & Studio", "Rico LaVoz RJC10HD stroik do saksofonu", "Instrument Accessories > Strings & Reeds"],
  ["Toys & Games", "Gra karciana Uno rodzinna Mattel", "Board Games & Puzzles > Card Games"],
  ["Toys & Games", "Mtg Together Forever Rare", "Board Games & Puzzles > Card Games"],
  ["Gaming", "FlatOut 2 Pc klucz Steam", "Video Games > PC Games"],
  ["Fashion", "Męska Czapka Zimowa Under Armour", "Accessories > Hats & Caps"],
  ["Tools & DIY", "Makita DUC353 Pilarka Łańcuchowa", "Power Tools > Saws"],
  ["Tools & DIY", "DeWalt DCK2060D2T wkrętarka", "Power Tools > Drills"],
  ["Arts, Crafts & Sewing", "Sznurek Bawełniany Makrama 5mm", "Sewing & Textiles > Yarn & Knitting"],
  ["Health & Wellness", "Główki Do Szczoteczek Teesa Sonic", "Oral Hygiene > Toothbrushes"],
  ["Health & Wellness", "Acuvue Revitalens płyn do soczewek", "Eye Care"],
  ["Books & Media", "Gaudi encyklopedia sztuki Arkady", "Books > Nonfiction"],
  ["Books & Media", "Wujek Sknerus Donald Ostatni Z Klanu", "Books > Children's Books"],
  ["Arts, Crafts & Sewing", "Kordonek Ariadna Aria 5 120x2", "Sewing & Textiles > Yarn & Knitting"],
  ["Arts, Crafts & Sewing", "Single jersey Syrenka i konik morski", "Sewing & Textiles > Fabrics"],
  ["Arts, Crafts & Sewing", "Oczka metalowe kaletnicze 10 mm", "Sewing & Textiles > Needles & Notions"],
  ["Arts, Crafts & Sewing", "Ak Interactive 2042 Dark Rust Pigment", "Crafts & Creative DIY > Models & Miniatures"],
  ["Health & Wellness", "Candica Świece do świecowania uszu Hopi", "First Aid & Wound Care > Ear Care"],
  ["Gaming", "Gry na Pc Edu Kids 16 gier", "Video Games > PC Games"],
  ["Sports", "Knog lampka przód Plus", "Cycling > Lights & Electronics"],
  ["Electronics", "Wyświetlacz LCD 4x20 HD44780", "Computers > Computer Components"],
  ["Electronics", "Vinnic L1154 LR44 AG13", "Phones & Tablets > Batteries & Power Supplies"],
  ["Sports", "Haczyki jigowe Mustad 32775", "Fishing > Fishing Tackle"],
  ["Musical Instruments & Studio", "Vandoren CR504 Stroik do klarnetu", "Instrument Accessories > Strings & Reeds"],
  ["Musical Instruments & Studio", "Rockboard Flat 140 Gold kabel", "Instrument Accessories > Cables & Pedals"],
  ["Toys & Games", "A9399 Model samochodu do sklejania Corvette", "Model Kits"],
  ["Home & Living", "Worki syntetyczne do Karcher WD2", "Cleaning & Household > Cleaning Supplies"],
  ["Tools & DIY", "Makita Odkurzacz VC4210M", "Workshop & Safety"],
  ["Office & Technology", "Notes format A5 okładka", "Office Supplies > Paper"],
  ["Food & Grocery", "Malina liść maliny rozdrobniony 500g", "Beverages > Tea"],
  ["Books & Media", "Karykatury Chrześcijaństwa", "Books > Nonfiction"],
  ["Beauty", "UNICE $99 Surprise Box -- Valued $330", "Gift Sets & Vouchers", { advertiserName: "UNice" }],
  ["Beauty", "Pavise UV Camera", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Books & Media", "American Beauty DVD", "Movies & TV > DVD"],
  ["Books & Media", "TensorFlow 13 practical projects", "Books > Science & Technology"],
  ["Books & Media", "Recepta na sukces w biznesie beauty", "Books > Business & Finance"],
  ["Health & Wellness", "Rohto Mentholatum Pro Eye Drops", "Eye Care > Eye Drops & Lubricants"],
  ["Health & Wellness", "issa™ 4 plus Lavender", "Oral Hygiene > Toothbrushes"],
  ["Health & Wellness", "Beauty Formulas Pasta Sensitive Gentle Whitening", "Oral Hygiene > Toothpaste"],
  ["Beauty", "UFO™ Pearl Pink", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Beauty", "FOREO Gift Box Small", "Gift Sets & Vouchers"],
  ["Beauty", "Jessica McClintock Eau de Parfum", "Fragrances & Perfumes"],
  ["Beauty", "Sand & Sky Tasmanian Spring Water Hydration Boost Cream Neck", "Skincare > Neck & Décolleté"],
  ["Beauty", "La Roche-Posay Effaclar Mat Daily Face Moisturizer", "Skincare > Moisturizers"],
  ["Beauty", "Fluff Face Roller do masażu twarzy", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Beauty", "ETUDE Ginger Sugar Overnight Lip Mask", "Skincare > Lip Care"],
  ["Beauty", "ETUDE Lip & Eye Remover", "Makeup > Makeup Removers"],
  ["Beauty", "peripera Ink Pocket Shadow Palette", "Makeup > Eye Makeup"],
  ["Beauty", "IOPE UV Shield Tone Up Sun", "Skincare > Sun Protection & Tanning"],
  ["Beauty", "unicharm Silcot Cotton Pads", "Beauty Accessories & Tools > Cotton Balls, Pads & Swabs"],
  ["Beauty", "Esthetic House CP-1 Hair Fill-Up Ampoule", "Hair Care > Hair Care Products"],
  ["Beauty", "Sesderma Sensyses Cleanser", "Skincare > Face Cleansers"],
  ["Beauty", "HERA Rouge Classy Lipstick", "Makeup > Lip Makeup"],
  ["Beauty", "innisfree Energy Mask Rose", "Skincare > Face Skincare"],
  ["Beauty", "BEAR™ Fuchsia", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Beauty", "FAQ™ Ritual Jar", "Beauty Accessories & Tools > Makeup Bags & Organizers"],
  ["Beauty", "FAQ™ 102 Topaz", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Beauty", "UFO™ 3 Arctic Blue", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Beauty", "LUNA™ 5 LED Bundle", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Beauty", "IRIS™ 2 Fuchsia", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Health & Wellness", "ISSA™ Hybrid Replacement Brush Head Cobalt Blue", "Oral Hygiene > Toothbrushes"],
  ["Health & Wellness", "ISSA™ mini 3 Wild Strawberry", "Oral Hygiene > Toothbrushes"],
  ["Health & Wellness", "PEACH™ 2 Peach", "Shaving, Epilation & Hair Removal > Hair Removal Devices"],
  ["Beauty", "Vichy Antyperspirant 48H Anti-Perspirant 50ml", "Bath & Body > Deodorants"],
  ["Beauty", "FAQ™ Microneedling Patches for Under Eyes", "Skincare > Eye Treatments"],
  ["Beauty", "Elemis Pro-Collagen Neck & Decollete Balm", "Skincare > Neck & Décolleté"],
  ["Beauty", "Clinique Aromatics Elixir Foaming Body Gel 200 ml", "Bath & Body > Body Wash & Shower Gel"],
  ["Beauty", "Espoir Water Splash Sun Cream Ceramide 60ml", "Skincare > Sun Protection & Tanning"],
  ["Beauty", "HERA Rouge Classy Refill 289 DAHONG", "Makeup > Lip Makeup"],
  ["Beauty", "ETUDE Line Fix Brush Liner 01 Black", "Makeup > Eye Makeup"],
  ["Health & Wellness", "Beauty Formulas Active Nić Mint Waxed 200m", "Oral Hygiene > Dental Floss"],
  ["Health & Wellness", "Beauty Formulas Active Szczoteczki Orange 0,45mm", "Oral Hygiene > Interdental Brushes"],
  ["Beauty", "AYUNCHE Rebalancing Mini Kit Moist Type", "Hair Care > Hair Care Products"],
  ["Beauty", "Gua Sha Massager Brass Scrapping Device", "Beauty Accessories & Tools > Makeup Tools & Brushes"],
  ["Books & Media", "Czarnohora Red M Troll Mapy Wig", "Books > Travel & Geography"],
  ["Books & Media", "High Performance Python Effective Programming", "Books > Science & Technology"],
  ["Toys & Games", "TV Series Tarot Card Deck", "Board Games & Puzzles > Card Games"],
  ["Office & Technology", "Nakamichi Velcro tie for organizing 5m cables", "IT Accessories > Cables & Adapters"],
  ["Industrial & Scientific", "Tweezers Pęseta Electronics ESD 110mm Delicate", "Lab & Scientific Equipment > Testing & Measurement"],
  ["Beauty", "INNISFREE Special Care Mask-Foot", "Bath & Body > Hand & Foot Care"],
  ["Beauty", "Primera Nia Cica Soothing Glow Cream 30ml", "Skincare > Moisturizers"],
  ["Beauty", "Mamonde Flora Glow Rose Smoothing Cream 50ml", "Skincare > Moisturizers"],
  ["Beauty", "IOPE Bio Conditioning Essence 168ml", "Skincare > Serums & Essences"],
  ["Fashion", "Zimowa Czapka Merino Brubeck Active Wool S/m", "Accessories > Hats & Caps"],
  ["Fashion", "Goomee Active The Markless Hair Loop Set", "Accessories > Hair Accessories"],
  ["Sports", "Skórzane Rękawice Bokserskie Benlee Fighter Sparingowe Treningowe_12 oz.", "Boxing > Gloves"],
  ["Sports", "Ciężarek Karpiowy Anaconda Crank BOMB-70,0 g", "Fishing > Fishing Tackle"],
  ["Sports", "Śruba hamulca bębnowego Sturmey Archer", "Cycling > Bike Components"],
  ["Sports", "Victorinox Farmer X Alox Scyzoryk", "Hunting > Tactical Gear & Accessories"],
  ["Sports", "Sworzeń Nachylenia Kolumny Yamaha 6EE-G3160-00", "Cycling > Bike Components"],
  ["Toys & Games", "Bankrut. Gra rodzinna. Nasza księgarnia", "Board Games & Puzzles > Board Games"],
  ["Toys & Games", "Karty Do Gry klasyczne Do Pokera Remika 2 talie", "Board Games & Puzzles > Card Games"],
  ["Toys & Games", "10 Harmonijek kontrastowych dla Maluchów", "Creative & Learning > Musical Toys"],
  ["Toys & Games", "Mata do gry Playmata Ultra Pro Iroas", "Game Tables & Surfaces > Play Surfaces"],
  ["Home & Living", "Dywan Juliet loft industrialny beżowy szary", "Home Décor"],
  ["Home & Living", "Fotel Wiszący Bujany Ogrodowy Kosz Huśtawka", "Furniture > Outdoor Furniture"],
  ["Home & Living", "Oryginalna Lampka Tetris Icon Light", "Lighting > Table & Floor Lamps"],
  ["Home & Living", "Wypełnienie pudełka prezentowego ze zdjęciami", "Home Décor > Decorative Objects"],
  ["Health & Wellness", "Poduszka rozgrzewająca Beurer HK Comfort 100W", "First Aid & Wound Care > Hot & Cold Therapies"],
  ["Health & Wellness", "Filtr gąbkowy CPAP Prisma Line (2 sztuki)", "Medical Devices & Equipment > Respiratory Care & CPAP Supplies"],
  ["Health & Wellness", "Codeage Grass Fed Beef Liver Capsules 180Ct", "Nutrition > Vitamins, Minerals & Supplements > Herbal Supplements"],
  ["Health & Wellness", "Cliganic Mosquito Repellent Bracelets", "Bath & Body > Insect Repellents"],
  ["Industrial & Scientific", "Maska Maseczka Ochronna Filtrująca FFP2 N95", "Workwear & PPE > Respiratory Protection"],
  ["Industrial & Scientific", "Erko Wycinak okrągły Wo 48,5", "Industrial Machinery > Manufacturing Equipment"],
  ["Electronics", "Pasek Do Xiaomi MI Band 5 Mocna Opaska Zamienna", "Wearable Technology > Wearable Accessories"],
  ["Books & Media", "Mulan (BD) 2021", "Movies & TV > Blu-ray"],
  ["Books & Media", "Książka Gospodarka pasieczna Wanda Ostrowska", "Books > Nonfiction"],
  ["Books & Media", "Repetytorium Ósmoklasisty. Język Angielski", "Books > Education & Reference"],
  ["Books & Media", "Travelbook Bali i Lombok", "Books > Travel & Geography"],
  ["Books & Media", "CD Stare Taśmy Kryzys czytelnictwa", "Music > CDs"],
  ["Arts, Crafts & Sewing", "Tkanina Kosmos biały granatowe tło wz1380", "Sewing & Textiles > Fabrics"],
  ["Arts, Crafts & Sewing", "Nóż krążkowy 28 mm precyzyjne cięcie", "Sewing & Textiles > Needles & Notions"],

  ["Beauty", "Ecosmetics Gift Card - $25", "Gift Sets & Vouchers", { advertiserName: "eCosmetics.com" }],
  ["Beauty", "UNICE $99 Surprise Box -- Valued $330", "Gift Sets & Vouchers", { advertiserName: "UNice" }],
  ["Beauty", "Black Cushion SPF34 PA++ 02_RYAN", "Makeup > Face Makeup"],
  ["Beauty", "Primera Nia Cica Soothing Glow Cream 30ml", "Skincare > Moisturizers"],
  ["Beauty", "Soft Finish Loose Powder 15g", "Makeup > Face Makeup"],
  ["Beauty", "AYUNCHE Enrich Bonding Mask 100ml", "Hair Care > Hair Care Products"],
  ["Beauty", "Mamonde Flora Glow Rose Smoothing Cream 50ml", "Skincare > Moisturizers"],
  ["Beauty", "INNISFREE Jeju Super Volcanic pore Mask 100ML", "Skincare > Face Skincare"],
  ["Beauty", "HOLITUAL Radiance Resurfacing Peel 12ea", "Skincare > Face Peels"],
  ["Beauty", "INNISFREE Retinol Green Tea PDRN Skinbooster Ampoule 25ML", "Skincare > Serums & Essences"],
  ["Beauty", "INNISFREE Black tea treatment essence 75ML", "Skincare > Serums & Essences"],
  ["Beauty", "Laneige Cica Sleeping Mask", "Skincare > Face Skincare"],
  ["Beauty", "INNISFREE Special Care Mask-Foot", "Bath & Body > Hand & Foot Care"],
  ["Fashion", "Zimowa Czapka Merino Brubeck Active Wool S/m", "Accessories > Hats & Caps"],
  ["Fashion", "Goomee Active The Markless Hair Loop Set", "Accessories > Hair Accessories"],
  ["Sports", "Skórzane Rękawice Bokserskie Benlee Fighter Sparingowe Treningowe_12 oz.", "Boxing > Gloves"],
  ["Sports", "Ciężarek Karpiowy Anaconda Crank BOMB-70,0 g", "Fishing > Fishing Tackle"],
  ["Sports", "Śruba hamulca bębnowego Sturmey Archer", "Cycling > Bike Components"],
  ["Sports", "Victorinox Farmer X Alox Scyzoryk", "Hunting > Tactical Gear & Accessories"],
  ["Toys & Games", "Bankrut. Gra rodzinna. Nasza księgarnia", "Board Games & Puzzles > Board Games"],
  ["Toys & Games", "Karty Do Gry klasyczne Do Pokera Remika 2 talie", "Board Games & Puzzles > Card Games"],
  ["Toys & Games", "10 Harmonijek kontrastowych dla Maluchów", "Creative & Learning > Musical Toys"],
  ["Toys & Games", "Piko G-R5 Tor łukowy skala G", "Model Kits"],
  ["Home & Living", "Dywan Juliet loft industrialny beżowy szary", "Home Décor"],
  ["Home & Living", "Fotel Wiszący Bujany Ogrodowy Kosz Huśtawka", "Furniture > Outdoor Furniture"],
  ["Home & Living", "Oryginalna Lampka Tetris Icon Light", "Lighting > Table & Floor Lamps"],
  ["Health & Wellness", "Poduszka rozgrzewająca Beurer HK Comfort 100W", "First Aid & Wound Care > Hot & Cold Therapies"],
  ["Health & Wellness", "Codeage Grass Fed Beef Liver Capsules 180Ct", "Nutrition > Vitamins, Minerals & Supplements > Herbal Supplements"],
  ["Health & Wellness", "Cliganic Mosquito Repellent Bracelets", "Bath & Body > Insect Repellents"],
  ["Industrial & Scientific", "Maska Maseczka Ochronna Filtrująca FFP2 N95", "Workwear & PPE > Respiratory Protection"],
  ["Industrial & Scientific", "Erko Wycinak okrągły Wo 48,5", "Industrial Machinery > Manufacturing Equipment"],
  ["Electronics", "Pasek Do Xiaomi MI Band 5 Mocna Opaska Zamienna", "Wearable Technology > Wearable Accessories"],

  ["Beauty", "White Diamonds - Elizabeth Taylor Cajas de regalo 100 ML", "Fragrances & Perfumes", { advertiserName: "Sobelia" }],
  ["Beauty", "Inspire - Christina Aguilera Aceite, loción y crema corporales 200 ml", "Bath & Body", { advertiserName: "Sobelia" }],
  ["Beauty", "INNISFREE No-Sebum Moisture Powder", "Makeup > Face Makeup"],
  ["Beauty", "INNISFREE Retinol Cica Repair Ampoule 30ML", "Skincare > Serums & Essences"],
  ["Beauty", "AYUNCHE Airy Veil Curl Volume Fixer 150ml", "Hair Care > Hair Care Products"],
  ["Books & Media", "Historia Powszechna Wiek XIX Andrzej Chwalba", "Books"],
  ["Books & Media", "Toy Story 4 (DVD) Disney Pixar", "Movies & TV > DVD"],
  ["Sports", "Wędka Ryobi Arctica cast 1,83 m 12-30g Pike", "Fishing > Fishing Rods"],
  ["Tools & DIY", "Makita Młot Udarowy HR5202C", "Power Tools"],
  ["Electronics", "Soundcore Work Adjustable Wearable Bracelet for soundcore Work AI Voice Recorder", "Audio > Audio Accessories"],
  ["Automotive", "Rexing Installation Service", "Vehicle Electronics > Dash Cameras"],
  ["Automotive", "FRP Spring Seat Upgrade Kit", "Motorcycles, Accessories & Parts"],
  ["Fashion", "BRUNO MARC Men s Comfortable Flip Flops", "Shoes > Sandals"],
  ["Toys & Games", "1:22,5 Tor łukowy 15 st. skala G Piko G-R5 35215", "Model Kits"],
  ["Industrial & Scientific", "HP ASA 1,75mm Filament 1KG - Schwarz", "3D Printing & Additive Manufacturing > 3D Printer Filament"],
  ["Industrial & Scientific", "Tablero de Bambú Natural de 8x8x1/8'' (10PCS)", "3D Printing & Additive Manufacturing > Laser Engraving Materials"],
  ["Industrial & Scientific", "Module laser 8×8×1/8'' Plaques acryliques opaques, brillantes et colorées (10 pcs)", "3D Printing & Additive Manufacturing > Laser Engraving Materials"],
  ["Industrial & Scientific", "Creality K1 MAX Accessories Hub - AI Camera", "3D Printing & Additive Manufacturing > 3D Printer Accessories"],
  ["Beauty", "Eau Sauvage Savon - Christian Dior Jabón 150 g", "Bath & Body", { advertiserName: "Sobelia" }],
  ["Beauty", "Light Blue Pour Homme - Dolce & Gabbana Gaveæsker 125 ml", "Fragrances & Perfumes", { advertiserName: "Sobelia" }],

  ["Fashion", "DREAM PAIRS Rhinestone Pointed Toe Slingback Pumps", "Shoes > Heels"],
  ["Gaming", "PlayStation 5 Slim Console", "Consoles > PlayStation"],
  ["Gaming", "Xbox Series X Console", "Consoles > Xbox"],
  ["Electronics", "Anker Nano Power Bank (5K, MagGo, Slim) Sky Blue", "Phones & Tablets > Power Banks & Portable Chargers"],
  ["Electronics", "Samsung Galaxy S26 Smartphone", "Phones & Tablets > Smartphones > Samsung Galaxy"],
  ["Electronics", "Apple iPhone 17 Pro", "Phones & Tablets > Smartphones > Apple iPhone"],
  ["Electronics", "Apple iPad Air Tablet", "Phones & Tablets > Tablets > Apple iPad"],
  ["Electronics", "Samsung Galaxy Tab S11 Tablet", "Phones & Tablets > Tablets > Samsung Galaxy Tab"],
  ["Electronics", "Apple MacBook Pro 16", "Computers > Laptops > Apple MacBook"],
  ["Electronics", "ASUS ROG Gaming Laptop", "Computers > Laptops > Gaming Laptops"],
  ["Electronics", "Lenovo ThinkPad Business Laptop", "Computers > Laptops > Business Laptops"],
  ["Electronics", "Dell Precision Workstation", "Computers > Desktop Computers > Workstations"],
  ["Electronics", "HP All-in-One PC", "Computers > Desktop Computers > All-in-One PCs"],
  ["Electronics", "Mini PC Ryzen Desktop", "Computers > Desktop Computers > Mini PCs"],
  ["Electronics", "NVIDIA GeForce RTX Graphics Card", "Computers > Computer Components > Graphics Cards"],
  ["Sports", "Nike Court Tennis Shoes", "Tennis > Tennis Shoes"],
  ["Sports", "Adidas Men's Tennis Sneakers", "Tennis > Tennis Shoes"],
  ["Fashion", "Reebok Classic Leather Sneakers", "Shoes > Sneakers"],
  ["Fashion", "Cotton T-Shirt", "Clothing > T-Shirts & Tops"],
  ["Fashion", "Nike Women's Running Leggings", "Women's Clothing"],
  ["Fashion", "Men's Denim Jeans", "Clothing > Jeans & Trousers"],
  ["Beauty", "Espoir Fresh Setting Powder", "Makeup > Face Makeup"],
  ["Beauty", "Divine Youth Oil by L'Occitane for Unisex", "Skincare > Face Skincare"],
  ["Beauty", "Clinique Smart Custom-Repair Eye Treatment", "Skincare > Eye Treatments"],
  ["Beauty", "Instant Firmx Temporary Face Tightener Cream", "Skincare > Face Skincare"],
  ["Beauty", "Chrome By Azzaro And Versace Pour Homme By Versace - Default Title", "Fragrances & Perfumes"],
  ["Food & Grocery", "OSULLOC Camellia Forest Tea (20 count)", "Beverages > Tea"],
  ["Automotive", "FRP Moto Sahara 40 40cc Kids ATV for Ages 6+ — Dual Disc Brakes", "Motorcycles, Accessories & Parts > ATV & Powersports"],
  ["Musical Instruments & Studio", "RotoSound Roto R11-54 whites 11-54 struny elektryk", "Instrument Accessories > Strings & Reeds"],
  ["Musical Instruments & Studio", "Zima Winter- mała harmonijka", "Instruments > Wind Instruments"],
  ["Arts, Crafts & Sewing", "Tamiya Extra Thin Quick Setting 87182 Klej 40ml", "Crafts & Creative DIY > Models & Miniatures"],
  ["Garden", "Dmuchawa akumulatorowa 54V DeWALT DCMBA572N Body", "Lawn Care > Leaf Blowers"],
  ["Appliances", "Tabletki czyszczące do ekspresów Siemens TZ80001B Oryginalne", "Kitchen Appliances > Coffee Machine Accessories"],
  ["Energy, Solar & Electric Mobility", "Ładowarka słoneczna telefonu panel słoneczny 42W", "Solar & Renewable Energy > Solar Panels"],
  ["Health & Wellness", "Mediseptol H naturalny płyn do dezynfekcji 5 L", "Home Cleaning & Care > Disinfectants"],
  ["Sports", "Podbierak Jaxon Safe Extra Strong teleskop aluminium długość 1,90m", "Fishing > Fishing Tackle"],
  ["Sports", "3x Główka jigowa Dragon X-fine 1,5g hak 01", "Fishing > Fishing Tackle"],
  ["Fashion", "PG Sox Skarpety Antypoślizgowe Niebieskie r. 37-41", "Clothing > Socks"],
  ["Fashion", "Złoty Pierścionek Zaręczynowy 585 z Cyrkonią r.12", "Jewelry > Rings"],
  ["Fashion", "Protective Neck Gaiter", "Accessories > Scarves"],
  ["Beauty", "Be. Professional 1.25 Repairing Argan Oil Vapor Iron Flat Iron", "Hair Care > Hair Styling Tools"],
  ["Beauty", "FOREO LUNA 4 body Peach Perfect", "Skincare > Body Skincare"],
  ["Beauty", "Acne Clearing Wash", "Skincare > Face Cleansers"],
  ["Beauty", "ODYSSEY Romantic Skin Emulsion 130ml", "Skincare > Face Skincare"],
  ["Health & Wellness", "Anker soundcore Eye Mask", "Wellness > Sleep & Relaxation > Sleep Masks"],
  ["Electronics", "FRP Limited Edition Crab Phone Mount", "Phones & Tablets > Phone Mounts & Holders"],
  ["Automotive", "Rexing Tesla to J1772 Charging Adapter", "Car Accessories > Electric Vehicle Charging > Charging Adapters"],
  ["Automotive", "Rexing CPW-1 Wireless Apple CarPlay Adapter", "Vehicle Electronics > CarPlay & Android Auto"],
  ["Automotive", "Rexing OBD2 Scanner and Car Code Reader", "Vehicle Tools > Diagnostic Tools"],
  ["Health & Wellness", "Colodent Biel, na przebarwienia i próchnicę 100ml", "Oral Hygiene > Toothpaste"],
  ["Beauty", "IGK Good Behavior Juicy Baby Frizz And Flyaway Hair Taming Wand", "Hair Care > Hair Styling Products"],
  ["Beauty", "Innersense Mini Travel Color Trio Set For Medium Color-Treated Hair 3Pc", "Hair Care > Hair Care Products"],
  ["Sports", "Odlo Performance Warm men's base layer trousers", "Sports Apparel > Sports Clothing"],
  ["Sports", "Oakley Flak 2.0 Xl Sports Men's Sunglasses", "Sports Sunglasses > Performance Sunglasses"],
  ["Home & Living", "Vitajuwel Decanter Era Set - Fitness", "Kitchen & Dining > Drinkware"],
  ["Home & Living", "Kanapa rozkładana z funkcją spania", "Furniture > Living Room Furniture"],
  ["Home & Living", "FRP Limited Edition LED Desk Light", "Lighting > Desk Lamps"],
  ["Fashion", "DREAM PAIRS Classic Chelsea Ankle Booties", "Shoes > Boots"],
  ["Fashion", "DREAM PAIRS Low Wedge Espadrilles", "Shoes > Sandals"],
  ["Fashion", "UNice headwrap hair accessory", "Accessories > Hair Accessories"],
  ["Sports", "Plecionka Dragon R'n's 8X Invisible 0,12mm/150m", "Fishing > Lines & Hooks"],
  ["Books & Media", "Władca Pierścieni Drużyna Pierścienia Rozszerzona", "Movies & TV > DVD"],
  ["Arts, Crafts & Sewing", "Włóczka Nako Bebe akryl premium 50g", "Sewing & Textiles > Yarn & Knitting"],
  ["Industrial & Scientific", "CR-PETG Filament 1,75 mm 1 kg", "3D Printing & Additive Manufacturing > 3D Printer Filament"],
  ["Industrial & Scientific", "Hojas de acrílico opaco brillante 8x8x1/8''", "3D Printing & Additive Manufacturing > 3D Printing Materials"],
  ["Office & Technology", "Abelssoft FindMyFiles 2025", "Software > Utilities"],
  ["Appliances", "Anker SOLIX EverFrost 2 40L Electric Cooler", "Kitchen Appliances > Portable Coolers"],
  ["Babies", "Pod Organics Vitamin E Baby Massage Oil 4.05Oz", "Hygiene & Wellness > Baby Skin Care"],
  ["Beauty", "Alfaparf Milano Evolution Of The Hair Color", "Hair Care > Hair Color"],
  ["Beauty", "I Peel The Signature Facelift Gel Peel Technology", "Skincare > Face Peels"],
  ["Health & Wellness", "Naturalny olejek eteryczny 12ml Drzewo Sandałowe", "Wellness > Alternative Therapies > Essential Oils"],
  ["Health & Wellness", "8x Końcówka do Szczoteczki Oral-B", "Oral Hygiene > Toothbrushes"],
  ["Electronics", "Akumulator Bateria Tablet 7''-9'' 3500mAh", "Phones & Tablets > Batteries & Power Supplies"],
  ["Electronics", "Lanberg Kabel Hdmi 2.0 Tv 7,5m 4K Ultra Hd", "TV & Home Theater > Cables & Accessories"],
  ["Fashion", "Valentino Men's Milo 1.5 Logo Leather Belt", "Accessories > Belts"],
  ["Books & Media", "Tata i Ja Poznaję świat Smart Books 1-3 lata", "Books > Children's Books"],
  ["Books & Media", "Siła nawyku. Dlaczego robimy to, co robimy", "Books > Nonfiction"],
  ["Books & Media", "CD Lotto Elite Feline", "Music > CDs"],
  ["Toys & Games", "Drewniany model statku Western 1:130 Diy", "Model Kits"],
  ["Babies", "Baby Tous - 3.4 oz.", "Hygiene & Wellness > Baby Fragrances"],
  ["Pets", "Giovanni Deodorizing & Finishing Pet Spray Oatmeal & Coconut", "Pet Grooming & Health > Deodorizing & Finishing Sprays"],
  ["Industrial & Scientific", "Ender PLA+ 1,75 mm Filament d’impression 3D 1 kg", "3D Printing & Additive Manufacturing > 3D Printer Filament"],
  ["Industrial & Scientific", "Creality K2-Series Unicorn Quick Change Nozzle", "3D Printing & Additive Manufacturing > 3D Printer Accessories"],
  ["Beauty", "ETUDE Sunprise Mild Watery Light Duo Set", "Skincare > Sun Protection & Tanning"],
  ["Beauty", "ABOUT_TONE Blur Powder Pact 9g 1.5 Cool Fair", "Makeup > Face Makeup"],
  ["Beauty", "Clarinsmen Super Moisture Face Balm 1.6 Oz", "Skincare > Moisturizers"],
  ["Beauty", "Fwee Blurry Pudding Pot Pk01 Baby Soft Pink", "Makeup > Lip Makeup"],
  ["Beauty", "Crickle Daisy Bloom Baby Bloom Powder Brush Lavender Scent 1.4Oz", "Makeup > Makeup Tools & Accessories > Makeup Brushes"],
  ["Home & Living", "Aeriscape Baskets imprimées en 3D Black 35", "Home Décor > Decorative Objects"],
  ["Sports", "Peltor SportTac Active Hearing Protection", "Hunting > Hunting Accessories"],
  ["Sports", "Mata fitness do jogi ćwiczeń antypoślizgowa Reebok 4 mm", "Fitness & Gym > Yoga & Pilates > Yoga Mats"],
  ["Sports", "Nike Lebron 8 Empire Jade 5.5", "Sports Apparel > Sports Footwear"],
  ["Sports", "Topeak Modula Cage XL Koszyk na butelki 1.5L Pet", "Cycling > Bike Components"],
  ["Books & Media", "Terminator Genisys Arnold Schwarzenegger Clarke 4K", "Movies & TV > Blu-ray"],
  ["Books & Media", "Littlest Pet Shop Książka do wyklejania Kd", "Books > Children's Books"],
  ["Books & Media", "Iggy Pop TV Eye 1977 Live CD Nowa", "Music > CDs"],
  ["Musical Instruments & Studio", "Sonor HS 2000 S Drum Hardware Stand Set", "Instruments > Drums & Percussion"],
  ["Books & Media", "Diagnoza psychiatryczna", "Books > Education & Reference"],
  ["Health & Wellness", "Elgydium Junior Płyn Do Płukania Dla Dzieci 500ml", "Oral Hygiene > Mouthwash"],
  ["Fashion", "Brocchi Travel Toiletry Bag Black", "Bags & Luggage > Toiletry Bags"],
  ["Arts, Crafts & Sewing", "Sznurek do makramy bawełniany denim 2mm 60m", "Crafts & Creative DIY"],
  ["Arts, Crafts & Sewing", "Diy Zestaw Koralików Do Robienia Bransoletek", "Crafts & Creative DIY > Beads & Jewelry Making > Bead Kits"],
  ["Electronics", "Anker Prime Wireless Charging Station 3-in-1 MagGo AirCool Foldable", "Phones & Tablets > Wireless Chargers"],
  ["Electronics", "Pilot do Tv Thomson RC802N Smart Netflix", "TV & Home Theater > Remote Controls"],
  ["Electronics", "Uchwyt Na Tablet Telefon Do Dji Phantom 2 3 Se", "Cameras & Photography > Camera Accessories"],
  ["Office & Technology", "Notatnik Passion Journal Baby Moleskine L", "Office Supplies > Desk Accessories"],
  ["Toys & Games", "Secret Life of Pets 3D Game Snakes and Ladders Gra", "Board Games & Puzzles > Board Games"],
  ["Books & Media", "Pride And Prejudice Jane Austen", "Books > Fiction"],
  ["Fashion", "Aeriscape – Baskets imprimées en 3D - Black / 35", "Shoes > Sneakers"],
  ["Fashion", "Guardian Orbit – Chaussures pour enfants imprimées en 3D - Orange / 33", "Shoes > Kids' Shoes"],
  ["Sports", "Ochronniki słuchu Peltor SportTac aktywne ziel-róż", "Hunting > Hunting Accessories"],
  ["Sports", "2 sztuki mata fitness do ćwiczeń antypoślizgowa wytrzymała Reebok 4 mm", "Fitness & Gym > Exercise Mats"],
  ["Sports", "Oakley Flak 2.0 Xl Sports Men's Sunglasses - Oo9188-B559", "Sports Sunglasses > Performance Sunglasses"],
  ["Sports", "Wioślarz powietrzny York Fitness Turbine", "Fitness & Gym > Cardio Machines > Rowing Machines"],
  ["Sports", "Sport Arsenal art. 312 sakwa wodoszczelna", "Cycling > Bike Bags & Panniers"],
  ["Sports", "Rexing H3 Electronic Animal Caller Trail Cam 2.7K Video + 20MP Photo", "Hunting > Hunting Accessories"],
  ["Sports", "Rexing M1S Monocular", "Hunting > Outdoor Optics > Monoculars & Spotting Scopes"],
  ["Health & Wellness", "Omegaregen Sport Cytryna 250 ml", "Nutrition > Sports Supplements > Post-Workout"],
  ["Health & Wellness", "Myova Myoplus Tablets 120Ct", "Nutrition > Vitamins, Minerals & Supplements > Women's Health Supplements"],
  ["Health & Wellness", "Płytka przedsionkowa silikonowa Muppy duża", "Medical Devices & Equipment > Dental & Orthodontic Appliances"],
  ["Health & Wellness", "Cliganic Mosquito Repellent Patches - Solid 90Ct", "Bath & Body > Insect Repellents"],
  ["Health & Wellness", "Nożyczki Chirurgiczne Operacyjne Proste 13cm O/t", "Medical Devices & Equipment > Medical Instruments & Surgical Tools"],
  ["Musical Instruments & Studio", "TC Electronic Hall Of Fame 2 X4 Reverb Gitarowy", "Instrument Accessories > Cables & Pedals"],
  ["Musical Instruments & Studio", "TC Electronic Polytune Clip Tuner Chromatyczny", "Instrument Accessories > Tuners"],
  ["Musical Instruments & Studio", "Modal Electronics Cobalt8M Moduł Brzmieniowy", "Instruments > Keyboards & Pianos"],
  ["Musical Instruments & Studio", "Prima Soloist 1/4 skrzypce zestaw Białe", "Instruments > Strings"],
  ["Musical Instruments & Studio", "Hamilton KB130E Keyboard Holder", "Instrument Accessories > Cases & Stands"],
  ["Musical Instruments & Studio", "Ibanez DCS50D-PBD Pale Blue Denim pasek do gitary", "Instrument Accessories > Guitar Accessories > Guitar Straps"],
  ["Musical Instruments & Studio", "Sonor HS 2000 S Drum Hardware Stand Set", "Instruments > Drums & Percussion"],
  ["Electronics", "Rexing Card Viewer 4-in-1 SD Card Reader", "Computers > Storage & Memory"],
  ["Electronics", "Kingston Canvas Select 64GB Micro SD Card", "Computers > Storage & Memory"],
  ["Electronics", "Uchwyt na tablet dla Dji Mini 2 i Air 2 Druk 3D", "Cameras & Photography > Camera Accessories"],
  ["Electronics", "Life Q30 Bluetooth Headphone Midnight Blue", "Audio > Headphones"],
  ["Electronics", "Samsung Galaxy Watch Silicone Strap 46mm", "Wearable Technology > Wearable Accessories"],
  ["Electronics", "Soundcore Nebula Carry Case for P1 & P1i", "TV & Home Theater > Projector Accessories"],
  ["Security & Safety", "Hikvision DS-KD8003-IME1(B)/EU Video Intercom Module", "Home & Business Security > Access Control"],
  ["Appliances", "Makita VC2000L 1000W Industrial Vacuum Cleaner", "Floor Care > Vacuum Cleaners"],
  ["Toys & Games", "Funko Pop Tv Umbrella Academy Hazel w/mask 937", "Dolls & Figures > Action Figures"],
  ["Toys & Games", "Kostki do gry K3 d3 (d6 w/ 1-2-3 twice) kostka", "Board Games & Puzzles > Dice & Accessories"],
  ["Arts, Crafts & Sewing", "Szydełko Tulip Etimo Rose 1,50 mm No. 2", "Sewing & Textiles > Needles & Notions"],
  ["Arts, Crafts & Sewing", "Zestaw Do Robienia Świec Sojowych wosk kwiaty Diy", "Crafts & Creative DIY > Candle & Soap Making"],
  ["Arts, Crafts & Sewing", "Włóczka Himalaya Medical Baby turkus 79246", "Sewing & Textiles > Yarn & Knitting"],
  ["Babies", "Blissy Toddler Pillowcase - Bubblegum Pink", "Nursery > Bedding"],
  ["Babies", "Seyssso Baby Penguin 2 końcówki dla dzieci 0-18m", "Hygiene & Wellness > Baby Grooming"],
  ["Travel", "Macy's Dual-Purpose Refillable Travel Bottle 3.4Oz", "Travel Accessories > Packing Organizers"],
  ["Books & Media", "Baby Driver dvd", "Movies & TV > DVD"],
  ["Books & Media", "Little Mix Salute CD", "Music > CDs"],
  ["Books & Media", "Peppa Pig: Peppa Goes On Holiday Peppa Pig", "Books > Children's Books"],
  ["Books & Media", "Czarnogóra Pascal Holiday", "Books > Travel & Geography"],
  ["Home & Living", "TV cabinet 240 Chest of drawers Solid Wood Mango Wood Loft BGM24", "Furniture > Living Room Furniture"],
  ["Office & Technology", "AdBlocker Ultimate for Windows", "Software > Security & Antivirus"],
  ["Luxury & Prestige", "'Starry' 950 Platinum Ring", "Luxury Watches & Jewelry > High Jewelry"],
  ["Books & Media", "How to set up an online store? Krzysztof Bartnik", "Books > Business & Finance"],
  ["Books & Media", "Maria Konopnicka Dzieciom", "Books > Children's Books"],
  ["Toys & Games", "Karty Piotruś Kraina Lodu 2 Trefl 08483", "Board Games & Puzzles > Card Games"],
  ["Beauty", "AESTURA Atobarrier 365 Hydro Soothing Cream 60ml", "Skincare > Moisturizers"],
  ["Beauty", "Espoir Protailor Be Glow Sheer Powder", "Makeup > Face Makeup"],
  ["Health & Wellness", "Yango Berberyna Premium 90 Kapsułek", "Nutrition > Vitamins, Minerals & Supplements > Herbal Supplements"],
  ["Health & Wellness", "Cep Ortho Opaska na kostkę rozmiar V 26-28cm", "Medical Devices & Equipment > Compression Garments"],
  ["Sports", "Manns Ripper 45mm Przeźr. żół. sreb. br. czar.grzb", "Fishing > Baits & Lures"],
  ["Home & Living", "Zestaw automatyki do bramy Nice Hopp 3xPILOT Lampa", "Home Improvement > Electrical"],
  ["Gaming", "Nostradamus: The Last Prophecy Steam Key Klucz Kod", "Video Games > Digital Games & Gift Cards"],
  ["Fashion", "Breloczek karabińczyk głowa konia zielony", "Accessories > Keychains & Key Rings"],
  ["Beauty", "Dedcool Madonna Lilly Black Pepper Sandalwood Bergamot 1.7Oz", "Fragrances & Perfumes"],
  ["Beauty", "Andis Cool Care Plus 5-In-1 Clipper Blade Cleaner And Lubricant 15.5Oz", "Hair Care > Hair Styling Tools"],
  ["Beauty", "Woodys Beard And Tattoo Oil 1Oz", "Skincare > Body Skincare"],
  ["Industrial & Scientific", "8×8×1/8インチ レーザー彫刻機用光沢カラーアクリル板", "3D Printing & Additive Manufacturing > Laser Engraving Materials"],
  ["Industrial & Scientific", "CR-Wood - wood", "3D Printing & Additive Manufacturing > 3D Printer Filament"],
  ["Home & Living", "Aeriscape Baskets imprimées en 3D Black 35", "Home Décor > Decorative Objects"],
  ["Sports", "Bielizna termoaktywna chłodząca Viking Nessa Coolmax Set L Komplet", "Sports Apparel > Sports Clothing"],
  ["Sports", "Mata do jogi ćwiczeń antypoślizgowa Reebok 7 mm", "Fitness & Gym > Yoga & Pilates > Yoga Mats"],
  ["Sports", "Outdoor Voices Brown the Exercise Dress Xs Saddle", "Sports Apparel > Sports Clothing"],
  ["Books & Media", "Mało lat mam, a czytam sam. 616 naklejek. Część 1", "Books > Children's Books"],
  ["Books & Media", "Diagnoza psychiatryczna", "Books > Education & Reference"],
  ["Books & Media", "New Language Leader Upper-Intermediate MyEnglishLab", "Books > Education & Reference"],
  ["Health & Wellness", "VITALBEAUTIE Energy Shot Body&Brain 28days", "Nutrition > Vitamins, Minerals & Supplements > Energy & Focus"],
  ["Health & Wellness", "VITALBEAUTIE Super Collagen Liftshot 28ea", "Nutrition > Vitamins, Minerals & Supplements > Collagen Supplements"],
  ["Sports", "Wykrywacz Xp Orx Rc Hf 9,5x5 DD 13-81kHz", "Hunting > Metal Detectors"],
  ["Musical Instruments & Studio", "Ibanez DCS50D-PBD Pale Blue Denim pasek do gitary", "Instrument Accessories > Guitar Accessories > Guitar Straps"],
  ["Sports", "Helikon Competition Utility Pouch Olive", "Hunting > Tactical Gear & Accessories"],
  ["Arts, Crafts & Sewing", "Pudełko Niespodzianka Exploding Box Diy Album", "Crafts & Creative DIY > Paper Crafts > Scrapbooking"],
  ["Arts, Crafts & Sewing", "Drucik aluminiowy Złoty drut 1,2mm 5m Diy", "Crafts & Creative DIY > Beads & Jewelry Making > Craft Wire"],
  ["Arts, Crafts & Sewing", "Kreatywny zestaw Koralików Diy do Bransoletek", "Crafts & Creative DIY > Beads & Jewelry Making > Bead Kits"],
  ["Electronics", "Anker Prime Wireless Charging Station 3-in-1 MagGo AirCool Foldable", "Phones & Tablets > Wireless Chargers"],
  ["Automotive", "Rexing Type-C GPS Logger Add-On for Type-C Charger", "Vehicle Electronics > GPS & Navigation"],
  ["Automotive", "Rexing Type-C Smart Hardwire Kit with GPS for R4 L4 RH2", "Vehicle Electronics > Dash Cameras"],
  ["Beauty", "Crickle Daisy Bloom Baby Bloom Powder Brush Lavender Scent 1.4Oz", "Makeup > Makeup Tools & Accessories > Makeup Brushes"],
  ["Home & Living", "Słoik 100ML Pet Z Nakrętką Aluminiową Słoiczek Pudełko", "Kitchen & Dining > Food Storage"],
  ["Toys & Games", "Secret Life of Pets 3D Game Snakes and Ladders Gra", "Board Games & Puzzles > Board Games"],
  ["Sports", "Pellet 2mm Truskawka 1kg Method Feeder Optimal Baits", "Fishing > Baits & Lures"],
  ["Health & Wellness", "Etafor Plus Massage Gun", "Wellness > Massage & Relaxation > Massage Guns"],
  ["Health & Wellness", "VITALBEAUTIE MetaGreen Booster Shot 7days x 4 boxes", "Nutrition > Weight Management"],
  ["Health & Wellness", "VITALBEAUTIE Super Retinol 30days", "Nutrition > Vitamins, Minerals & Supplements > Skin Health"],
  ["Health & Wellness", "Ds Laboratories Revita.sod Tablets For Stress Related Hair Loss 30Ct", "Hair Care > Hair Health & Treatments > Hair Loss Treatments"],
  ["Fashion", "Shone 001-002 - White - Eu28", "Shoes > Kids' Shoes"],
  ["Beauty", "Color Wow Root Cover Up Medium Brown 0.07Oz", "Hair Care > Hair Color"],
  ["Fashion", "Marella Sport Sonale Knitted Coat-Jacket In Blue Jeans", "Women's Clothing > Jackets & Coats"],
  ["Sports", "Champion The Authentic Sports Bra In White Xs", "Sports Apparel > Sports Clothing"],
  ["Sports", "Legginsy bezszwowe wysoki stan beżowe Xs Carpatree", "Sports Apparel > Sports Clothing"],
  ["Books & Media", "Zabawy manualne 2-latka Love Books", "Books > Children's Books"],
  ["Books & Media", "Amici d'Italia 3 libro dello studente podręcznik", "Books > Education & Reference"],
  ["Books & Media", "Pop Jr Tv songs CD+DVD Nowa Piosenki z bajek", "Music > CDs"],
  ["Books & Media", "Azuli Presents Miami 2002 David Piccioni 2xCD Nowa", "Music > CDs"],
  ["Electronics", "Zasilacz Antenowy 12V Wzmacniacz DVB-T2 Do Tv Naziemnej", "TV & Home Theater > Antennas & Accessories"],
  ["Automotive", "Rexing L4 Series 4-Channel Dash Cams with Ultra-Wide Angle", "Vehicle Electronics > Dash Cameras"],
  ["Automotive", "Rexing BC500 In-Car Baby Monitor HD 1080p & Infrared Night Vision", "Vehicle Electronics > Parking & Backup Cameras"],
  ["Babies", "Cherry Baby Perfume 2.5 oz.", "Hygiene & Wellness > Baby Fragrances"],
  ["Babies", "Tweezerman Baby Manicure Kit 4Pcs", "Hygiene & Wellness > Baby Grooming"],
  ["Beauty", "MAC Hyper Real Glow Palette Glow Baby Glow", "Makeup > Face Makeup"],
  ["Home & Living", "Butelka Pet 200ml z dozownikiem czarnym", "Kitchen & Dining > Drinkware"],
  ["Home & Living", "Zestaw do dekoracji na Święta świąteczny Diy", "Home Décor > Seasonal Decor"],
  ["Toys & Games", "Jigapix Pets Nowa Nintendo DS", "Video Games > Video Games > Nintendo DS"],
  ["Beauty", "Invisibobble Power The Strong Grip Hair Ring", "Hair Care > Hair Styling Accessories"],
  ["Beauty", "Goody Fabric Headwraps Assorted Colors 6Ct", "Hair Care > Hair Styling Accessories"],
  ["Beauty", "Moraz J And M Herbal Massage Ointment 1.7Oz", "Skincare > Body Skincare"],
  ["Beauty", "TWO SLASH FOUR Glaze Lip Changer Nu Ginger", "Makeup > Lip Makeup"],
  ["Beauty", "TWO SLASH FOUR Strobing Face Cube 2 Purple", "Makeup > Face Makeup"],
  ["Sports", "Koa+Roy Fitness Cube 2.8Oz", "Sports Medicine > Therapy & Rehabilitation > Muscle Recovery"],
  ["Sports", "Rexing B1 (Black) Night Vision Goggles Binoculars", "Hunting > Outdoor Optics > Night Vision"],
  ["Health & Wellness", "Medisept Velox Spray 5 L Tea Tonic", "Home Cleaning & Care > Disinfectants"],
  ["Health & Wellness", "Demoxoft Płyn do oczyszczania powiek na świąd i podrażnienie 100 ml", "Eye Care > Eyelid Cleansers"],
  ["Health & Wellness", "Colgate Plax płyn do płukania jamy ustnej 3x500 ml", "Oral Hygiene > Mouthwash"],
  ["Electronics", "Satel Perfecta 16 LTE Alarm Bezprzewodowy", "Smart Home > Sensors & Alarms"],
  ["Automotive", "Rexing Adhesive Mount for V2 Pro AI", "Vehicle Electronics > Dash Cameras"],
  ["Automotive", "Rexing Type-C GPS Module 115200 Baud", "Vehicle Electronics > GPS & Navigation"],
  ["Fashion", "ISEE HAIR Wear Go Highlight Brown Wigs Silky Straight Pre-plucked Glueless Lace Wigs", "Accessories > Wigs & Hair Extensions"],
  ["Books & Media", "Kenia Podróże z pasją Rough Guides", "Books > Travel & Geography"],
  ["Arts, Crafts & Sewing", "Papier scrapbookingu P13 The Garden of Books", "Crafts & Creative DIY > Paper Crafts > Scrapbooking"],
  ["Books & Media", "Miuosh Pan z Katowic", "Music > CDs"],
  ["Books & Media", "Various Artists Hypsteria 001", "Music > CDs"],
  ["Books & Media", "Steppenwolf Live 1970 LP", "Music > Vinyl Records"],
  ["Arts, Crafts & Sewing", "Dzianina dresowa bawełniana", "Sewing & Textiles > Fabrics"],
  ["Arts, Crafts & Sewing", "Koraliki Preciosa Bugles", "Crafts & Creative DIY > Beads & Jewelry Making"],
  ["Sports", "Mostek wspornik BBB BHS-01 roweru", "Cycling > Bike Components"],
  ["Sports", "Lampki One Vision 1.0 Set LED", "Cycling > Lights & Electronics"],
  ["Home & Living", "Zestaw prysznicowy podtynkowy Mexen", "Bedding & Bath"],
  ["Home & Living", "Fotel Ergonomiczny Biurowy Diablo Chairs", "Furniture > Office Furniture"],
  ["Health & Wellness", "Stabilizator Żelowa Orteza Stawu Kolanowego", "Medical Devices & Equipment"],
  ["Toys & Games", "Szachy drewniane Turniejowe", "Board Games & Puzzles > Board Games"],
  ["Appliances", "Ogrzewacz wody bojler Galmet Fox", "Climate Control > Heaters"],
  ["Books & Media", "Littlest Pet Shop Jak w kołowrotku Koloruj czytaj", "Books > Children's Books"],
  ["Babies", "Mustela Vitamin Barrier Cream For Baby - 3.8Oz", "Hygiene & Wellness > Baby Skin Care"],
  ["Home & Living", "Vitajuwel Via Heat Tea Strainer", "Kitchen & Dining > Drinkware"],
  ["TVs & Home Cinema", "LG OLED Smart TV", "Televisions > OLED TVs"],
  ["TVs & Home Cinema", "Samsung QLED TV", "Televisions > QLED & Mini-LED TVs"],
  ["Luxury & Prestige", "Ferrari 296 GTB", "Luxury Cars & Hypercars > Ferrari"],
  ["Luxury & Prestige", "Lamborghini Revuelto", "Luxury Cars & Hypercars > Lamborghini"],
  ["Luxury & Prestige", "Porsche 911 GT3", "Luxury Cars & Hypercars > Porsche"],
  ["Luxury & Prestige", "Hummer H2", "Luxury Cars & Hypercars > Hummer & Luxury 4x4"],
  ["Luxury & Prestige", "Stretch Limousine Rental", "Luxury Cars & Hypercars > Limousines & Chauffeur Cars"],
  ["Luxury & Prestige", "Rolex Submariner Watch", "Luxury Watches & Jewelry > Rolex Watches"],
  ["Luxury & Prestige", "Patek Philippe Nautilus", "Luxury Watches & Jewelry > Patek Philippe Watches"],
  ["Luxury & Prestige", "Private Jet Charter", "Yacht & Aviation Charter > Private Jets & Business Aviation"],
  ["Luxury & Prestige", "Luxury Villa for Sale", "Exclusive Villas & Real Estate > Luxury Villas for Sale"],
  ["Luxury & Prestige", "Luxury Villa for Rent", "Luxury Stays & Property Rentals > Luxury Villas & Chalets for Rent"],
  ["Luxury & Prestige", "Original Oil Painting by Collector", "Fine Art & Collectibles > Original Paintings"],

  ["Sports", "Koszyk zanetowy do dalekich rzutow 40g, rakieta", "Fishing > Fishing Tackle"],
  ["Sports", "Spokey Koszulka do biegania termiczna Becool 60", "Sports Apparel > Sports Clothing"],
  ["Arts, Crafts & Sewing", "Igly polplaskie Schmetz 130/705H Suk jersey 5x70", "Sewing & Textiles > Needles & Notions"],
  ["Arts, Crafts & Sewing", "Skaj Derma Eko-skora Dolaro kolor jasny bez 1 Mb", "Sewing & Textiles > Fabrics"],
  ["Arts, Crafts & Sewing", "Fusima karneol kula 4 mm 30 szt", "Crafts & Creative DIY > Beads & Jewelry Making"],
  ["Fashion", "Krotkie Spodenki Spodnie Bojowki Wojskowe Helikon Bdu Szorty Olive", "Clothing > Shorts"],
  ["Books & Media", "Abba: The Visitors (CD)", "Music > CDs"],
  ["Books & Media", "Steppenwolf Live 1970 LP", "Music > Vinyl Records"],
  ["Toys & Games", "Rebel Gra edukacyjna Alfabet Abc BrainBox", "Board Games & Puzzles > Educational Games"],
  ["Toys & Games", "Piramida edukacyjna. Literki ksiazeczka.", "Creative & Learning > Learning & Educational Toys"],
  ["Beauty", "Primera Mild and Perfect Pore Peeling Pads 60ea", "Skincare > Face Peels"],
  ["Beauty", "INNISFREE Collagen Green Tea Ceramide Bounce Cream 50ML", "Skincare > Moisturizers"],
  ["Tools & DIY", "Liberon Lakier Pozlacajacy Stare Zloto 0,03L", "Paint, Adhesives & Finishing > Wood Finishes"],
  ["Tools & DIY", "Studzienka wodomierzowa ST1 DN400", "Plumbing & Electrical Supplies > Pipes & Fittings"],
  ["Security & Safety", "Zestaw Alarmowy NeoGSM-IP-64 WiFi App Gsm Dotykowy", "Home & Business Security > Alarm Systems"],
  ["Industrial & Scientific", "Suwmiarka Trojpunktowa Limit 4-45mm 23940109", "Lab & Scientific Equipment > Testing & Measurement"],
  ["Industrial & Scientific", "Kola kolo Rusztowanie Rusztowania 4 SZT 900 Kg", "Industrial Machinery > Material Handling"],
  ["Industrial & Scientific", "Maska Maseczka Jednorazowa Ochronna 3W 100 Szt", "Workwear & PPE > Protective Clothing"],
  ["Home & Living", "Otwieracz Stalowy Do Butelek Zodiak Koziorozec", "Kitchen & Dining > Kitchen Utensils"],
  ["Home & Living", "Krzyzyk Metalowy Wiszacy Na Sciane Dewocjonalia", "Home Décor > Decorative Objects"],
  ["Appliances", "Galmet Bojler Tower 300L Sgw(s) 26-308000N", "Climate Control > Heaters"],
  ["Health & Wellness", "Aculief Akupresura Lagodzi napiecie stres 3 Szt", "Wellness > Alternative Therapies"],

];
const subcategoryFailures = [];
for (const [category, title, expected, context = {}] of subcategoryCases) {
  const actual = subcategoryFor(category, { title, englishTitle: title, ...context });
  if (actual !== expected) subcategoryFailures.push({ category, title, expected, actual });
  assert.equal(treeHasPath(category, expected), true, "Missing browse-tree path: " + category + " > " + expected + " (" + title + ")");
}
console.log(JSON.stringify({ subcategoryTestCount: subcategoryCases.length, subcategoryFailures }, null, 2));
if (subcategoryFailures.length) throw new Error("Product subcategory tests failed: " + subcategoryFailures.length);


// Product-identity regressions: never let merchant-level Automotive defaults
// override an industrial forklift attachment, a 3D-printer filter or bicycle tools.
const identityCases = [
  {
    advertiser: { name: "Oedro" },
    product: { title: "YITAMOTOR 6000lbs Forklift Jib Boom Crane Attachment, 3T Mobile Hoist Lifting Arm with 2 Hooks" },
    category: "Industrial & Scientific",
    subcategory: "Industrial Machinery > Material Handling"
  },
  {
    advertiser: { name: "Creality" },
    product: { title: "Creality K2 pro/k2 Accessories Hub - K2/K2 Pro/K2 Plus Air Filter" },
    category: "Industrial & Scientific",
    subcategory: "3D Printing & Additive Manufacturing > 3D Printer Accessories"
  },
  {
    advertiser: { name: "Allegro.pl" },
    product: { title: "Bike Hand metalowe łyżki do zdejmowania opon 3 szt" },
    category: "Sports",
    subcategory: "Cycling > Pumps & Repair"
  }
];
for (const item of identityCases) {
  assert.equal(categoryFor(item.advertiser, item.product), item.category, "Wrong root category for " + item.product.title);
  assert.equal(subcategoryFor(item.category, item.product), item.subcategory, "Wrong subcategory for " + item.product.title);
  assert.equal(treeHasPath(item.category, item.subcategory), true, "Missing taxonomy path for " + item.product.title);
}
console.log("Product identity regression cases passed: " + identityCases.length);
