/* NFFP SYSTEMS // language switch. One language at a time: EN (default), FR, AR (Moroccan Darija).
   Source text in the HTML is English. Each entry: "english text": ["french", "darija"].
   Darija is written in Arabic script. Brand terms (Node, Signal, Clearance, Drop 001) stay in Latin. */
(function () {
  var D = {
    // ---- shared / nav / footer
    "Skip to content": ["Aller au contenu", "تخطى للمحتوى"],
    "Signal": ["Signal", "Signal"],
    "Protocol": ["Protocole", "البروتوكول"],
    "Drop 001": ["Drop 001", "Drop 001"],
    "Transmissions": ["Transmissions", "Transmissions"],
    "Builders": ["Builders", "Builders"],
    "Shop": ["Boutique", "المتجر"],
    "Contact": ["Contact", "تواصل"],
    "Request clearance": ["Demander l'accès", "طلب الدخول"],
    "Menu": ["Menu", "القائمة"],
    "Signal live //": ["Signal actif //", "Signal خدام //"],
    "Rabat": ["Rabat", "الرباط"],
    "Log 002 // Nodes: 50 max": ["Log 002 // Nodes : 50 max", "Log 002 // 50 Node ماكس"],
    "No cameras on the floor": ["Aucune caméra sur le floor", "ما كاين حتى كاميرا فالقاعة"],
    "34.02° N, 6.84° W // Rabat–Salé, Morocco": ["34.02° N, 6.84° W // Rabat–Salé, Maroc", "34.02° N, 6.84° W // الرباط–سلا، المغرب"],
    "End of log 002 // NFFP SYSTEMS // Observe the signal. Or step inside.": ["Fin du log 002 // NFFP SYSTEMS // Observe le signal. Ou entre.", "نهاية log 002 // NFFP SYSTEMS // شوف Signal. ولا دخل."],

    // ---- home: hero
    "Nothing is listed.": ["Rien n'est listé.", "ما كاين والو معلن."],
    "Observe the signal. Or step inside.": ["Observe le signal. Ou entre.", "شوف Signal. ولا دخل."],
    "Observe the signal": ["Observer le signal", "شوف Signal"],
    "Nothing is listed": ["Rien n'est listé", "ما كاين والو معلن"],
    "01 garment = 01 access node": ["01 vêtement = 01 node d'accès", "01 قطعة = 01 Node ديال الدخول"],
    "No spectators": ["Pas de spectateurs", "ما كاين متفرجين"],
    "Not a club. Not a retail brand.": ["Pas un club. Pas une marque de retail.", "ماشي كلوب. ماشي ماركة ديال البيع."],
    "Rabat–Salé": ["Rabat–Salé", "الرباط–سلا"],

    // ---- home: 01 signal
    "Who we are": ["Qui nous sommes", "شكون حنا"],
    "Sound.": ["Son.", "الصوت."],
    "Hardware.": ["Hardware.", "الهاردوير."],
    "Artifact.": ["Artefact.", "القطعة."],
    "An independent collective operating out of Rabat–Salé. We build sound, analog hardware, wearable artifacts and spatial worlds. Not a club. Not a retail brand.": [
      "Un collectif indépendant basé à Rabat–Salé. Nous construisons du son, du hardware analogique, des artefacts portables et des espaces. Pas un club. Pas une marque de retail.",
      "كوليكتيف مستقل خدام من الرباط–سلا. كنصاوبو الصوت، الهاردوير الأنالوغ، قطع كتلبس، وفضاءات. ماشي كلوب. ماشي ماركة ديال البيع."],
    "SOUND": ["SON", "الصوت"], "HARDWARE": ["HARDWARE", "الهاردوير"], "ARTIFACT": ["ARTEFACT", "القطعة"], "SPACE": ["ESPACE", "الفضاء"],
    "Unlisted transmissions": ["Transmissions non listées", "إرسالات ماشي معلنة"],
    "Analog, built by hand": ["Analogique, fait main", "أنالوغ، مصاوب بالإيد"],
    "Numbered garments": ["Vêtements numérotés", "حوايج مرقمة"],
    "Closed-door rooms": ["Espaces à huis clos", "قاعات مغلقة"],
    "Nodes maximum": ["Nodes maximum", "Node كحد أقصى"],
    "Garment = access": ["Vêtement = accès", "القطعة = الدخول"],
    "Door sales": ["Ventes à la porte", "بيع فالباب"],
    "Cameras on the floor": ["Caméras sur le floor", "كاميرات فالقاعة"],

    // ---- home: 02 protocol
    "How you enter": ["Comment entrer", "كيفاش تدخل"],
    "Clearance": ["Clearance", "Clearance"],
    "Node": ["Node", "Node"],
    "Observe. We publish fragments, never a schedule.": ["Observe. Nous publions des fragments, jamais un programme.", "شوف. كننشرو غير مقاطع، عمرنا ما كننشرو البرنامج."],
    "Request access. Every request is verified by hand.": ["Demande l'accès. Chaque demande est vérifiée à la main.", "صيفط الطلب ديالك. كل طلب كيتفحص بالإيد."],
    "Receive your number. Your garment is your key.": ["Reçois ton numéro. Ton vêtement est ta clé.", "كتاخد النمرة ديالك. القطعة ديالك هي المفتاح."],
    "No spectators.": ["Pas de spectateurs.", "ما كاين متفرجين."],
    "Every participant either builds, or enters as a verified Node.": ["Chaque participant construit, ou entre comme Node vérifié.", "كل مشارك إما كيصاوب، ولا كيدخل Node مفحوص."],

    // ---- home: 03 drop
    "Allocation": ["Allocation", "التخصيص"],
    "Node 001–050": ["Node 001–050", "Node 001–050"],
    "Woven QR tag = access key": ["Tag QR tissé = clé d'accès", "بطاقة QR منسوجة = مفتاح الدخول"],
    "One garment. One access Node. Numbered 001 to 050.": ["Un vêtement. Un Node d'accès. Numéroté de 001 à 050.", "قطعة وحدة. Node وحدة ديال الدخول. مرقمة من 001 حتى 050."],
    "Edition": ["Édition", "الإصدار"], "50 pieces": ["50 pièces", "50 قطعة"],
    "Sizes": ["Tailles", "المقاسات"], "M // L": ["M // L", "M // L"],
    "Access": ["Accès", "الدخول"], "Woven QR tag": ["Tag QR tissé", "بطاقة QR منسوجة"],
    "Terms": ["Conditions", "الشروط"], "Shared privately": ["Communiquées en privé", "كتتصيفط بشكل خاص"],
    "Not every request is accepted. Terms are shared privately with cleared requests.": ["Toutes les demandes ne sont pas acceptées. Les conditions sont communiquées en privé.", "ماشي كاع الطلبات كيتقبلو. الشروط كتتصيفط بشكل خاص للطلبات المقبولة."],

    // ---- home: 04 transmissions
    "Sound": ["Son", "الصوت"],
    "Debut EP": ["EP de début", "أول EP"],
    "Unreleased. The first listen is reserved for Nodes.": ["Inédit. La première écoute est réservée aux Nodes.", "ما خرجش بعد. أول سمعة محجوزة للـ Nodes."],
    "Signal: off": ["Signal : off", "Signal: طافي"], "Signal: on": ["Signal : on", "Signal: شاعل"], "Signal: unavailable": ["Signal : indisponible", "Signal: ماكاينش"],
    "Unreleased": ["Inédit", "ما خرجش"],

    // ---- home: 05 builders
    "Core roster": ["Équipe principale", "الفريق الأساسي"],
    "Resident DJ. Analog hardware.": ["DJ résident. Hardware analogique.", "DJ مقيم. هاردوير أنالوغ."],
    "Sound // production": ["Son // production", "الصوت // الإنتاج"],
    "Solo node": ["Node solo", "Node سولو"],
    "Affiliated label: Freak Vision": ["Label affilié : Freak Vision", "ليبل تابع: Freak Vision"],

    // ---- home: 06 room code
    "Room code": ["Code de la salle", "قوانين القاعة"],
    "Protocol on the floor": ["Protocole sur le floor", "القوانين فالقاعة"],
    "No cameras": ["Pas de caméras", "ما كاين كاميرات"],
    "Stickers over phone lenses at entry. The night is not content.": ["Des stickers sur les objectifs à l'entrée. La nuit n'est pas du contenu.", "كنحطو ستيكر على كاميرا التيليفون عند الدخول. الليلة ماشي محتوى."],
    "No public listings, no open guestlists, no door sales.": ["Aucune annonce publique, aucune liste ouverte, aucune vente à la porte.", "ما كاين لا إعلانات عامة، لا لائحة مفتوحة، لا بيع فالباب."],
    "Private coordinates": ["Coordonnées privées", "الإحداثيات خاصة"],
    "Locations are sent to cleared Nodes only.": ["Les lieux sont envoyés uniquement aux Nodes validés.", "البلايص كتتصيفط غير للـ Nodes المقبولين."],

    // ---- home: 07 contact
    "Department routing": ["Départements", "الأقسام"],
    "Bring your craft.": ["Apporte ton savoir-faire.", "جيب الحرفة ديالك."],
    "Sound, visuals, hardware, garments, 3D. Send your portfolio and what you build. Spectators need not apply.": ["Son, visuels, hardware, vêtements, 3D. Envoie ton portfolio et ce que tu construis. Les spectateurs s'abstiennent.", "الصوت، الصورة، الهاردوير، الحوايج، 3D. صيفط البورتفوليو ديالك وشنو كتصاوب. المتفرجين ماشي هنا."],
    "01 // Signal": ["01 // Signal", "01 // Signal"], "02 // Bookings": ["02 // Réservations", "02 // الحجوزات"], "03 // Nodes": ["03 // Nodes", "03 // Nodes"],
    "04 // Press": ["04 // Presse", "04 // الصحافة"], "05 // Artifacts": ["05 // Artefacts", "05 // القطع"], "06 // Ops": ["06 // Ops", "06 // Ops"],
    "07 // Bluecybin": ["07 // Bluecybin", "07 // Bluecybin"],
    "The human sentiment of the system": ["Le sentiment humain du système", "الإحساس الإنساني ديال السيستيم"],
    "General transmissions": ["Transmissions générales", "رسائل عامة"], "Venues, riders, artists": ["Lieux, riders, artistes", "فضاءات، ريدرز، فنانين"],
    "Builder portfolios": ["Portfolios de builders", "بورتفوليوهات ديال Builders"], "Media and EPK": ["Médias et EPK", "الإعلام وEPK"],
    "Drop 001, collectibles": ["Drop 001, collectionnables", "Drop 001، المقتنيات"], "Partnerships, grants, governance": ["Partenariats, subventions, gouvernance", "الشراكات، الدعم، الحكامة"],

    // ---- shop
    "<- PORTAL": ["<- PORTAIL", "<- البوابة"],
    "ARTIFACTS // 34.02° N, 6.84° W": ["ARTEFACTS // 34.02° N, 6.84° W", "القطع // 34.02° N, 6.84° W"],
    "ARTIFACT & NODE ALLOCATION": ["ALLOCATION ARTEFACTS & NODES", "تخصيص القطع و Nodes"],
    "01 GARMENT = 01 ACCESS NODE // STRICTLY 50/50": ["01 VÊTEMENT = 01 NODE D'ACCÈS // STRICTEMENT 50/50", "01 قطعة = 01 Node ديال الدخول // 50/50 بالضبط"],
    "ARTIFACT 01 // PHYSICAL": ["ARTEFACT 01 // PHYSIQUE", "القطعة 01 // مادية"],
    "EDITION: 01/50 — 50/50": ["ÉDITION : 01/50 — 50/50", "الإصدار: 01/50 — 50/50"],
    "SERIALIZED TAG // 01/50–50/50 // RABAT–SALÉ": ["TAG SÉRIALISÉ // 01/50–50/50 // RABAT–SALÉ", "بطاقة مرقمة // 01/50–50/50 // الرباط–سلا"],
    "DROP 001 // HEAVYWEIGHT NODE GARMENT": ["DROP 001 // PIÈCE NODE HEAVYWEIGHT", "DROP 001 // قطعة Node ثقيلة"],
    "Not retail merch. Each individually numbered heavyweight garment acts as a physical key granting verified entry to closed-door rooms and unlisted sound transmissions.": ["Pas du merch commercial. Chaque pièce heavyweight numérotée sert de clé physique donnant accès aux salles privées et transmissions sonores non listées.", "ماشي ميرش ديال البيع. كل قطعة ثقيلة مرقمة هي مفتاح حقيقي كيفتح ليك القاعات المغلقة والإرسالات الصوتية الخاصة."],
    "INDIVIDUALLY NUMBERED CHASSIS (01/50 TO 50/50)": ["CHÂSSIS NUMÉROTÉS INDIVIDUELLEMENT (01/50 À 50/50)", "كل قطعة مرقمة بوحدها (من 01/50 حتى 50/50)"],
    "INCLUDES VERIFIED ACCESS NODE PASS FOR PRIVATE ROOMS": ["INCLUT UN PASS NODE VÉRIFIÉ POUR LES SALLES PRIVÉES", "فيها Pass ديال Node مفحوص للقاعات الخاصة"],
    "LOCAL HANDOFF IN RABAT–SALÉ OR TRACKED DISPATCH": ["REMISE EN MAIN PROPRE À RABAT–SALÉ OU ENVOI SUIVI", "التسليم باليد فالرباط–سلا ولا شحن بالتتبع"],
    "REQUEST SERIAL ALLOCATION ➔ ARTIFACTS@NFFP-SYSTEMS.XYZ": ["DEMANDER UN NUMÉRO ➔ ARTIFACTS@NFFP-SYSTEMS.XYZ", "طلب النمرة ➔ ARTIFACTS@NFFP-SYSTEMS.XYZ"],
    "VERIFY AVAILABILITY VIA DM @NFFP.SYSTEMS": ["VÉRIFIER LA DISPONIBILITÉ PAR DM @NFFP.SYSTEMS", "تأكد من التوفر فالـ DM @NFFP.SYSTEMS"],
    "ARTIFACT 02 // DIGITAL + XR": ["ARTEFACT 02 // NUMÉRIQUE + XR", "القطعة 02 // رقمية + XR"],
    "COMING SOON": ["BIENTÔT", "قريبا"],
    "ERC-1155 // BASE & POLYGON // 3D + AUDIO KEY": ["ERC-1155 // BASE & POLYGON // CLÉ 3D + AUDIO", "ERC-1155 // BASE & POLYGON // مفتاح 3D + صوت"],
    "GENESIS ACCESS NODE (50/50 TOKEN)": ["NODE D'ACCÈS GENESIS (JETON 50/50)", "GENESIS ACCESS NODE (توكن 50/50)"],
    "Cryptographic access key on Base / Polygon pairing the 3D liquid-chrome neuron emblem with token-gated audio logs and priority Drop 001 clearance.": ["Clé d'accès cryptographique sur Base / Polygon associant l'emblème 3D chrome liquide aux archives audio privées et à la priorité Drop 001.", "مفتاح دخول مشفر على Base / Polygon كيجمع الشعار 3D كروم سائل مع تسجيلات صوتية خاصة وأولوية فـ Drop 001."],
    "01 TOKEN = 01 ACCESS NODE (HARD-CAPPED AT 50)": ["01 JETON = 01 NODE D'ACCÈS (PLAFOND FIXE : 50)", "01 توكن = 01 Node ديال الدخول (الحد 50 ما كيتعداش)"],
    "UNLOCKS UNLISTED TRANSMISSIONS & SPATIAL/AR ROOMS": ["DÉBLOQUE LES TRANSMISSIONS NON LISTÉES & SALLES SPATIALES/AR", "كيفتح الإرسالات الخاصة وقاعات AR"],
    "LOW-GAS EVM DEPLOYMENT (BASE / POLYGON)": ["DÉPLOIEMENT EVM À FAIBLES FRAIS (BASE / POLYGON)", "نشر EVM بغاز قليل (BASE / POLYGON)"],
    "MINT PORTAL // COMING SOON": ["PORTAIL MINT // BIENTÔT", "بوابة MINT // قريبا"],
    "COPY ARTIFACTS@NFFP-SYSTEMS.XYZ": ["COPIER ARTIFACTS@NFFP-SYSTEMS.XYZ", "نسخ ARTIFACTS@NFFP-SYSTEMS.XYZ"],
    "ARTIFACT 03 // PHYSICAL": ["ARTEFACT 03 // PHYSIQUE", "القطعة 03 // مادية"],
    "STATUS: COMING SOON": ["STATUT : BIENTÔT", "الحالة: قريبا"],
    "3D PRINT // RENDER PENDING": ["IMPRESSION 3D // RENDU EN ATTENTE", "طباعة 3D // الصورة غادي توصل"],
    "BLUECYBIN CHARACTER // FIRST PROTOTYPE": ["PERSONNAGE BLUECYBIN // PREMIER PROTOTYPE", "شخصية Bluecybin // أول نموذج"],
    "BLUECYBIN // 3D-PRINTED CHARACTER": ["BLUECYBIN // PERSONNAGE IMPRIMÉ EN 3D", "BLUECYBIN // شخصية مطبوعة 3D"],
    "The resident DJ as a physical collectible, printed and finished in Rabat–Salé. The first character of the NFFP world.": ["Le DJ résident en objet collectionnable, imprimé et fini à Rabat–Salé. Le premier personnage du monde NFFP.", "الـ DJ المقيم بصيغة قطعة مقتنيات، مطبوعة ومكملة فالرباط–سلا. أول شخصية فعالم NFFP."],
    "PHYSICAL FIGURE, 3D-PRINTED": ["FIGURINE PHYSIQUE, IMPRIMÉE EN 3D", "تمثال مادي، مطبوع 3D"],
    "EDITION SIZE AND FINISH: TO BE ANNOUNCED": ["TIRAGE ET FINITION : À ANNONCER", "عدد النسخ والتشطيب: غادي يتعلنو"],
    "NO SALE OPEN // NO PRICE PUBLISHED": ["AUCUNE VENTE OUVERTE // AUCUN PRIX PUBLIÉ", "ما كاين حتى بيع مفتوح // ما كاين حتى ثمن معلن"],
    "GET NOTIFIED ➔ ARTIFACTS@NFFP-SYSTEMS.XYZ": ["ÊTRE PRÉVENU ➔ ARTIFACTS@NFFP-SYSTEMS.XYZ", "توصل بالخبر ➔ ARTIFACTS@NFFP-SYSTEMS.XYZ"],
    "ARTIFACT 04 // DIGITAL": ["ARTEFACT 04 // NUMÉRIQUE", "القطعة 04 // رقمية"],
    "NFT // RENDER PENDING": ["NFT // RENDU EN ATTENTE", "NFT // الصورة غادي توصل"],
    "BLUECYBIN CHARACTER // DIGITAL EDITION": ["PERSONNAGE BLUECYBIN // ÉDITION NUMÉRIQUE", "شخصية Bluecybin // نسخة رقمية"],
    "BLUECYBIN // NFT": ["BLUECYBIN // NFT", "BLUECYBIN // NFT"],
    "The first digital character of the NFFP open world: a collectible built for artist ownership. Songs, characters and worlds follow, one character for each Node.": ["Le premier personnage numérique du monde ouvert NFFP : un collectionnable conçu pour la propriété de l'artiste. Sons, personnages et mondes suivront, un personnage pour chaque Node.", "أول شخصية رقمية فالعالم المفتوح ديال NFFP: قطعة مقتنيات الفنان هو المالك ديالها. غادي تجي من بعد الأغاني والشخصيات والعوالم، شخصية لكل Node."],
    "COLLECTIBLE CHARACTER // ONE FOR EACH NODE LATER": ["PERSONNAGE COLLECTIONNABLE // UN POUR CHAQUE NODE PLUS TARD", "شخصية للاقتناء // وحدة لكل Node من بعد"],
    "ARTIST-OWNED // ROYALTY TERMS PUBLISHED BEFORE ANY SALE": ["DÉTENU PAR L'ARTISTE // CONDITIONS DE ROYALTIES PUBLIÉES AVANT TOUTE VENTE", "الفنان هو المالك // شروط الأرباح كتتنشر قبل أي بيع"],
    "NO SALE OPEN // NO PRICE // NOT AN INVESTMENT": ["AUCUNE VENTE OUVERTE // AUCUN PRIX // PAS UN INVESTISSEMENT", "ما كاين حتى بيع مفتوح // ما كاين ثمن // ماشي استثمار"],
    "A physical collectible character, printed and finished in Rabat–Salé. The first character of the NFFP world.": ["Un personnage collectionnable physique, imprimé et fini à Rabat–Salé. Le premier personnage du monde NFFP.", "شخصية مقتنيات مادية، مطبوعة ومكملة فالرباط–سلا. أول شخصية فعالم NFFP."],
    "MASKED BY DESIGN // NO ID": ["MASQUÉ PAR CHOIX // SANS ID", "مقنّع بالقصد // بلا هوية"],
    "ARTIFACT 05 // DIGITAL": ["ARTEFACT 05 // NUMÉRIQUE", "القطعة 05 // رقمية"],
    "NODE CHARACTER SERIES": ["SÉRIE DE PERSONNAGES NODE", "سلسلة شخصيات Node"],
    "One character for each Node. A numbered cast for an open world, designed with the artists and built to be owned by them.": ["Un personnage pour chaque Node. Une distribution numérotée pour un monde ouvert, conçue avec les artistes et faite pour leur appartenir.", "شخصية لكل Node. فريق مرقم لعالم مفتوح، كيتصاوب مع الفنانين وكيبقى ديالهم."],
    "50 SLOTS // 001 TO 050 // ONE CHARACTER EACH": ["50 PLACES // 001 À 050 // UN PERSONNAGE CHACUN", "50 بلاصة // من 001 حتى 050 // شخصية لكل واحد"],
    "OWNERSHIP AND PROFIT FOR THE ARTIST": ["PROPRIÉTÉ ET PROFIT POUR L'ARTISTE", "الملكية والربح للفنان"],
    "CONCEPT STAGE // NO SALE OPEN": ["STADE CONCEPT // AUCUNE VENTE OUVERTE", "مرحلة الفكرة // ما كاين حتى بيع مفتوح"],
    "ARTIFACT 06 // SOUND": ["ARTEFACT 06 // SON", "القطعة 06 // صوت"],
    "STATIC BEFORE THE SIGNAL // DEBUT EP": ["STATIC BEFORE THE SIGNAL // PREMIER EP", "STATIC BEFORE THE SIGNAL // أول EP"],
    "The unreleased first EP of NFFP SYSTEMS. Heard first by Nodes. Released later, on our terms.": ["Le premier EP inédit de NFFP SYSTEMS. Écouté d'abord par les Nodes. Publié plus tard, selon nos règles.", "أول EP ما تصدرش ديال NFFP SYSTEMS. كيسمعوه Nodes الأول. كيتصدر من بعد، بشروطنا."],
    "UNRELEASED // NO DATE PUBLISHED": ["INÉDIT // AUCUNE DATE PUBLIÉE", "ما تصدرش // ما كاين تاريخ معلن"],
    "NODES HEAR IT FIRST": ["LES NODES L'ÉCOUTENT EN PREMIER", "Nodes كيسمعوه الأول"],
    "FORMAT AND RELEASE TERMS: TO BE ANNOUNCED": ["FORMAT ET CONDITIONS DE SORTIE : À ANNONCER", "الصيغة وشروط الإصدار: غادي يتعلنو"],
    "ARTIFACT 07 // DIGITAL + 3D": ["ARTEFACT 07 // NUMÉRIQUE + 3D", "القطعة 07 // رقمية + 3D"],
    "NEURON EMBLEM // 3D SCULPTURE": ["EMBLÈME NEURONE // SCULPTURE 3D", "شعار النيورون // منحوتة 3D"],
    "The liquid-chrome glass-neuron emblem as a digital 3D object, built for screens, AR rooms and print.": ["L'emblème neurone en verre chrome liquide, en objet 3D numérique, pour les écrans, les salles AR et l'impression.", "شعار النيورون بالكروم السائل كجسم 3D رقمي، للشاشات وقاعات AR والطباعة."],
    ".GLB FILE // VIEW IN 3D AND AR": ["FICHIER .GLB // VISIBLE EN 3D ET AR", "ملف .GLB // كيتشاف 3D و AR"],
    "MADE IN-HOUSE // ARTIST-OWNED": ["FAIT MAISON // DÉTENU PAR L'ARTISTE", "مصاوب عندنا // الفنان هو المالك"],
    "RELEASE TERMS: TO BE ANNOUNCED": ["CONDITIONS DE SORTIE : À ANNONCER", "شروط الإصدار: غادي يتعلنو"],
    "ARTIFACT 08 // PHYSICAL": ["ARTEFACT 08 // PHYSIQUE", "القطعة 08 // مادية"],
    "MASTER SIGN // 60 CM": ["ENSEIGNE MASTER // 60 CM", "اللوحة الرئيسية // 60 سم"],
    "The NFFP sign that marks the room. Layered blueprint build, made by hand in Rabat–Salé.": ["L'enseigne NFFP qui marque la salle. Construction en couches façon blueprint, faite à la main à Rabat–Salé.", "لوحة NFFP اللي كتعلم القاعة. تصميم بطبقات بحال blueprint، مصاوبة بالإيد فالرباط–سلا."],
    "60 CM // 5-LAYER BUILD": ["60 CM // CONSTRUCTION EN 5 COUCHES", "60 سم // 5 ديال الطبقات"],
    "OPTIONAL LED EDGE": ["BORD LED EN OPTION", "ضو LED فالحيط (اختياري)"],
    "EDITION AND PRICE: NOT PUBLISHED": ["TIRAGE ET PRIX : NON PUBLIÉS", "عدد النسخ والثمن: ما معلنينش"],
    "BLUECYBIN // CHARACTER LAB": ["BLUECYBIN // LABO DU PERSONNAGE", "BLUECYBIN // مختبر الشخصية"],
    "THE FIRST CHARACTER OF THE NFFP WORLD // ANONYMOUS BY DESIGN": ["LE PREMIER PERSONNAGE DU MONDE NFFP // ANONYME PAR CHOIX", "أول شخصية فعالم NFFP // مجهولة بالقصد"],
    "PROTOTYPE 01 // WORK IN PROGRESS": ["PROTOTYPE 01 // EN COURS", "نموذج 01 // قيد الخدمة"],
    "DRAG TO ROTATE": ["GLISSE POUR TOURNER", "جر باش تدور"],
    "OUTFIT": ["TENUE", "اللبسة"],
    "FIELD OLIVE": ["OLIVE TERRAIN", "زيتوني ميداني"],
    "NEON PUFFER": ["DOUDOUNE NÉON", "جاكيت نيون"],
    "VOID BLACK": ["NOIR VOID", "كحل Void"],
    "SKI MASK": ["PASSE-MONTAGNE", "ماسك التزلج"],
    "PLAIN": ["UNI", "عادي"],
    "NEON": ["NÉON", "نيون"],
    "SLOT": ["FENTE", "فتحة"],
    "THE OUTFIT CHANGES. THE MASK CHANGES. THE IDENTITY DOES NOT.": ["LA TENUE CHANGE. LE MASQUE CHANGE. L'IDENTITÉ NON.", "اللبسة كتبدل. الماسك كيتبدل. الهوية لا."],
    "EARLY CONCEPT BUILT FOR THE NFFP OPEN WORLD. THE FINAL 3D MODEL AND THE PHYSICAL FIGURE ARE STILL IN PRODUCTION.": ["CONCEPT PRÉLIMINAIRE CRÉÉ POUR LE MONDE OUVERT NFFP. LE MODÈLE 3D FINAL ET LA FIGURINE PHYSIQUE SONT ENCORE EN PRODUCTION.", "فكرة أولية للعالم المفتوح ديال NFFP. النموذج 3D النهائي والتمثال المادي مازال قيد الإنتاج."],
    "<- SHOP": ["<- BOUTIQUE", "<- المتجر"],
    "VIEW 3D PROTOTYPE ➔": ["VOIR LE PROTOTYPE 3D ➔", "شوف النموذج 3D ➔"],
    "SHOP": ["BOUTIQUE", "المتجر"],
    "WEB 3.0 // COMING SOON": ["WEB 3.0 // BIENTÔT", "WEB 3.0 // قريبا"],
    "COLLECTIBLES, SONGS AND CHARACTERS ON-CHAIN. ARTIST-OWNED. NOTHING ON THIS PAGE IS OFFERED FOR SALE YET. NO RETURNS ARE PROMISED.": ["COLLECTIONNABLES, SONS ET PERSONNAGES ON-CHAIN. DÉTENUS PAR L'ARTISTE. RIEN SUR CETTE PAGE N'EST ENCORE EN VENTE. AUCUN RENDEMENT N'EST PROMIS.", "مقتنيات وأغاني وشخصيات على البلوكشين. الفنان هو المالك. حتى حاجة فهاد الصفحة ما معروضة للبيع دابا. ما كاين حتى وعد بالأرباح."],
    "ZERO RESTOCKS": ["ZÉRO RÉASSORT", "ما كاين حتى إعادة تخزين"],
    "ONCE 50/50 LOCKS, THE ARCHIVE SEALS PERMANENTLY": ["UNE FOIS 50/50 ATTEINT, L'ARCHIVE SE SCELLE POUR TOUJOURS", "من بعد ما يتعمرو 50/50، الأرشيف كيتسد للأبد"],
    "NO SPECTATORS": ["PAS DE SPECTATEURS", "ما كاين متفرجين"],
    "EVERY ARTIFACT CARRIES ACTIVE FLOOR CLEARANCE": ["CHAQUE ARTEFACT PORTE UNE ACCRÉDITATION FLOOR ACTIVE", "كل قطعة فيها Clearance خدام للقاعة"],
    "DIRECT DESK": ["BUREAU DIRECT", "المكتب المباشر"],
    "NFFP-SYSTEMS.XYZ // NOTHING IS LISTED.": ["NFFP-SYSTEMS.XYZ // RIEN N'EST LISTÉ.", "NFFP-SYSTEMS.XYZ // ما كاين والو معلن."],
    "PORTAL": ["PORTAIL", "البوابة"], "HUB": ["HUB", "HUB"], "GITHUB": ["GITHUB", "GITHUB"], "INSTAGRAM": ["INSTAGRAM", "INSTAGRAM"],
    "COPIED: artifacts@nffp-systems.xyz // INCLUDE PREFERRED SERIAL (01–50) & CITY": ["COPIÉ : artifacts@nffp-systems.xyz // INDIQUE TON NUMÉRO (01–50) & TA VILLE", "تنسخ: artifacts@nffp-systems.xyz // زيد النمرة اللي بغيتي (01–50) والمدينة"]
  };
  var IDX = { en: -1, fr: 0, ar: 1 };
  var origTitle = document.title;

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  function tr(en, lang) {
    if (lang === "en") return en;
    var e = D[norm(en)];
    return e ? e[IDX[lang]] : en;
  }

  var REV = {};
  Object.keys(D).forEach(function (k) { REV[k] = k; D[k].forEach(function (v) { if (!REV[v]) REV[v] = k; }); });
  var nodes = null; // [{n: textNode, key: english key, lead: ws, trail: ws}]
  function collect() {
    nodes = [];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === "SCRIPT" || p === "STYLE" || p === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        return norm(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue, key = REV[norm(t)];
      if (key) nodes.push({ n: n, key: key, lead: t.match(/^\s*/)[0], trail: t.match(/\s*$/)[0] });
    }
  }

  var DESC = {
    en: null,
    fr: "NFFP SYSTEMS est un collectif indépendant de son, de hardware et d'artefacts portables à Rabat–Salé. 50 Nodes seulement. Rien n'est listé.",
    ar: "NFFP SYSTEMS كوليكتيف مستقل ديال الصوت والهاردوير والقطع اللي كتتلبس فالرباط–سلا. 50 Node غير. ما كاين والو معلن."
  };
  var metaDesc = document.querySelector('meta[name="description"]');
  var origDesc = metaDesc && metaDesc.getAttribute("content");

  function apply(lang) {
    nodes = null; collect();
    nodes.forEach(function (o) {
      o.n.nodeValue = o.lead + (lang === "en" ? o.key : D[o.key][IDX[lang]]) + o.trail;
      var par = o.n.parentNode;
      if (lang === "ar") par.setAttribute("dir", "rtl"); else if (par.getAttribute("dir") === "rtl") par.removeAttribute("dir");
    });
    var h = document.documentElement;
    h.setAttribute("lang", lang === "ar" ? "ar-MA" : lang);
    h.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-l]").forEach(function (b) {
      var on = b.getAttribute("data-l") === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (metaDesc && origDesc) metaDesc.setAttribute("content", DESC[lang] || origDesc);
    try { localStorage.setItem("nffp_lang", lang); } catch (e) {}
  }

  function initial() {
    var q = (location.search.match(/[?&]lang=(en|fr|ar)\b/) || [])[1];
    if (q) return q;
    try { var s = localStorage.getItem("nffp_lang"); if (s === "en" || s === "fr" || s === "ar") return s; } catch (e) {}
    var nl = (navigator.language || "en").slice(0, 2).toLowerCase();
    return nl === "fr" ? "fr" : nl === "ar" ? "ar" : "en";
  }

  window.NFFP_I18N = { refresh: function () { apply(document.documentElement.getAttribute("data-lang") || "en"); }, tr: function (en) { return tr(en, document.documentElement.getAttribute("data-lang") || "en"); }, set: apply };
  window.setLang = apply;

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-l]");
    if (b) apply(b.getAttribute("data-l"));
  });
  var start = initial();
  if (start !== "en") apply(start); else { document.documentElement.setAttribute("data-lang", "en"); apply("en"); }
})();
