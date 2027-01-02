/* NFFP SYSTEMS // language switch. One language at a time: EN (default), FR, AR (Moroccan Darija).
   Source text in the HTML is English. Each entry: "english text": ["french", "darija"].
   Darija is written in Arabic script. Brand terms (Node, Signal, Clearance, Drop 001) stay in Latin. */
(function () {
  var D = {
    // ---- broadcast rack
    "Screen": ["Écran", "الشاشة"],
    "Face": ["Visage", "الوجه"],
    "Pulse": ["Pulsation", "النبض"],
    "Root": ["Racine", "الجدر"],
    "Heat": ["Chaleur", "السخونية"],
    "Nerve": ["Nerf", "العصب"],
    "Static": ["Statique", "التشويش"],
    "River": ["Fleuve", "الواد"],
    "Every platform": ["Toutes les plateformes", "كل المنصات"],
    "Volume": ["Volume", "الصوت"],
    "Kick": ["Kick", "الكيك"],
    "Hat": ["Hat", "الهات"],
    "Bass": ["Basse", "الباص"],
    "Tempo": ["Tempo", "السرعة"],
    "Swing": ["Swing", "السوينغ"],
    "Pattern": ["Motif", "النمط"],
    "Pitch": ["Hauteur", "النوطة"],
    "Decay": ["Déclin", "الطول"],
    "Shape": ["Forme", "الشكل"],
    "Cutoff": ["Coupure", "الفلتر"],
    "Resonance": ["Résonance", "الرنين"],
    "Speed": ["Vitesse", "السرعة"],
    "Depth": ["Profondeur", "العمق"],
    "Slow": ["Lent", "بشوية"],
    "Fast": ["Rapide", "بالزربة"],
    "Random": ["Hasard", "الزهر"],
    "Level": ["Niveau", "المستوى"],
    "Colour": ["Couleur", "اللون"],
    "Time": ["Temps", "الوقت"],
    "Echo": ["Écho", "الصدى"],
    "Pitch in": ["Entrée hauteur", "مدخل النوطة"],
    "Cutoff in": ["Entrée coupure", "مدخل الفلتر"],
    "Level in": ["Entrée niveau", "مدخل المستوى"],
    "Echo in": ["Entrée écho", "مدخل الصدى"],
    "peak": ["crête", "القمة"],
    "Unplugged": ["Débranché", "تحيد الكابل"],
    "Play the rack": ["Jouer le rack", "شعل الراك"],
    "Press the emblem. The rack plays.": ["Appuie sur l'emblème. Le rack joue.", "برك على الشعار. الراك كيلعب."],
    "Test signal, played by this rack": ["Signal de test, joué par ce rack", "إشارة تجريبية، كيلعبها هاد الراك"],
    "Book with this face": ["Réserver avec ce visage", "حجز بهاد الوجه"],
    "Turn the knobs. Tap the steps. Pull a cable from Nerve into another module.": ["Tourne les boutons. Touche les pas. Tire un câble de Nerf vers un autre module.", "دور البوطونات. برك على الخطوات. جر كابل من العصب لموديل آخر."],
    "Reset the rack": ["Réinitialiser le rack", "رجع الراك كيف كان"],
    "No faces required. Every artist chooses the face of the signal. We stream once, and the signal goes to every platform at the same time.": ["Aucun visage requis. Chaque artiste choisit le visage du signal. Nous diffusons une fois, et le signal part sur toutes les plateformes en même temps.", "ما خاصش الوجوه. كل فنان كيختار وجه Signal. كنبثو مرة وحدة، وSignal كيمشي لكل المنصات فنفس الوقت."],
    "Unit 01 // Schedule": ["Unité 01 // Programme", "الوحدة 01 // البرنامج"],
    "Unit 02 // Signal chain": ["Unité 02 // Chaîne du signal", "الوحدة 02 // سلسلة Signal"],
    "Unit 03 // Broadcast code": ["Unité 03 // Code de diffusion", "الوحدة 03 // قوانين البث"],
    "CLEARANCE CLOSED": ["CLEARANCE FERMÉE", "Clearance تسدات"],
    "OBSERVE THE SIGNAL": ["OBSERVER LE SIGNAL", "شوف Signal"],
    "WRITE TO ARTIFACTS": ["ÉCRIRE À ARTIFACTS", "كتب لـ ARTIFACTS"],
    "Write to Signal": ["Écrire à Signal", "كتب لـ Signal"],
    "Write to Bookings": ["Écrire à Bookings", "كتب لـ Bookings"],
    "Write to Press": ["Écrire à Press", "كتب لـ Press"],
    "Write to Artifacts": ["Écrire à Artifacts", "كتب لـ Artifacts"],
    "Write to Ops": ["Écrire à Ops", "كتب لـ Ops"],
    "Write to Bluecybin": ["Écrire à Bluecybin", "كتب لـ Bluecybin"],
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
    "01 key = 01 Node": ["01 clé = 01 Node", "01 مفتاح = 01 Node"],
    "No spectators": ["Pas de spectateurs", "ما كاين متفرجين"],
    "Not a club. Not a retail brand.": ["Pas un club. Pas une marque de retail.", "ماشي كلوب. ماشي ماركة ديال البيع."],
    "Rabat–Salé": ["Rabat–Salé", "الرباط–سلا"],

    // ---- home: 01 signal
    "Who we are": ["Qui nous sommes", "شكون حنا"],
    "Sound.": ["Son.", "الصوت."],
    "Hardware.": ["Hardware.", "الهاردوير."],
    "Artifact.": ["Artefact.", "القطعة."],
    "An independent collective operating out of Rabat–Salé. We build sound, analog hardware, artifacts and spatial worlds. Not a club. Not a retail brand.": [
      "Un collectif indépendant basé à Rabat–Salé. Nous construisons du son, du hardware analogique, des artefacts et des espaces. Pas un club. Pas une marque de retail.",
      "كوليكتيف مستقل خدام من الرباط–سلا. كنصاوبو الصوت، الهاردوير الأنالوغ، قطع كتلبس، وفضاءات. ماشي كلوب. ماشي ماركة ديال البيع."],
    "SOUND": ["SON", "الصوت"], "HARDWARE": ["HARDWARE", "الهاردوير"], "ARTIFACT": ["ARTEFACT", "القطعة"], "SPACE": ["ESPACE", "الفضاء"],
    "Unlisted transmissions": ["Transmissions non listées", "إرسالات ماشي معلنة"],
    "Analog, built by hand": ["Analogique, fait main", "أنالوغ، مصاوب بالإيد"],
    "Node key": ["Clé Node", "مفتاح Node"],
    "Closed-door rooms": ["Espaces à huis clos", "قاعات مغلقة"],
    "Artists and creatives we are looking for": ["Artistes et créatifs que nous cherchons", "فنانين ومبدعين كنقلبو عليهم"],
    "Write to us": ["Nous écrire", "كتب لينا"],
    "Write to Nodes": ["Écrire à Nodes", "كتب لـ Nodes"],
    "Door sales": ["Ventes à la porte", "بيع فالباب"],
    "Cameras on the floor": ["Caméras sur le floor", "كاميرات فالقاعة"],

    // ---- home: 02 protocol
    "How you enter": ["Comment entrer", "كيفاش تدخل"],
    "Clearance": ["Clearance", "Clearance"],
    "Node": ["Node", "Node"],
    "Observe. We publish fragments, never a schedule.": ["Observe. Nous publions des fragments, jamais un programme.", "شوف. كننشرو غير مقاطع، عمرنا ما كننشرو البرنامج."],
    "Request access. Every request is verified by hand.": ["Demande l'accès. Chaque demande est vérifiée à la main.", "صيفط الطلب ديالك. كل طلب كيتفحص بالإيد."],
    "Receive your number. Your key is your pass.": ["Reçois ton numéro. Ta clé est ton pass.", "كتاخد النمرة ديالك. المفتاح ديالك هو الـ Pass."],
    "No spectators.": ["Pas de spectateurs.", "ما كاين متفرجين."],
    "Every participant either builds, or enters as a verified Node.": ["Chaque participant construit, ou entre comme Node vérifié.", "كل مشارك إما كيصاوب، ولا كيدخل Node مفحوص."],

    // ---- home: 03 drop
    "Allocation": ["Allocation", "التخصيص"],
    "Node 001–050": ["Node 001–050", "Node 001–050"],
    "Woven QR tag = access key": ["Tag QR tissé = clé d'accès", "بطاقة QR منسوجة = مفتاح الدخول"],
    "One garment. One Node. Numbered 001 to 050.": ["Un vêtement. Un Node. Numéroté de 001 à 050.", "قطعة وحدة. Node وحدة. مرقمة من 001 حتى 050."],
    "Nodes 001 to 050 are the artists and creatives we are looking for.": ["Les Nodes 001 à 050 sont les artistes et créatifs que nous cherchons.", "الـ Nodes من 001 حتى 050 هما الفنانين والمبدعين اللي كنقلبو عليهم."],
    "We are multilingual. This site reads in English, French and Darija, and we speak more languages than these three.": ["Nous sommes multilingues. Ce site se lit en anglais, en français et en darija, et nous parlons d'autres langues que ces trois-là.", "حنا كنهضرو بزاف ديال اللغات. هاد الموقع كيتقرا بالإنجليزية والفرنسية والدارجة، وكنهضرو بلغات خرين من غير هاد التلاتة."],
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
    "Roster": ["Artistes", "الفنانين"],
    "Resident DJ. Analog hardware.": ["DJ résident. Hardware analogique.", "DJ مقيم. هاردوير أنالوغ."],
    "Sound // production": ["Son // production", "الصوت // الإنتاج"],
    "Solo node": ["Node solo", "Node سولو"],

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
    "Sound, visuals, hardware, artifacts, 3D. Send your portfolio and what you build. Spectators need not apply.": ["Son, visuels, hardware, artefacts, 3D. Envoie ton portfolio et ce que tu construis. Les spectateurs s'abstiennent.", "الصوت، الصورة، الهاردوير، القطع الفنية، 3D. صيفط البورتفوليو ديالك وشنو كتصاوب. المتفرجين ماشي هنا."],
    "01 // Signal": ["01 // Signal", "01 // Signal"], "02 // Bookings": ["02 // Réservations", "02 // الحجوزات"], "03 // Nodes": ["03 // Nodes", "03 // Nodes"],
    "04 // Press": ["04 // Presse", "04 // الصحافة"], "05 // Artifacts": ["05 // Artefacts", "05 // القطع"], "06 // Ops": ["06 // Ops", "06 // Ops"],
    "07 // Bluecybin": ["07 // Bluecybin", "07 // Bluecybin"],
    "The human sentiment of the system": ["Le sentiment humain du système", "الإحساس الإنساني ديال السيستيم"],
    "General transmissions": ["Transmissions générales", "رسائل عامة"], "Venues, riders, artists": ["Lieux, riders, artistes", "فضاءات، ريدرز، فنانين"],
    "Builder portfolios": ["Portfolios de builders", "بورتفوليوهات ديال Builders"], "Media and EPK": ["Médias et EPK", "الإعلام وEPK"],
    "Node keys, collectibles": ["Clés Node, collectionnables", "مفاتيح Node، المقتنيات"], "Partnerships, grants, governance": ["Partenariats, subventions, gouvernance", "الشراكات، الدعم، الحكامة"],

    // ---- broadcast
    "Portal": ["Portail", "البوابة"],
    "Broadcast": ["Diffusion", "البث"],
    "Unit 01 // Main output": ["Unité 01 // Sortie principale", "الوحدة 01 // المخرج الرئيسي"],
    "Broadcast channel": ["Chaîne de diffusion", "قناة البث"],
    "Live shows and DJ mixes from Rabat–Salé, on every major platform at once. The floor stays private. The signal does not.": ["Shows en direct et mixes DJ depuis Rabat–Salé, sur toutes les grandes plateformes en même temps. Le floor reste privé. Le signal, non.", "شوهات مباشرة وميكسات DJ من الرباط–سلا، فجميع المنصات الكبيرة فنفس الوقت. القاعة كتبقى خاصة. Signal لا."],
    "Off air": ["Hors antenne", "طافي"],
    "On air": ["À l'antenne", "شاعل"],
    "Waveform": ["Forme d'onde", "موجة الصوت"],
    "Spectrum": ["Spectre", "السبكتروم"],
    "Sigil": ["Sigil", "Sigil"],
    "Gear cam": ["Cam matériel", "كاميرا المعدات"],
    "Masked": ["Masqué", "بالقناع"],
    "Void": ["Vide", "الفراغ"],
    "Oscilloscope trace of the live audio.": ["Tracé oscilloscope de l'audio en direct.", "خط الأوسيلوسكوب ديال الصوت المباشر."],
    "Level bars across the frequency range.": ["Barres de niveau sur toute la plage de fréquences.", "عواميد المستوى على جميع الترددات."],
    "The NFFP mark, pulsing with the kick.": ["La marque NFFP, qui pulse avec le kick.", "علامة NFFP، كتنبض مع الكيك."],
    "Close-up of hands, decks, knobs and cables. Faces out of frame.": ["Gros plan sur les mains, les platines, les boutons et les câbles. Pas de visages dans le cadre.", "قريب على الإيدين، الدك، الأزرار والكابلات. بلا وجوه فالكادر."],
    "Artist on camera behind a mask or as a silhouette.": ["Artiste à la caméra derrière un masque ou en silhouette.", "الفنان قدام الكاميرا بقناع ولا كسيلويت."],
    "Black screen, audio only. Pure signal.": ["Écran noir, audio seulement. Signal pur.", "شاشة كحلة، غير الصوت. Signal صافي."],
    "Next transmission: to be announced": ["Prochaine transmission : à annoncer", "الإرسال الجاي: غادي يتعلن"],
    "Next transmission:": ["Prochaine transmission :", "الإرسال الجاي:"],
    "Transmission in progress": ["Transmission en cours", "الإرسال خدام دابا"],
    "Unlisted": ["Non listé", "ماشي معلن"],
    "Camera input": ["Entrée caméra", "مدخل الكاميرا"],
    "Hands and gear only": ["Mains et matériel seulement", "غير الإيدين والمعدات"],
    "Mask or silhouette": ["Masque ou silhouette", "قناع ولا سيلويت"],
    "Audio only": ["Audio seulement", "غير الصوت"],
    "The preview runs on a simulated signal until a transmission is on air.": ["L'aperçu tourne sur un signal simulé jusqu'à ce qu'une transmission soit à l'antenne.", "المعاينة كتخدم بسيجنال تقليدي حتى يبدا إرسال مباشر."],
    "Unit 02 // Face of the signal": ["Unité 02 // Visage du signal", "الوحدة 02 // وجه الـ Signal"],
    "Artist selects": ["L'artiste choisit", "الفنان كيختار"],
    "Every artist chooses the face of the signal.": ["Chaque artiste choisit le visage du signal.", "كل فنان كيختار وجه الـ Signal."],
    "No faces required. Pick how a show looks, turn the knob to preview it, and send your choice with your booking.": ["Aucun visage requis. Choisis l'aspect d'un show, tourne le bouton pour le prévisualiser et envoie ton choix avec ta réservation.", "ما كاين حتى ضرورة للوجه. اختار كيفاش غادي يبان الشو، دور الزر باش تشوفو، وصيفط اختيارك مع الحجز."],
    "Bookings": ["Réservations", "الحجوزات"],
    "Unit 03 // Patchbay": ["Unité 03 // Patchbay", "الوحدة 03 // Patchbay"],
    "One source, every platform": ["Une source, toutes les plateformes", "مصدر واحد، جميع المنصات"],
    "One source. Every platform.": ["Une source. Toutes les plateformes.", "مصدر واحد. جميع المنصات."],
    "We stream once and the signal is split to every major platform at the same time. Watch where you already are.": ["Nous diffusons une seule fois et le signal est réparti vers toutes les grandes plateformes en même temps. Regarde là où tu es déjà.", "كنبثو مرة وحدة والـ Signal كيتقسم على جميع المنصات الكبيرة فنفس الوقت. شوف فين نتا ديجا."],
    "Channel open": ["Chaîne ouverte", "القناة مفتوحة"],
    "Not patched yet": ["Pas encore branché", "باقي ما تربطاتش"],
    "Unit 04 // Schedule": ["Unité 04 // Programme", "الوحدة 04 // البرنامج"],
    "Rabat time": ["Heure de Rabat", "توقيت الرباط"],
    "Next transmissions": ["Prochaines transmissions", "الإرسالات الجاية"],
    "No transmission scheduled. Signal off.": ["Aucune transmission prévue. Signal éteint.", "ما كاين حتى إرسال مبرمج. Signal طافي."],
    "Unit 05 // Signal chain": ["Unité 05 // Chaîne du signal", "الوحدة 05 // سلسلة الـ Signal"],
    "Where this goes": ["Où ça va", "فين غادي هادشي"],
    "The channel grows in stages.": ["La chaîne grandit par étapes.", "القناة كتكبر بمراحل."],
    "Stage 01": ["Étape 01", "المرحلة 01"],
    "Stage 02": ["Étape 02", "المرحلة 02"],
    "Stage 03": ["Étape 03", "المرحلة 03"],
    "Stage 04": ["Étape 04", "المرحلة 04"],
    "Live shows and DJ mixes": ["Shows en direct et mixes DJ", "شوهات مباشرة وميكسات DJ"],
    "Resident and guest sets, streamed live from Rabat–Salé.": ["Sets résidents et invités, diffusés en direct depuis Rabat–Salé.", "سيتات ديال المقيمين والضيوف، مباشرة من الرباط–سلا."],
    "Now": ["Maintenant", "دابا"],
    "Replays and mix archive": ["Replays et archive des mixes", "الإعادات وأرشيف الميكسات"],
    "Every set kept as an audio mix and a replay.": ["Chaque set conservé en mix audio et en replay.", "كل سيت كيتحفظ كميكس صوتي وكإعادة."],
    "Next": ["Ensuite", "من بعد"],
    "Podcast": ["Podcast", "بودكاست"],
    "A recurring series, published to every major podcast app.": ["Une série récurrente, publiée sur toutes les grandes applis de podcast.", "سلسلة دورية، كتنشر فجميع تطبيقات البودكاست الكبيرة."],
    "Planned": ["Prévu", "مبرمج"],
    "Scheduled broadcast": ["Diffusion programmée", "بث مبرمج"],
    "A programmed channel with fixed slots, like a radio station.": ["Une chaîne programmée avec des créneaux fixes, comme une radio.", "قناة مبرمجة بأوقات ثابتة، بحال راديو."],
    "Unit 06 // Broadcast code": ["Unité 06 // Code de diffusion", "الوحدة 06 // قوانين البث"],
    "Rules of the channel": ["Règles de la chaîne", "قوانين القناة"],
    "Broadcast code": ["Code de diffusion", "قوانين البث"],
    "Public signal, private floor": ["Signal public, floor privé", "Signal عام، القاعة خاصة"],
    "Broadcasts are open to everyone. Closed-door rooms stay closed.": ["Les diffusions sont ouvertes à tous. Les salles à huis clos restent closes.", "البث مفتوح للجميع. القاعات المغلقة كتبقى مغلقة."],
    "No faces required": ["Aucun visage requis", "ما كاين ضرورة للوجه"],
    "Artists choose their own face of the signal. Identities stay with the artist.": ["Les artistes choisissent leur propre visage du signal. Les identités restent à l'artiste.", "الفنانين كيختارو وجه الـ Signal ديالهم. الهوية كتبقى عند الفنان."],
    "Original or cleared music only": ["Musique originale ou libre de droits uniquement", "غير موسيقى أصلية ولا مرخصة"],
    "Platforms mute or remove unlicensed tracks. We play our own sound, our artists' sound and music we have cleared.": ["Les plateformes coupent ou retirent les morceaux non licenciés. Nous jouons notre propre son, celui de nos artistes et la musique que nous avons validée.", "المنصات كتكتم ولا كتحيد الأغاني بلا ترخيص. حنا كنشغلو الصوت ديالنا، ديال الفنانين ديالنا والموسيقى اللي مرخصة."],

    // ---- partners
    "Partners": ["Partenaires", "الشركاء"],
    "Unit 01 // Partner door": ["Unité 01 // Porte partenaires", "الوحدة 01 // باب الشركاء"],
    "Three lanes, one door": ["Trois voies, une porte", "ثلاث طرق، باب واحد"],
    "Partner door": ["Porte partenaires", "باب الشركاء"],
    "NFFP SYSTEMS is an independent, artist-led cultural project in Rabat–Salé, becoming a non-profit association. We make music, host listening sessions and showcases, train young people with professionals, and work with people who respect how we work.": ["NFFP SYSTEMS est un projet culturel indépendant, porté par des artistes, à Rabat–Salé, en voie de devenir une association à but non lucratif. Nous faisons de la musique, organisons des séances d'écoute et des vitrines, formons les jeunes avec des professionnels, et travaillons avec celles et ceux qui respectent notre façon de faire.", "NFFP SYSTEMS مشروع ثقافي مستقل يقوده فنانون فالرباط–سلا، وغادي يولي جمعية بلا ربح. كنصاوبو الموسيقى، كننظمو جلسات الاستماع وعروض المواهب، وكنكونو الشباب مع محترفين، وكنخدمو مع اللي كيحترم طريقة خدمتنا."],
    "Pick the lane that fits. One message is enough.": ["Choisis la voie qui te correspond. Un message suffit.", "اختار الطريق اللي كيناسبك. رسالة وحدة كافية."],
    "Lane 01": ["Voie 01", "الطريق 01"],
    "Lane 02": ["Voie 02", "الطريق 02"],
    "Lane 03": ["Voie 03", "الطريق 03"],
    "Sponsors": ["Sponsors", "الرعاة"],
    "Institutions": ["Institutions", "المؤسسات"],
    "Collabs": ["Collabs", "التعاون"],
    "Sponsors and brands": ["Sponsors et marques", "الرعاة والعلامات"],
    "Back a broadcast, a series or a room. Your name sits beside the work, never over it. No pitch in the middle of a set.": ["Soutiens une diffusion, une série ou une salle. Ton nom se place à côté du travail, jamais par-dessus. Pas de pitch au milieu d'un set.", "دعم بث ولا سلسلة ولا قاعة. سميتك كتكون حداها الخدمة، ماشي فوقها. ما كاين حتى إشهار وسط السيت."],
    "Write to sponsors": ["Écrire aux sponsors", "كتب للرعاة"],
    "Grants and institutions": ["Subventions et institutions", "الدعم والمؤسسات"],
    "Cultural funds, residencies, venues and programmes. Our legal base is being filed, and the documents follow on request once it is complete.": ["Fonds culturels, résidences, lieux et programmes. Notre base juridique est en cours de dépôt, et les documents suivent sur demande dès qu'elle est complète.", "صناديق ثقافية، إقامات، فضاءات وبرامج. الأساس القانوني ديالنا كيتودع دابا، والوثائق كنصيفطوها عند الطلب منين يكمل."],
    "Write to institutions": ["Écrire aux institutions", "كتب للمؤسسات"],
    "Artists, collectives and venues": ["Artistes, collectifs et lieux", "فنانين، كوليكتيفات وفضاءات"],
    "Co-releases, guest mixes, shared rooms and bookings. Send a link to your work and what you propose.": ["Co-sorties, mixes invités, salles partagées et bookings. Envoie un lien vers ton travail et ce que tu proposes.", "إصدارات مشتركة، ميكسات ضيوف، قاعات مشتركة وحجوزات. صيفط ليان ديال خدمتك وشنو كتقترح."],
    "Write to bookings": ["Écrire aux bookings", "كتب للحجوزات"],
    "Unit 02 // How we work": ["Unité 02 // Notre façon de faire", "الوحدة 02 // كيفاش كنخدمو"],
    "Three rules": ["Trois règles", "ثلاث قواعد"],
    "What you can expect.": ["Ce que tu peux attendre.", "شنو تقدر تتسنى."],
    "Anonymous by design": ["Anonyme par choix", "مجهول بالقصد"],
    "We show the work, not faces. Every artist chooses the face of the signal.": ["Nous montrons le travail, pas les visages. Chaque artiste choisit le visage du signal.", "كنبينو الخدمة، ماشي الوجوه. كل فنان كيختار وجه الـ Signal ديالو."],
    "Clear music": ["Musique libre", "موسيقى مرخصة"],
    "We play original sound and music we have cleared with its owners.": ["Nous jouons du son original et de la musique dont nous avons obtenu l'accord.", "كنديرو صوت أصلي وموسيقى اللي خدينا فيها الإذن من أصحابها."],
    "Sound first": ["Le son d'abord", "الصوت الأول"],
    "The room is for the music. Nothing else is sold inside it.": ["La salle est pour la musique. Rien d'autre n'y est vendu.", "القاعة للموسيقى. ما كاين حتى شي حاجة أخرى كتتباع فيها."],
    "Unit 03 // Where we are": ["Unité 03 // Où nous en sommes", "الوحدة 03 // فين وصلنا"],
    "Stated plainly": ["Dit simplement", "بوضوح"],
    "Early, and honest about it.": ["Tôt, et honnête là-dessus.", "مازال بكري، وصرحاء فهادشي."],
    "Legal base": ["Base juridique", "الأساس القانوني"],
    "In filing": ["En dépôt", "كيتودع"],
    "The association papers are being prepared for the local authority.": ["Les papiers de l'association sont en préparation pour l'autorité locale.", "أوراق الجمعية كيتحضرو للسلطة المحلية."],
    "Page live": ["Page en ligne", "الصفحة خدامة"],
    "The first transmission date is to be announced.": ["La date de la première transmission sera annoncée.", "تاريخ أول إرسال غادي يتعلن."],
    "First EP": ["Premier EP", "أول EP"],
    "Static Before the Signal is heard by Nodes first.": ["Static Before the Signal est écouté d'abord par les Nodes.", "Static Before the Signal كيسمعوه Nodes الأول."],
    "Press kit, sponsorship pack and grants pack are sent on request.": ["Le kit presse, le pack sponsoring et le pack subventions sont envoyés sur demande.", "ملف الصحافة وملف الرعاية وملف الدعم كيتصيفطو عند الطلب."],
    "Ask for the press kit": ["Demander le kit presse", "طلب ملف الصحافة"],
    "End of log 003 // NFFP SYSTEMS // #Sale #Rabat": ["Fin du journal 003 // NFFP SYSTEMS // #Sale #Rabat", "نهاية السجل 003 // NFFP SYSTEMS // #Sale #Rabat"],

    // ---- clearance
    "Gate status": ["État de la porte", "حالة الباب"],
    "Sealed": ["Scellée", "مسدودة"],
    "Clearance closed": ["Clearance fermée", "Clearance تسدات"],
    "Clearance is closed. Nodes will be contacted before any announcement.": ["La clearance est fermée. Les Nodes seront contactés avant toute annonce.", "الـ Clearance تسدات. Nodes غادي نتواصلو معاهم قبل أي إعلان."],
    "Keep an eye on our social to stay connected to the signal.": ["Garde un œil sur nos réseaux pour rester connecté au signal.", "بقا تتبع الشبكات الاجتماعية ديالنا باش تبقى مربوط مع الـ Signal."],
    "Gate sealed // NFFP SYSTEMS // #Sale #Rabat": ["Porte scellée // NFFP SYSTEMS // #Sale #Rabat", "الباب مسدود // NFFP SYSTEMS // #Sale #Rabat"],

    "Node access": ["Accès Node", "دخول Node"],
    "Numbered membership passes": ["Pass de membre numérotés", "بطاقات عضوية مرقمة"],
    "Key = access": ["Clé = accès", "المفتاح = الدخول"],
    "<- NODE ACCESS": ["<- ACCÈS NODE", "<- دخول Node"],
    "NODE ACCESS": ["ACCÈS NODE", "دخول Node"],
    // ---- shop
    "<- PORTAL": ["<- PORTAIL", "<- البوابة"],
    "ARTIFACTS // 34.02° N, 6.84° W": ["ARTEFACTS // 34.02° N, 6.84° W", "القطع // 34.02° N, 6.84° W"],
    "ARTIFACT & NODE ALLOCATION": ["ALLOCATION ARTEFACTS & NODES", "تخصيص القطع و Nodes"],
    "01 KEY = 01 NODE // STRICTLY 50/50": ["01 CLÉ = 01 NODE // STRICTEMENT 50/50", "01 مفتاح = 01 Node // 50/50 بالضبط"],
    "ARTIFACT 01 // PHYSICAL": ["ARTEFACT 01 // PHYSIQUE", "القطعة 01 // مادية"],
    "EDITION: 01/50 — 50/50": ["ÉDITION : 01/50 — 50/50", "الإصدار: 01/50 — 50/50"],
    "SERIALIZED TAG // 01/50–50/50 // RABAT–SALÉ": ["TAG SÉRIALISÉ // 01/50–50/50 // RABAT–SALÉ", "بطاقة مرقمة // 01/50–50/50 // الرباط–سلا"],
    "DROP 001 // NUMBERED NODE GARMENT": ["DROP 001 // VÊTEMENT NODE NUMÉROTÉ", "DROP 001 // قطعة Node مرقمة"],
    "The garment is the membership pass for Nodes 001 to 050, the artists and creatives we are looking for. Each one is individually numbered and grants verified entry to closed-door rooms and unlisted sound transmissions.": ["Le vêtement est le pass de membre des Nodes 001 à 050, les artistes et créatifs que nous cherchons. Chacun est numéroté et donne accès aux salles privées et aux transmissions sonores non listées.", "القطعة هي بطاقة العضوية ديال الـ Nodes من 001 حتى 050، الفنانين والمبدعين اللي كنقلبو عليهم. كل وحدة مرقمة وكتعطي الدخول للقاعات المغلقة والإرسالات الصوتية اللي ماشي معلنة."],
    "INDIVIDUALLY NUMBERED CHASSIS (01/50 TO 50/50)": ["CHÂSSIS NUMÉROTÉS INDIVIDUELLEMENT (01/50 À 50/50)", "كل قطعة مرقمة بوحدها (من 01/50 حتى 50/50)"],
    "INCLUDES VERIFIED ACCESS NODE PASS FOR PRIVATE ROOMS": ["INCLUT UN PASS NODE VÉRIFIÉ POUR LES SALLES PRIVÉES", "فيها Pass ديال Node مفحوص للقاعات الخاصة"],
    "LOCAL HANDOFF IN RABAT–SALÉ OR TRACKED DISPATCH": ["REMISE EN MAIN PROPRE À RABAT–SALÉ OU ENVOI SUIVI", "التسليم باليد فالرباط–سلا ولا شحن بالتتبع"],
    "REQUEST SERIAL ALLOCATION ➔ ARTIFACTS": ["DEMANDER UN NUMÉRO ➔ ARTIFACTS", "طلب النمرة ➔ ARTIFACTS"],
    "VERIFY AVAILABILITY VIA DM @NFFP.SYSTEMS": ["VÉRIFIER LA DISPONIBILITÉ PAR DM @NFFP.SYSTEMS", "تأكد من التوفر فالـ DM @NFFP.SYSTEMS"],
    "ARTIFACT 02 // DIGITAL + XR": ["ARTEFACT 02 // NUMÉRIQUE + XR", "القطعة 02 // رقمية + XR"],
    "COMING SOON": ["BIENTÔT", "قريبا"],
    "ERC-1155 // BASE & POLYGON // 3D + AUDIO KEY": ["ERC-1155 // BASE & POLYGON // CLÉ 3D + AUDIO", "ERC-1155 // BASE & POLYGON // مفتاح 3D + صوت"],
    "GENESIS ACCESS NODE (50/50 TOKEN)": ["NODE D'ACCÈS GENESIS (JETON 50/50)", "GENESIS ACCESS NODE (توكن 50/50)"],
    "Cryptographic access key on Base / Polygon pairing the 3D liquid-chrome neuron emblem with token-gated audio logs and priority Node clearance.": ["Clé d'accès cryptographique sur Base / Polygon associant l'emblème 3D chrome liquide aux archives audio privées et à la priorité Node.", "مفتاح دخول مشفر على Base / Polygon كيجمع الشعار 3D كروم سائل مع تسجيلات صوتية خاصة وأولوية ديال Node."],
    "01 TOKEN = 01 ACCESS NODE (HARD-CAPPED AT 50)": ["01 JETON = 01 NODE D'ACCÈS (PLAFOND FIXE : 50)", "01 توكن = 01 Node ديال الدخول (الحد 50 ما كيتعداش)"],
    "UNLOCKS UNLISTED TRANSMISSIONS & SPATIAL/AR ROOMS": ["DÉBLOQUE LES TRANSMISSIONS NON LISTÉES & SALLES SPATIALES/AR", "كيفتح الإرسالات الخاصة وقاعات AR"],
    "LOW-GAS EVM DEPLOYMENT (BASE / POLYGON)": ["DÉPLOIEMENT EVM À FAIBLES FRAIS (BASE / POLYGON)", "نشر EVM بغاز قليل (BASE / POLYGON)"],
    "MINT PORTAL // COMING SOON": ["PORTAIL MINT // BIENTÔT", "بوابة MINT // قريبا"],
    "COPY THE ARTIFACTS ADDRESS": ["COPIER L'ADRESSE ARTIFACTS", "نسخ عنوان ARTIFACTS"],
    "ARTIFACT 03 // PHYSICAL": ["ARTEFACT 03 // PHYSIQUE", "القطعة 03 // مادية"],
    "STATUS: COMING SOON": ["STATUT : BIENTÔT", "الحالة: قريبا"],
    "3D PRINT // RENDER PENDING": ["IMPRESSION 3D // RENDU EN ATTENTE", "طباعة 3D // الصورة غادي توصل"],
    "BLUECYBIN CHARACTER // FIRST PROTOTYPE": ["PERSONNAGE BLUECYBIN // PREMIER PROTOTYPE", "شخصية Bluecybin // أول نموذج"],
    "BLUECYBIN // 3D-PRINTED CHARACTER": ["BLUECYBIN // PERSONNAGE IMPRIMÉ EN 3D", "BLUECYBIN // شخصية مطبوعة 3D"],
    "The resident DJ as a physical collectible, printed and finished in Rabat–Salé. The first character of the NFFP world.": ["Le DJ résident en objet collectionnable, imprimé et fini à Rabat–Salé. Le premier personnage du monde NFFP.", "الـ DJ المقيم بصيغة قطعة مقتنيات، مطبوعة ومكملة فالرباط–سلا. أول شخصية فعالم NFFP."],
    "PHYSICAL FIGURE, 3D-PRINTED": ["FIGURINE PHYSIQUE, IMPRIMÉE EN 3D", "تمثال مادي، مطبوع 3D"],
    "EDITION SIZE AND FINISH: TO BE ANNOUNCED": ["TIRAGE ET FINITION : À ANNONCER", "عدد النسخ والتشطيب: غادي يتعلنو"],
    "NO SALE OPEN // NO PRICE PUBLISHED": ["AUCUNE VENTE OUVERTE // AUCUN PRIX PUBLIÉ", "ما كاين حتى بيع مفتوح // ما كاين حتى ثمن معلن"],
    "GET NOTIFIED ➔ ARTIFACTS": ["ÊTRE PRÉVENU ➔ ARTIFACTS", "توصل بالخبر ➔ ARTIFACTS"],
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
    "ADDRESS COPIED // INCLUDE PREFERRED SERIAL (01–50) & CITY": ["ADRESSE COPIÉE // INDIQUE TON NUMÉRO (01–50) & TA VILLE", "تنسخ العنوان // زيد النمرة اللي بغيتي (01–50) والمدينة"]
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
    fr: "NFFP SYSTEMS est un collectif indépendant de son, de hardware et d'artefacts à Rabat–Salé. 50 Nodes seulement. Rien n'est listé.",
    ar: "NFFP SYSTEMS كوليكتيف مستقل ديال الصوت والهاردوير والقطع الفنية فالرباط–سلا. 50 Node غير. ما كاين والو معلن."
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
