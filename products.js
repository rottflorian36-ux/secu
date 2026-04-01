// ============================================
// CHANVRE VERT CBC - Product Database
// ============================================

const PRODUCTS = [
    // ========================
    // FLEURS CBC
    // ========================
    {
        id: 'f1',
        name: 'Bubba Kush',
        category: 'fleurs-cbc',
        categoryLabel: 'Fleurs CBC',
        desc: 'Fleur CBC aux notes terreuses et caf\u00e9, structure dense et r\u00e9sineuse.',
        badge: 'popular',
        emoji: '\ud83c\udf3f',
        options: ['1g', '3g', '5g', '10g', '25g', '50g'],
        prices: ['8.90\u20ac', '22.90\u20ac', '34.90\u20ac', '59.90\u20ac', '129.90\u20ac', '229.90\u20ac']
    },
    {
        id: 'f2',
        name: 'Amn\u00e9sia 3.0',
        category: 'fleurs-cbc',
        categoryLabel: 'Fleurs CBC',
        desc: 'Classique revisit\u00e9 aux agrumes et citron vert, teneur CBC optimis\u00e9e.',
        badge: 'new',
        emoji: '\ud83c\udf4b',
        options: ['1g', '3g', '5g', '10g', '25g', '50g'],
        prices: ['8.90\u20ac', '22.90\u20ac', '34.90\u20ac', '59.90\u20ac', '129.90\u20ac', '229.90\u20ac']
    },
    {
        id: 'f3',
        name: 'Cake Berry',
        category: 'fleurs-cbc',
        categoryLabel: 'Fleurs CBC',
        desc: 'Bouquet gourmand de fruits rouges et p\u00e2tisserie, reflets violets.',
        badge: 'new',
        emoji: '\ud83c\udf70',
        options: ['1g', '3g', '5g', '10g', '25g', '50g'],
        prices: ['8.90\u20ac', '22.90\u20ac', '34.90\u20ac', '59.90\u20ac', '129.90\u20ac', '229.90\u20ac']
    },
    {
        id: 'f4',
        name: 'Northern Lights',
        category: 'fleurs-cbc',
        categoryLabel: 'Fleurs CBC',
        desc: 'L\u00e9gende du chanvre aux ar\u00f4mes de pin et bois pr\u00e9cieux, r\u00e9sine g\u00e9n\u00e9reuse.',
        badge: 'popular',
        emoji: '\u2728',
        options: ['1g', '3g', '5g', '10g', '25g', '50g'],
        prices: ['9.90\u20ac', '24.90\u20ac', '37.90\u20ac', '64.90\u20ac', '139.90\u20ac', '249.90\u20ac']
    },

    // ========================
    // RESINES CBC
    // ========================
    {
        id: 'r1',
        name: 'Ice O Lator',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'Extraction eau glac\u00e9e, puret\u00e9 cristalline, saveurs fra\u00eeches.',
        badge: 'popular',
        emoji: '\u2744\ufe0f',
        options: ['1g', '3g', '5g', '10g', '25g', '50g'],
        prices: ['9.90\u20ac', '25.90\u20ac', '39.90\u20ac', '69.90\u20ac', '149.90\u20ac', '269.90\u20ac']
    },
    {
        id: 'r2',
        name: 'Piatella',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'R\u00e9sine artisanale press\u00e9e \u00e0 la main, ar\u00f4mes \u00e9pic\u00e9s et bois\u00e9s.',
        badge: 'popular',
        emoji: '\ud83d\udfe4',
        options: ['1g', '3g', '5g', '10g', '25g', '50g'],
        prices: ['10.90\u20ac', '27.90\u20ac', '42.90\u20ac', '74.90\u20ac', '159.90\u20ac', '289.90\u20ac']
    },
    {
        id: 'r3',
        name: 'Avatar Piatella',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'Teinte bleut\u00e9e unique, notes fruit\u00e9es et florales.',
        badge: 'new',
        emoji: '\ud83d\udd35',
        options: ['1g', '3g', '5g', '10g'],
        prices: ['11.90\u20ac', '29.90\u20ac', '44.90\u20ac', '79.90\u20ac']
    },
    {
        id: 'r4',
        name: 'Mousseux',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'Texture l\u00e9g\u00e8re et a\u00e9rienne, ar\u00f4mes de miel et herbes aromatiques.',
        badge: 'new',
        emoji: '\ud83c\udf6f',
        options: ['1g', '3g', '5g', '10g'],
        prices: ['10.90\u20ac', '27.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'r5',
        name: 'Strawberry Piatella',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'Parfum de fraise m\u00fbre, couleur ros\u00e9e et texture cr\u00e9meuse.',
        badge: 'new',
        emoji: '\ud83c\udf53',
        options: ['1g', '3g', '5g', '10g'],
        prices: ['11.90\u20ac', '29.90\u20ac', '44.90\u20ac', '79.90\u20ac']
    },
    {
        id: 'r6',
        name: 'White Piatella',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'Puret\u00e9 \u00e0 l\'\u00e9tat brut, notes de vanille et cr\u00e8me, teinte nacr\u00e9e.',
        badge: null,
        emoji: '\u26aa',
        options: ['1g', '3g', '5g', '10g'],
        prices: ['12.90\u20ac', '32.90\u20ac', '49.90\u20ac', '89.90\u20ac']
    },
    {
        id: 'r7',
        name: 'Purple Piatella',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'Robe pourpre, ar\u00f4mes de raisin noir et bois de santal.',
        badge: 'new',
        emoji: '\ud83d\udfe3',
        options: ['1g', '3g', '5g', '10g'],
        prices: ['11.90\u20ac', '29.90\u20ac', '44.90\u20ac', '79.90\u20ac']
    },
    {
        id: 'r8',
        name: 'Pineapple Piatella',
        category: 'resines-cbc',
        categoryLabel: 'R\u00e9sines CBC',
        desc: 'Profil fruit\u00e9 et exotique, notes d\'ananas m\u00fbr, texture souple et premium.',
        badge: 'new',
        emoji: '\ud83c\udf4d',
        options: ['1g', '3g', '5g', '10g'],
        prices: ['11.90\u20ac', '29.90\u20ac', '44.90\u20ac', '79.90\u20ac']
    },

    // ========================
    // VAPES CBC
    // ========================
    {
        id: 'v1',
        name: 'Pods CBC',
        category: 'vapes-cbc',
        categoryLabel: 'Vapes CBC',
        desc: 'Kit pod CBC pr\u00e9rempli, design \u00e9l\u00e9gant et discret.',
        badge: null,
        emoji: '\ud83d\udca8',
        options: ['Kit 1 pod', 'Kit 2 pods', 'Kit 3 pods'],
        prices: ['19.90\u20ac', '34.90\u20ac', '47.90\u20ac']
    },
    {
        id: 'v2',
        name: 'Recharges Pods CBC',
        category: 'vapes-cbc',
        categoryLabel: 'Vapes CBC',
        desc: 'Cartouches de remplacement CBC, compatibles avec nos pods.',
        badge: null,
        emoji: '\ud83d\udd0b',
        options: ['Pack 2', 'Pack 4', 'Pack 6'],
        prices: ['14.90\u20ac', '26.90\u20ac', '36.90\u20ac']
    },

    // ========================
    // PRE-ROLLS CBC
    // ========================
    {
        id: 'p1',
        name: 'Pre-roll Royal CBC',
        category: 'prerolls-cbc',
        categoryLabel: 'Pre-rolls CBC',
        desc: 'Pre-roll CBC de premi\u00e8re qualit\u00e9, combustion r\u00e9guli\u00e8re et ar\u00f4mes intenses.',
        badge: 'popular',
        emoji: '\ud83d\udcab',
        options: ['x1', 'x3', 'x6'],
        prices: ['4.90\u20ac', '12.90\u20ac', '22.90\u20ac']
    },
    {
        id: 'p2',
        name: 'Display 48 C\u00f4nes CBC',
        category: 'prerolls-cbc',
        categoryLabel: 'Pre-rolls CBC',
        desc: 'Display de 48 c\u00f4nes CBC pr\u00e9-roul\u00e9s pour la revente en boutique.',
        badge: null,
        emoji: '\ud83d\udce6',
        options: ['1 display', '2 displays'],
        prices: ['149.90\u20ac', '269.90\u20ac']
    },

    // ========================
    // MUSCIMOL
    // ========================
    {
        id: 'm1',
        name: 'Sirop Muscimol Strawberry',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Sirop muscimol saveur fraise, dosage pr\u00e9cis et texture soyeuse.',
        badge: null,
        emoji: '\ud83c\udf53',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'm2',
        name: 'Sirop Muscimol Peach Velvet',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Douceur velout\u00e9e de p\u00eache, \u00e9quilibre parfait entre fruit\u00e9 et subtilit\u00e9.',
        badge: null,
        emoji: '\ud83c\udf51',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'm3',
        name: 'Sirop Muscimol Lemon Detox',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Fra\u00eecheur citronn\u00e9e vivifiante, mariage acidit\u00e9 et d\u00e9tente.',
        badge: 'popular',
        emoji: '\ud83c\udf4b',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'm4',
        name: 'Sirop Muscimol Fresh Mint',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Vague de fra\u00eecheur menthol\u00e9e, sensation apaisante et revitalisante.',
        badge: null,
        emoji: '\ud83c\udf3f',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'm5',
        name: 'Gummies Muscimol 5mg',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Gummies muscimol 5mg, dosage pr\u00e9cis et emballage pratique.',
        badge: 'new',
        emoji: '\ud83c\udf6c',
        options: ['x10', 'x20', 'x50'],
        prices: ['19.90\u20ac', '34.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'm6',
        name: 'Pods Muscimol 50mg',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Pod muscimol 50mg, saveur Amnesia, format compact.',
        badge: 'new',
        emoji: '\ud83d\udca8',
        options: ['x1', 'x2', 'x5'],
        prices: ['24.90\u20ac', '44.90\u20ac', '99.90\u20ac']
    },
    {
        id: 'm7',
        name: 'Pods Muscimol 20mg',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Pod muscimol 20mg, dosage mod\u00e9r\u00e9 id\u00e9al pour l\'initiation.',
        badge: 'new',
        emoji: '\ud83d\udca8',
        options: ['x1', 'x2', 'x5'],
        prices: ['19.90\u20ac', '34.90\u20ac', '79.90\u20ac']
    },
    {
        id: 'm8',
        name: 'Recharges Pods Muscimol 50mg',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Recharge pod muscimol 50mg, format \u00e9conomique.',
        badge: null,
        emoji: '\ud83d\udd0b',
        options: ['Pack 2', 'Pack 4', 'Pack 6'],
        prices: ['22.90\u20ac', '39.90\u20ac', '54.90\u20ac']
    },
    {
        id: 'm9',
        name: 'Recharges Pods Muscimol 20mg',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Recharge pod muscimol 20mg, dosage mod\u00e9r\u00e9 et \u00e9conomique.',
        badge: null,
        emoji: '\ud83d\udd0b',
        options: ['Pack 2', 'Pack 4', 'Pack 6'],
        prices: ['17.90\u20ac', '31.90\u20ac', '44.90\u20ac']
    },
    {
        id: 'm10',
        name: 'Pre-roll Royal Muscimol',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Pre-roll muscimol pr\u00eat \u00e0 l\'emploi, display professionnel.',
        badge: 'new',
        emoji: '\ud83d\udcab',
        options: ['x1', 'x3', 'x6'],
        prices: ['6.90\u20ac', '17.90\u20ac', '32.90\u20ac']
    },
    {
        id: 'm11',
        name: 'Sirop Muscimol 10mg Fresh Mint \u2014 Trippy Treats',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Sirop 10mg muscimol menthe glaciale, gamme Trippy Treats.',
        badge: 'new',
        emoji: '\ud83e\uddca',
        options: ['30ml', '60ml', '120ml'],
        prices: ['29.90\u20ac', '49.90\u20ac', '89.90\u20ac']
    },
    {
        id: 'm12',
        name: 'Sirop Muscimol 10mg Berry Blaze \u2014 Trippy Treats',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Sirop 10mg muscimol fruits des bois, gamme Trippy Treats.',
        badge: 'new',
        emoji: '\ud83e\uded0',
        options: ['30ml', '60ml', '120ml'],
        prices: ['29.90\u20ac', '49.90\u20ac', '89.90\u20ac']
    },
    {
        id: 'm13',
        name: 'Sirop Muscimol 10mg Apple Delight \u2014 Trippy Treats',
        category: 'muscimol',
        categoryLabel: 'Muscimol',
        desc: 'Sirop 10mg muscimol pomme verte, fra\u00eecheur acidul\u00e9e.',
        badge: 'new',
        emoji: '\ud83c\udf4f',
        options: ['30ml', '60ml', '120ml'],
        prices: ['29.90\u20ac', '49.90\u20ac', '89.90\u20ac']
    },

    // ========================
    // EDIBLES THC
    // ========================
    {
        id: 'e1',
        name: 'Bonbons THC-V Framboise',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Bonbon THC-V saveur framboise, dosage rigoureux.',
        badge: 'popular',
        emoji: '\ud83c\udf6c',
        options: ['x5', 'x10', 'x25'],
        prices: ['14.90\u20ac', '24.90\u20ac', '54.90\u20ac']
    },
    {
        id: 'e2',
        name: 'Bonbons THC-V Passion',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Bonbon THC-V tropical au fruit de la passion.',
        badge: null,
        emoji: '\ud83e\udd6d',
        options: ['x5', 'x10', 'x25'],
        prices: ['14.90\u20ac', '24.90\u20ac', '54.90\u20ac']
    },
    {
        id: 'e3',
        name: 'Bonbons THC-V Myrtille',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Bonbon THC-V myrtille aux notes profondes et gourmandes.',
        badge: null,
        emoji: '\ud83e\uded0',
        options: ['x5', 'x10', 'x25'],
        prices: ['14.90\u20ac', '24.90\u20ac', '54.90\u20ac']
    },
    {
        id: 'e4',
        name: 'Bonbons THC-V Citron',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Bonbon THC-V citron vif et p\u00e9tillant.',
        badge: null,
        emoji: '\ud83c\udf4b',
        options: ['x5', 'x10', 'x25'],
        prices: ['14.90\u20ac', '24.90\u20ac', '54.90\u20ac']
    },
    {
        id: 'e5',
        name: 'Bonbons THC-V Pomme',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Bonbon THC-V pomme verte croquante et fra\u00eeche.',
        badge: null,
        emoji: '\ud83c\udf4f',
        options: ['x5', 'x10', 'x25'],
        prices: ['14.90\u20ac', '24.90\u20ac', '54.90\u20ac']
    },
    {
        id: 'e6',
        name: 'Gummies 50mg THC \u2014 Sour Diesel Apple',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Gummies Puffy 50mg THC, saveur pomme acidul\u00e9e Sour Diesel.',
        badge: 'new',
        emoji: '\ud83c\udf4f',
        options: ['x5', 'x10', 'x25'],
        prices: ['19.90\u20ac', '34.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e7',
        name: 'Gummies 50mg THC \u2014 P\u00eache Mimosa',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Gummies Puffy 50mg THC, saveur p\u00eache mimosa tropicale.',
        badge: 'new',
        emoji: '\ud83c\udf51',
        options: ['x5', 'x10', 'x25'],
        prices: ['19.90\u20ac', '34.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e8',
        name: 'Sirop THC 200mg \u2014 Tropic Punch',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Sirop Puffy 200mg THC, explosion de fruits tropicaux.',
        badge: 'new',
        emoji: '\ud83c\udf79',
        options: ['60ml', '120ml', '240ml'],
        prices: ['29.90\u20ac', '49.90\u20ac', '89.90\u20ac']
    },
    {
        id: 'e9',
        name: 'Sirop THC 200mg \u2014 Strawmango',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Sirop Puffy 200mg THC, mariage fraise et mangue.',
        badge: 'new',
        emoji: '\ud83e\udd6d',
        options: ['60ml', '120ml', '240ml'],
        prices: ['29.90\u20ac', '49.90\u20ac', '89.90\u20ac']
    },
    {
        id: 'e10',
        name: 'Space Cookie \u2014 Dark Chocolate Cappuccino',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Cookie Puffy 100mg THC, chocolat noir et cappuccino.',
        badge: 'new',
        emoji: '\ud83c\udf6a',
        options: ['x1', 'x3', 'x6'],
        prices: ['12.90\u20ac', '32.90\u20ac', '59.90\u20ac']
    },
    {
        id: 'e11',
        name: 'Space Cookie \u2014 Toffee Twist',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Cookie Puffy 100mg THC, c\u0153ur fondant de caramel toffee.',
        badge: 'new',
        emoji: '\ud83c\udf6a',
        options: ['x1', 'x3', 'x6'],
        prices: ['12.90\u20ac', '32.90\u20ac', '59.90\u20ac']
    },
    {
        id: 'e12',
        name: 'Space Cookie \u2014 Orange Pistache',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Cookie Puffy 100mg THC, orange confite et pistache grill\u00e9e.',
        badge: 'new',
        emoji: '\ud83c\udf6a',
        options: ['x1', 'x3', 'x6'],
        prices: ['12.90\u20ac', '32.90\u20ac', '59.90\u20ac']
    },
    {
        id: 'e13',
        name: 'Space Cookie \u2014 Peanut Butter Marshmallow',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Cookie Puffy 100mg THC, beurre de cacahu\u00e8te et marshmallow.',
        badge: 'new',
        emoji: '\ud83e\udd5c',
        options: ['x1', 'x3', 'x6'],
        prices: ['12.90\u20ac', '32.90\u20ac', '59.90\u20ac']
    },
    {
        id: 'e14',
        name: 'Concentr\u00e9 Nano THC \u2014 Cola',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Concentr\u00e9 Nano THC 200mg, saveur cola classique, absorption rapide.',
        badge: null,
        emoji: '\ud83e\udd64',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e15',
        name: 'Concentr\u00e9 Nano THC \u2014 Tropical Punch',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Concentr\u00e9 Nano THC 200mg, explosion de fruits tropicaux.',
        badge: 'popular',
        emoji: '\ud83c\udf34',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e16',
        name: 'Concentr\u00e9 Nano THC \u2014 Sweet Berry',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Concentr\u00e9 Nano THC 200mg, symphonie de fruits rouges sucr\u00e9s.',
        badge: null,
        emoji: '\ud83c\udf52',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e17',
        name: 'Concentr\u00e9 Nano THC \u2014 Sour Lemon',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Concentr\u00e9 Nano THC 200mg, acidit\u00e9 citronn\u00e9e vive et audacieuse.',
        badge: null,
        emoji: '\ud83c\udf4b',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e18',
        name: 'Concentr\u00e9 Nano THC \u2014 Peach Nectar',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Concentr\u00e9 Nano THC 200mg, nectar de p\u00eache velout\u00e9.',
        badge: null,
        emoji: '\ud83c\udf51',
        options: ['30ml', '60ml', '120ml'],
        prices: ['24.90\u20ac', '42.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e19',
        name: 'Gomme Nano THC \u2014 Strawberry',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Gomme Nano THC saveur fraise, format vrac, absorption optimale.',
        badge: 'new',
        emoji: '\ud83c\udf53',
        options: ['50g', '100g', '250g'],
        prices: ['19.90\u20ac', '34.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e20',
        name: 'Gomme Nano THC \u2014 Pomme',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Gomme Nano THC pomme verte en vrac.',
        badge: 'new',
        emoji: '\ud83c\udf4f',
        options: ['50g', '100g', '250g'],
        prices: ['19.90\u20ac', '34.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e21',
        name: 'Gomme Nano THC \u2014 Cassis',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Gomme Nano THC cassis intense en vrac.',
        badge: 'new',
        emoji: '\ud83e\uded0',
        options: ['50g', '100g', '250g'],
        prices: ['19.90\u20ac', '34.90\u20ac', '74.90\u20ac']
    },
    {
        id: 'e22',
        name: 'Gomme Nano THC \u2014 Orange',
        category: 'edibles-thc',
        categoryLabel: 'Edibles THC',
        desc: 'Gomme Nano THC orange vitamin\u00e9e en vrac.',
        badge: 'new',
        emoji: '\ud83c\udf4a',
        options: ['50g', '100g', '250g'],
        prices: ['19.90\u20ac', '34.90\u20ac', '74.90\u20ac']
    }
];
