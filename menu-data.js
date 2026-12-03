/**
 * YOKO Asian Fusion Kitchen – Vollständige Speisekarte & Allergendaten
 * Alle Namen, Beschreibungen, Artikelnummern, Allergene und Preise entsprechen
 * exakt der offiziellen YOKO Speisekarte (Homburg).
 */

window.YOKO_DATA = {
  categories: [
    {
      id: "mittagstisch",
      label: "Mittagstisch",
      note: "Dienstag bis Freitag, 11:30–15:00 Uhr · Außer an Feiertagen · Montag Ruhetag. Alle Sushimenüs inkl. Vorspeise (Mi: Fischsuppe oder gemischter Salat · Do: Hühnerfleischsuppe mit Kokosmilch oder Tofu-Sommerrollen · Fr: Tagessuppe oder Thai Curry Tasche).",
      subcategories: [
        {
          title: "Warme Mittagsgerichte",
          items: [
            { code: "M1", name: "Cơm Rang Gà Nướng", desc: "Gebr. Reis mit Chicken Yaki, Ei und frischem Gemüse", allergens: "A,C", price: "12,50 €" },
            { code: "M3", name: "Cơm Rang Rau", desc: "Gebratener Reis mit Ei und Gemüse", allergens: "C", price: "11,50 €", veg: true },
            { code: "M4", name: "Frische, hausgemachte Eiernudeln", desc: "mit knusp. Chicken und Gemüse", allergens: "A,C", price: "12,70 €" },
            { code: "M5", name: "Frische, hausgemachte Eiernudeln", desc: "mit frischem Gemüse", allergens: "C", price: "11,50 €", veg: true },
            { code: "M7", name: "Bún Bò Nam Bộ", desc: "Reisfadennudeln mit kurzgebratenem Rinder-Entrecote, Zwiebeln, Zitronengras, Erdnüsse, Röstzwiebeln und Fisch-Sauce", allergens: "D,E,F", price: "12,50 €" },
            { code: "M8", name: "Gà Curry Đỏ", desc: "Gebratenes Hühnerfleisch mit rotem Curry, Peperoni, Auberginen, grüne Bohnen, Zitronengras und Kokosmilch", allergens: "G", price: "12,50 €", spicy: true },
            { code: "M9", name: "Gà Sốt Xoài", desc: "Gebratenes Hühnerfleisch mit Gemüse, tropischen Früchten, Kokosnussmilch in Mango-Sauce", allergens: "1", price: "12,50 €" },
            { code: "M10", name: "Gà Sốt Lạc", desc: "Gebratenes Hühnerfleisch mit grünen Bohnen, Paprika, Basilikum in Kokosnussmilch und Curry-Erdnusssauce", allergens: "E,G", price: "12,50 €", spicy: true },
            { code: "M11", name: "Chicken Yaki", desc: "knuspriges Hühnerfleisch mit Gemüse und Spezial Pfeffer-Sauce", allergens: "A,I", price: "12,50 €", spicy: true },
            { code: "M14", name: "Vịt Xào Rau", desc: "Ente, knusprig mit verschiedenem Gemüse", allergens: "F,12", price: "13,50 €" },
            { code: "M15", name: "Vịt Curry Đỏ", desc: "Ente, knusprig mit rotem Thai-Curry, Peperoni, Auberginen, grünen Bohnen, Zitronengras und Kokosmilch", allergens: "G,12", price: "13,50 €", spicy: true },
            { code: "M16", name: "Vịt Sốt Lạc", desc: "Ente, knusprig mit grünen Bohnen, Paprika, Basilikum in Kokosnussmilch und Curry-Erdnusssauce", allergens: "E,G,12", price: "13,50 €", spicy: true },
            { code: "M18", name: "Đậu Hũ Curry", desc: "mit Auberginen, Tofu, Zwiebeln, Champignon, Zucchini und Kokosmilch", allergens: "G,F", price: "11,00 €", spicy: true, veg: true },
            { code: "M19", name: "Đậu Hũ Sốt Lạc", desc: "Tofu mit grünen Bohnen, Paprika, Basilikum in Kokosnussmilch und Erdnusssauce", allergens: "E,G,F", price: "11,00 €", spicy: true, veg: true },
            { code: "M21", name: "Vịt Sốt Chua Ngọt", desc: "Knusprige Ente mit Ananas süß-sauer Soße", allergens: "A,12", price: "13,50 €" },
            { code: "M22", name: "Gà Sốt Chua Ngọt", desc: "Paniertes Hühnerfleisch mit Ananas süß-sauer Soße", allergens: "A", price: "12,50 €" },
            { code: "M23", name: "Pho Suppe", desc: "Aromatische, frische Bouillon mit Reisbandnudeln, fein abgeschmeckt mit Zimt, Anis, Zwiebeln & Koriander – Wahlweise: T. Tofu (11,50 €) · H. Hähnchen (12,50 €) · R. Rind (13,50 €)", price: "ab 11,50 €" }
          ]
        },
        {
          title: "Sushi Mittagstisch (inkl. Vorspeise)",
          items: [
            { code: "M30", name: "KAZUKI", desc: "6 Tekka Maki, 6 Sake Maki, 8 gemischte vegetarische Rolls", allergens: "A,D,F", price: "15,50 €" },
            { code: "M31", name: "NORIKO", desc: "4 Nigiri Sushi, 6 gemischte Maki, 3 Fujji San Rolls", allergens: "A,B,D,F", price: "16,50 €" },
            { code: "M32", name: "MINAKO", desc: "2 Nigiri Sushi, 4 Inside Out, 6 gemischte Maki, 6 Sake Rolls", allergens: "A,D,F", price: "17,00 €" },
            { code: "M33", name: "VEGGIE", desc: "6 Maki: Avocado, Gurke · 8 Veggie I.O · 3 Nigiri: Avocado, Tamago, Inari", allergens: "C,K", price: "14,50 €", veg: true },
            { code: "M34", name: "CHIRASHI SUSHI MIX", desc: "Große Reisschale mit gemischtem Fisch oder Aal und Gemüse", allergens: "D,F", price: "16,90 €" },
            { code: "M35", name: "CHIRASHI SUSHI FIRE", desc: "Große Reisschale mit flambiertem gehackten Thunfisch, Zwiebeln, Aal und Lachskaviar", allergens: "D,F", price: "18,00 €" },
            { code: "M36", name: "VEGGIE LUNCH", desc: "2 Inari Nigiri, 6 Avocado Maki, 6 Kappa Maki, 6 Kürbis Maki", allergens: "A", price: "16,50 €", veg: true },
            { code: "M37", name: "YOKO LUNCH", desc: "2 Sake Nigiri, 6 Avocado Maki, 8 Spicy-Rolls", allergens: "A,D,F", price: "17,00 €", spicy: true }
          ]
        }
      ]
    },
    {
      id: "vorspeisen",
      label: "Vorspeisen",
      note: "Suppen, vietnamesische & japanische Vorspeisen sowie frische Salate.",
      subcategories: [
        {
          title: "Suppen",
          items: [
            { code: "01", name: "Canh Chua Tôm – Suppe mit Garnelen", desc: "Geschmacksvolle pikante Garnelensuppe mit Tomaten, Okra, Ananas, Sellerie, vietnamesischen Kräutern und Tamarinde", allergens: "B", price: "7,90 €", spicy: true },
            { code: "02", name: "Canh Chua Gà", desc: "Hähnchensuppe mit Kokosmilch", allergens: "12,C,G", price: "6,90 €" },
            { code: "04", name: "Wantan Suppe", desc: "mit Hühnerfleisch und Garnelenfüllung", allergens: "F", price: "6,90 €" },
            { code: "200", name: "Miso Shiru", desc: "Miso Suppe mit Seetang, Tofuwürfeln und Frühlingszwiebeln", allergens: "F", price: "4,90 €", veg: true },
            { code: "201", name: "Miso-Salmon Suppe", desc: "Miso Shiru mit Seetang, Lachs und Frühlingszwiebeln", allergens: "D,F", price: "5,90 €" }
          ]
        },
        {
          title: "Vorspeisen",
          items: [
            { code: "07", name: "Edamame", desc: "Gedämpfte japanische Sojabohnen", price: "6,50 €", veg: true },
            { code: "08", name: "Krabbenchips", desc: "Knusprige Krabbenchips", allergens: "B,3,12", price: "4,50 €" },
            { code: "17", name: "Yoko Spezial-Vorspeise für 2 Personen", desc: "Eine Platte mit verschiedenen Vorspeisen, Grill-Spezialitäten, Kimchi, Reisnudeln, Fisch-Sauce, Erdnüsse und Röstzwiebeln", allergens: "B,D,F,K", price: "20,00 €" },
            { code: "20", name: "Thịt Heo Nướng", desc: "Saftig, gegrilltes mariniertes Schweinefleisch auf Kimchi", allergens: "K", price: "5,90 €" },
            { code: "22", name: "Gỏi Cuốn Chay (vegetarisch)", desc: "Frische Sommerrollen mit Reisnudeln, Tofu, asiatischen Kräutern, Fisch-Sauce", allergens: "D,F", price: "5,20 €", veg: true },
            { code: "23", name: "Gỏi Cuốn Tôm Thịt", desc: "Frische Sommerrollen mit Reisnudeln, Garnelen, Hähnchenfleisch und asiatischen Kräutern und Fisch-Sauce", allergens: "B,D", price: "7,20 €" },
            { code: "24", name: "Chả Giò Thịt", desc: "Vietnamesische Frühlingsrollen: frittierte gefüllte Reispapierrollen mit Hähnchen, Karotten, Morcheln und Glasnudeln dazu Fisch-Sauce", allergens: "A,D", price: "5,90 €" },
            { code: "25", name: "Mini Frühlingsrolle (7 Stk., Vegetarisch)", desc: "Mini Frühlingsrollen mit Süß-Sauer-Sauce", allergens: "D", price: "5,20 €", veg: true },
            { code: "26", name: "Crispy Shrimps", desc: "Garnelen Tempura, Avocado, Wildkräutersalat, Trüffel-Mayo", allergens: "B,G", price: "12,50 €" },
            { code: "27", name: "Salmon Salat", desc: "Lachs gegrillt, Avocado, Wildkräutersalat, Mango-Dressing", allergens: "D,G", price: "12,50 €" },
            { code: "28", name: "Avocadosalat", desc: "Avocado, Wildkräutersalat, Mango-Dressing", allergens: "G", price: "7,90 €", veg: true },
            { code: "202", name: "Yakitori (2 Stk.)", desc: "Japanische Hühnerspieße mit Teriyaki Sauce", allergens: "E", price: "5,90 €" },
            { code: "203", name: "Kimchi", desc: "Eingelegter Chinakohl in scharfer Sauce", allergens: "K", price: "4,90 €", spicy: true, veg: true },
            { code: "204", name: "Seetang Salat", desc: "würzige Seetang-Algen, Rettich und Sesam", allergens: "K", price: "4,90 €", veg: true },
            { code: "206", name: "Há Cảo", desc: "Gefüllte Teigtaschen aus Reismehl mit Garnelen und Schweinefleisch", price: "5,90 €" },
            { code: "207", name: "Ebi Tempura", desc: "Frittierte Garnele mit Chili-Chicken-Sauce", allergens: "A,B", price: "5,90 €" },
            { code: "208", name: "Gyosa Yasai", desc: "Frittierte Gemüseteigtaschen oder Hühnerfleischteigtaschen", allergens: "A", price: "5,90 €", veg: true }
          ]
        },
        {
          title: "Salate",
          items: [
            { code: "10", name: "Gemischter Salat", desc: "Gurken, Tomaten, Sojasprossen, Möhren und Paprika mit Sesam-Sauce", allergens: "K,G", price: "5,20 €", veg: true },
            { code: "13", name: "Gỏi Bò", desc: "Dünne Rindersteakstreifen mit Salat, Zitronengras, Erdnüssen, Chili und vietnamesischen Kräutern", allergens: "D,E", price: "7,90 €", spicy: true },
            { code: "15", name: "Gỏi Xoài", desc: "Aromatischer Salat mit Mango, Garnelen, Chili, Minze, Koriander, Erdnüsse und Röstzwiebeln", allergens: "B,D,E", price: "9,50 €", spicy: true },
            { code: "16", name: "Gỏi Gà", desc: "Knackiger Salat mit Hähnchenfleisch, Basilikum, Minze, Chili, Zwiebeln, Erdnüssen und Röstzwiebeln", allergens: "E,1", price: "7,20 €", spicy: true }
          ]
        }
      ]
    },
    {
      id: "hauptgerichte",
      label: "Hauptgerichte",
      note: "Alle Spezialitäten des Hauses, Hühnchen-, Meeresfrüchte- und Entengerichte werden mit duftendem Jasminreis serviert.",
      subcategories: [
        {
          title: "Spezialitäten des Hauses (mit Jasmin Reis)",
          items: [
            { code: "SP1", name: "Drachenfeuer", desc: "Hühner-, Rind- und Entenfleisch, Krabben und verschiedenes Gemüse, scharf", price: "19,90 €", spicy: true },
            { code: "SP2", name: "Rind und Zwiebeln", desc: "Rindfleisch mit Sellerie, Paprika, Champignons und Zwiebeln, scharf", price: "19,90 €", spicy: true },
            { code: "SP3", name: "Huhn Szechuan-Art", desc: "Hühnerfleisch mit verschiedenem Gemüse, Knoblauch und Barbecue-Soße, scharf", price: "19,90 €", spicy: true },
            { code: "SP4", name: "Mapo Tofu", desc: "Hummerkrabben mit Tofu und gemischtem Gemüse", price: "19,90 €" },
            { code: "SP5", name: "Acht Kostbarkeiten", desc: "verschiedene Fleischsorten mit Garnelen und Gemüse, scharf", price: "19,90 €", spicy: true },
            { code: "SP6", name: "Babao Ente", desc: "knusprige Ente mit verschiedenen Fleischsorten und Gemüse, scharf", price: "19,90 €", spicy: true },
            { code: "SP7", name: "Drache des Kaisers", desc: "Hühnerfleisch mit Garnelen und Gemüse in süß-sauer-Soße", price: "19,90 €" },
            { code: "SP8", name: "Pet Pat Gang", desc: "Hühnerfleisch, Rindfleisch und Garnelen mit Gemüse in rotem Curry, scharf", price: "19,90 €", spicy: true }
          ]
        },
        {
          title: "Reis- und Nudelgerichte",
          items: [
            { code: "30", name: "Geb. Reis mit Ei und Frisch Gemüse", desc: "Wahlweise: T. Tofu (12,50 €) · H. Hähnchen (13,50 €) · K. Knusprig Hähnchen (14,50 €) · R. Rind (16,50 €) · E. Knusprig Ente (16,50 €) · G. Garnelen (17,50 €) · L. Gegrillter Lachs (17,50 €)", price: "ab 12,50 €" },
            { code: "31", name: "Geb. Nudeln mit Ei und Frisch Gemüse", desc: "Wahlweise: T. Tofu (12,50 €) · H. Hähnchen (13,50 €) · K. Knusprig Hähnchen (14,50 €) · R. Rind (16,50 €) · E. Knusprig Ente (16,50 €) · G. Garnelen (17,50 €) · L. Gegrillter Lachs (17,50 €)", price: "ab 12,50 €" },
            { code: "32", name: "Geb. Udon-Nudeln oder Udon-Nudeln in Curry-Erdnuss-Sauce", desc: "Wahlweise: T. Tofu (12,50 €) · H. Hähnchen (13,50 €) · K. Knusprig Hähnchen (14,50 €) · R. Rind (16,50 €) · E. Knusprig Ente (16,50 €) · G. Garnelen (17,50 €) · L. Gegrillter Lachs (17,50 €)", price: "ab 12,50 €" },
            { code: "33", name: "Pad Thái", desc: "Geb. Reisbandnudeln mit Ei und Gemüse, Röstzwiebeln, Erdnüssen. Wahlweise: T. Tofu (12,50 €) · H. Hähnchen (13,50 €) · K. Knusprig Hähnchen (14,50 €) · R. Rind (16,50 €) · E. Knusprig Ente (16,50 €) · G. Garnelen (17,50 €) · L. Gegrillter Lachs (17,50 €)", price: "ab 12,50 €" },
            { code: "34", name: "Yoko Homemade Curry Sauce", desc: "Wildkräuter Curry mit frischem Saison-Gemüse & Jasmin Reis. Wahlweise: T. Tofu (12,50 €) · H. Hähnchen (13,50 €) · K. Knusprig Hähnchen (14,50 €) · R. Rind (16,50 €) · E. Knusprig Ente (16,50 €) · G. Garnelen (17,50 €) · L. Gegrillter Lachs (17,50 €)", price: "ab 12,50 €" }
          ]
        },
        {
          title: "Reisbandnudelsuppe – Phở",
          items: [
            { code: "40", name: "Pho Suppe", desc: "Aromatische, frische Bouillon mit Reisbandnudeln, fein abgeschmeckt mit Zimt, Anis, Zwiebeln & Koriander – T. Tofu (13,90 €) · H. Hähnchen (14,90 €) · R. Rind (15,90 €)", price: "ab 13,90 €" },
            { code: "41", name: "Phở Bò Đặc Biệt", desc: "Reisbandnudelsuppe mit dem Besten aus verschiedenen Fleischsorten (Hühner-, Rindfleisch und Garnelen)", allergens: "A,D,F,12", price: "17,90 €" },
            { code: "45", name: "Bún Cá", desc: "Geschmacksvolle pikante Reisnudelsuppe mit Seelachs Filet, Tomaten, Okra, Ananas, Sellerie, Sojasprossen und vietnamesischen Kräutern", allergens: "A,D", price: "17,90 €", spicy: true }
          ]
        },
        {
          title: "Reisfadennudeln – Bún",
          items: [
            { code: "50", name: "Bún Chả Giò", desc: "mit Fleisch oder Gemüse, Reisfadennudeln, Vietnam Frühlingsrollen, Erdnüsse, Nước Mắm Sauce, Röstzwiebeln", allergens: "A,D,E,H", price: "16,50 €" },
            { code: "51", name: "Bún Thịt Nướng Chả Giò", desc: "Reisfadennudeln mit Frühlingsrollen, Erdnüsse, verschiedenen Fleischsorten (Rindfleisch und Schweinefleisch), Nước Mắm Sauce, Röstzwiebeln", allergens: "A,D,E,H", price: "20,50 €" },
            { code: "52", name: "Bún Bò Nam Bộ", desc: "Reisfadennudeln mit kurzgebratenem Rindfleisch, Zwiebeln, Zitronengras, Nước Mắm Sauce, Erdnüsse, Röstzwiebeln", allergens: "A,D,E,H", price: "20,50 €" },
            { code: "53", name: "Chả Cá Lã Vọng", desc: "Reisfadennudeln mit gebr. Seelachs Filet mit Dill, Zwiebeln, Zitronengras, Erdnüsse, Röstzwiebeln und Nước Mắm Sauce", allergens: "A,D,E,H", price: "20,50 €" },
            { code: "54", name: "Bún Chả", desc: "Reisfadennudeln mit gegrilltem Schweinebauch und verschiedenen vietnamesischen Kräutern", allergens: "A,D,E,H", price: "20,50 €" }
          ]
        },
        {
          title: "Hühnchen Spezialitäten (mit Jasmin Reis)",
          items: [
            { code: "60", name: "Gà Xào Xả Ớt", desc: "Gebratenes Hühnerfleisch mit Zitronengras, Chili, Pak Choi und frischem Gemüse", allergens: "2,12", price: "15,50 €", spicy: true },
            { code: "62", name: "Gà Sốt Lạc", desc: "Gebratenes Hühnerfleisch mit grünen Bohnen, Paprika, Basilikum in Kokosnussmilch und Curry-Erdnusssauce", allergens: "E,G", price: "15,50 €" },
            { code: "63", name: "Chicken Yaki Auster", desc: "Hühnerfleisch, gebacken nach japanischer Art mit Gemüse, Knoblauch und Austernsauce", allergens: "1,A,F", price: "15,50 €" },
            { code: "64", name: "Chicken Yaki Pfeffer", desc: "Hühnerfleisch, gebacken nach japanischer Art mit Gemüse, Knoblauch und Spezial-Pfeffersauce", allergens: "1,A,F,I", price: "15,50 €", spicy: true },
            { code: "66", name: "Gà Sốt Chua Ngọt", desc: "Knuspriges Hühnerfleisch mit Ananas und süß-sauer Soße", allergens: "1,A", price: "15,50 €" }
          ]
        },
        {
          title: "Meeresfrüchte- & Grillspezialitäten (mit Jasmin Reis)",
          items: [
            { code: "80", name: "Tôm Xào Rau", desc: "Gebratene Riesengarnelen mit verschiedenem Gemüse", allergens: "B,F,12", price: "18,90 €" },
            { code: "81", name: "Tôm Xào Xả Ớt", desc: "Gebratene Riesengarnelen mit Zitronengras, Chili, Pak Choi und frischem Gemüse", allergens: "B,D,12", price: "18,90 €", spicy: true },
            { code: "84", name: "Tôm Sốt Xoài", desc: "Gebratene Riesengarnelen mit Zwiebeln, Zucchini, Paprika, Pak Choi und Spezial Mango-Sauce", allergens: "B,1", price: "18,90 €" },
            { code: "85", name: "Mực Xào Xả Ớt", desc: "Gebratener Tintenfisch mit Zitronengras, Chili, Pak Choi und frischem Gemüse", allergens: "D,I,12", price: "18,90 €", spicy: true },
            { code: "86", name: "Mực Sốt Tiêu", desc: "Gebratener Tintenfisch mit Zwiebeln, Sellerie, Paprika, Pak Choi und Spezial-YOKO-BBQ-Sauce", allergens: "D,I", price: "18,90 €" },
            { code: "87", name: "Mực Xào Mã Lai", desc: "Gebratener Tintenfisch mit Zwiebeln, Sellerie, Paprika, Pak Choi und Spezial-YOKO-BBQ-Sauce", allergens: "B,D,I", price: "18,90 €" },
            { code: "122", name: "Cá Hồi Sốt Chua Ngọt", desc: "Lachs gegrillt mit Spinat, Spargel, Gemüse, Ananas, süß-sauer Sauce", allergens: "D", price: "19,90 €" },
            { code: "123", name: "Cá Hồi Nướng Sốt Dầu Hào", desc: "Lachs gegrillt mit Spinat, Spargel und Austernsauce", allergens: "D,F", price: "19,90 €" },
            { code: "126", name: "Cá Ngừ Nướng Sốt Mã Lai", desc: "Thunfisch gegrillt mit Gemüse und Spezial YOKO-Sauce", allergens: "B,D", price: "19,90 €" },
            { code: "127", name: "Cá Ngừ Nướng Sốt Nhật Bản", desc: "Thunfisch gegrillt mit Gemüse und Teriyaki-Sauce", allergens: "D,F", price: "19,90 €" },
            { code: "128", name: "Tôm Sốt Chua Ngọt", desc: "Garnelen gegrillt mit Spargel, Gemüse, Ananas, süß-sauer Soße", allergens: "B", price: "19,90 €" },
            { code: "129", name: "Bò Xào Sả Ớt", desc: "Gebratenes Rindfleisch mit Zitronengras, Chili, Pak Choi und frischem Gemüse", price: "19,90 €", spicy: true }
          ]
        },
        {
          title: "Ente Spezialitäten (mit Jasmin Reis)",
          items: [
            { code: "90", name: "Vịt Xào Rau", desc: "Ente knusprig mit verschiedenem Gemüse", allergens: "F,12", price: "17,90 €" },
            { code: "92", name: "Vịt Xào Mã Lai", desc: "Ente, knusprig mit Zwiebeln, Sellerie, Paprika, Pak Choi und Spezial YOKO-BBQ-Sauce", allergens: "B,I,12", price: "17,90 €" },
            { code: "93", name: "Vịt Sốt Đầu Bếp", desc: "Ente, knusprig mit Zwiebeln, Sellerie, Paprika, Pak Choi und Spezial-Barbecue-Sauce nach Art des Hauses", allergens: "12", price: "17,90 €" },
            { code: "94", name: "Vịt Sốt Tiêu", desc: "knusprige Ente, mit Pfeffersauce, Zucchini, Zwiebeln, Paprika und Spargel", allergens: "12", price: "17,90 €", spicy: true },
            { code: "95", name: "Vịt Sốt Chua Ngọt", desc: "Knusprige Ente mit Ananas und süß-sauer Soße", allergens: "12", price: "17,90 €" }
          ]
        },
        {
          title: "YOKO Spezial Menü (ab 2 Personen bestellbar)",
          items: [
            { code: "140", name: "YOKO Spezial Menü 140 (5 Gänge)", desc: "1. Gang: Canh chua Gà – Hühnerfleisch-Suppe mit Kokosmilch (12,G) · 2. Gang: Sommerrolle (F) · 3. Gang: Gegrilltes Rindfleisch-Entrecote mit Gemüse, Paprika & Spezial-Barbecue · 4. Gang: Lachs gegrillt mit Gemüse und Erdnuss-Sauce (D,E) · 5. Gang: Mochi Eis oder gebackene Banane mit Vanille-Eis (A,C,G,F). Mit Jasmin Reis.", price: "36,00 € p.P." },
            { code: "141", name: "YOKO Spezial Menü 141 (5 Gänge)", desc: "1. Gang: Súp Tôm – Glasnudelsuppe mit Garnelen (B) · 2. Gang: Frittierte Hühnerfleischteigtaschen (F) · 3. Gang: Garnelen gegrillt mit Gemüse und YOKO-BBQ-Sauce (B) · 4. Gang: Ente knusprig mit rotem Curry, Zitronengras und Kokosmilch (D,G,12) · 5. Gang: Mochi Eis oder gebackene Banane mit Vanille-Eis (A,B,F,G). Mit Jasmin Reis.", price: "36,00 € p.P." }
          ]
        },
        {
          title: "Kids Menü",
          items: [
            { code: "130", name: "Geb. Nudeln oder Reis mit frischem Gemüse", desc: "Wahlweise mit K. Knusprig Hähnchen (9,90 €) oder G. Tempura Garnelen (11,90 €)", price: "ab 9,90 €" },
            { code: "131", name: "Pommes mit Mayo oder Ketchup", desc: "Wahlweise mit K. Knusprig Hähnchen (9,90 €) oder G. Tempura Garnelen (11,90 €)", price: "ab 9,90 €" }
          ]
        },
        {
          title: "Soßen, Beilagen & Extraportionen",
          items: [
            { code: "132", name: "Süß-Sauer-Soße", desc: "Beilage", price: "2,00 €", veg: true },
            { code: "133", name: "Erdnuss-Soße", desc: "Beilage", price: "2,00 €", veg: true },
            { code: "134", name: "Dunkel Soße", desc: "Beilage", price: "2,50 €" },
            { code: "135", name: "Curry Soße", desc: "Beilage", price: "2,50 €", veg: true },
            { code: "136", name: "Gekochter Reis", desc: "Portion Jasminreis", price: "2,50 €", veg: true },
            { code: "137", name: "Udon Nudeln", desc: "Portion Udon Nudeln", price: "3,50 €", veg: true },
            { code: "138", name: "Cocktail Soße", desc: "Beilage", price: "2,00 €" },
            { code: "139", name: "Unagi Soße", desc: "Beilage", price: "2,00 €" },
            { code: "140", name: "Verpackung", desc: "Mitnahme-Verpackung", price: "1,00 €" },
            { code: "141", name: "Extraportion", desc: "T. Tofu (3,00 €) · H. Hühnerbrustfilet (5,00 €) · R. Rind (10,00 €) · E. Ente (10,00 €) · G. Garnelen (10,00 €)", price: "ab 3,00 €" }
          ]
        }
      ]
    },
    {
      id: "sushi",
      label: "Sushi",
      note: "Alle Sushi-Kompositionen & YOKO Brücken inkl. Miso-Suppe oder Gyosa. Tempura Rolls werden mit zwei verschiedenen Saucen serviert.",
      subcategories: [
        {
          title: "Sushi Komposition (inkl. Miso-Suppe oder Gyosa)",
          items: [
            { code: "P1", name: "Midori Yasai", desc: "4 Vegi. I.O · 12 Maki: Avocado, Mango, Gurke · 8 Vegi. Rolls", price: "18,50 €", veg: true },
            { code: "P2", name: "Tokyo", desc: "4 Tazuna Rolls · 12 Maki: Sake Avocado, Gurke · 8 Spicy Rolls (Panierte Rolle mit Tuna, Chili, Lauch)", allergens: "B,D", price: "22,50 €", spicy: true },
            { code: "P3", name: "Kazuki", desc: "6 Tekka Maki · 6 Sake Maki · 8 gemischte Vegi. Rolls", price: "18,50 €" },
            { code: "P4", name: "Vego. Sushi", desc: "6 Maki: Avocado, Gurke · 8 Vegi. I.O · 3 Nigiri: Avocado, Tamago, Inari", allergens: "B,D,F", price: "15,50 €", veg: true },
            { code: "P5", name: "Noriko", desc: "6 gemischte Maki · 4 Nigiri Sushi · 6 Fujji San Rolls", allergens: "B,D", price: "21,50 €" },
            { code: "P6", name: "Minako", desc: "6 gemischte Maki · 3 Nigiri Sushi · 4 Inside Out · 8 Sake Rolls", price: "22,50 €" },
            { code: "P7", name: "Mikio", desc: "4 Alaska I.O · 4 California I.O · 6 Vegi. Maki", price: "22,50 €" },
            { code: "P8", name: "Nikki", desc: "6 Sake Maki · 4 Nigiri Sushi · 4 Dragon Rolls · 4 Ebi Tempura I.O.", allergens: "B,D", price: "22,50 €" },
            { code: "P9", name: "Sake", desc: "6 Sake Maki · 6 Sake Nigiri · Lachssalat", allergens: "D", price: "22,50 €" },
            { code: "P10", name: "Chirashi Sushi Mix", desc: "Große Reisschale mit gemischtem Fisch oder Aal und Gemüse", allergens: "D", price: "20,50 €" }
          ]
        },
        {
          title: "YOKO Brücken (inkl. Miso-Suppe oder Gyosa)",
          items: [
            { code: "P20", name: "Brücke – for Two", desc: "2x Nigiri Lachs, 2x Nigiri Thunfisch, 2x Nigiri Ebi, 6x Maki Lachs, 6x Kappa Maki, 6x Tuna Maki, 8x California Inside Out, 6x Alaska Crunchy", price: "39,50 €" },
            { code: "P21", name: "YOKO Brücke – for Three", desc: "2x Nigiri Lachs, 2x Nigiri Thunfisch, 2x Nigiri Ebi, 6x Maki Lachs, 6x Maki Gurken, 6x Tuna Maki, 8x California Inside Out, 8x Tiger Rolls, 12x Alaska Crunchy, 6x Tuna Crunchy, 6x Sashimi Mix", price: "69,50 €" },
            { code: "P22", name: "YOKO Segelschiff – for More", desc: "2x Nigiri Lachs, 2x Nigiri Thunfisch, 2x Nigiri Ebi, 2x Nigiri Aal, 6x Maki Lachs, 6x Maki Thunfisch, 6x Maki Gurke, 6x Avo Maki, 8x Tiger Rolls, 8x California Inside Out, 6x Alaska Crunchy, 6x Tuna Crunchy, 6x Ebi Crunchy, 6x Chicken Crunchy, 8x Sashimi Mix", price: "109,50 €" }
          ]
        },
        {
          title: "Nigiri (2 Stk.)",
          items: [
            { code: "N1", name: "Inagi – Tofutasche", desc: "Handgeformter Sushireis mit Tofutasche", price: "4,90 €", veg: true },
            { code: "N2", name: "Avocado", desc: "Handgeformter Sushireis mit frischer Avocado", price: "4,90 €", veg: true },
            { code: "N3", name: "Mango", desc: "Handgeformter Sushireis mit frischer Mango", price: "4,90 €", veg: true },
            { code: "N3", name: "Unagi – gegrillter Aal", desc: "Handgeformter Sushireis mit gegrilltem Aal", price: "6,90 €" },
            { code: "N4", name: "Tamago – Omelette", desc: "Japanisches Omelette auf Sushireis", allergens: "C", price: "5,20 €", veg: true },
            { code: "N4", name: "Ebi – Garnelen", desc: "Handgeformter Sushireis mit Garnele", price: "5,90 €" },
            { code: "N5", name: "Sake – Lachs", desc: "Handgeformter Sushireis mit frischem Lachs", price: "5,90 €" },
            { code: "N6", name: "Maguro – Thunfisch", desc: "Handgeformter Sushireis mit Thunfisch", price: "6,90 €" },
            { code: "N7", name: "Sake Tataki – Lachs, flambiert", desc: "Flambierter Lachs auf Sushireis", price: "6,90 €" },
            { code: "N8", name: "Maguro Tataki – Thunfisch, flambiert", desc: "Flambierter Thunfisch auf Sushireis", price: "7,40 €" },
            { code: "N9", name: "Kani – Krebsfleischimitat", desc: "Surimi auf Sushireis", allergens: "A", price: "5,20 €" },
            { code: "N13", name: "Salmon Ikura – Spezial", desc: "Lachs mit Lachskaviar", allergens: "D,F", price: "10,50 €" },
            { code: "N14", name: "Shake Spicy", desc: "Pikante Lachs-Kreation", allergens: "D", price: "8,50 €", spicy: true },
            { code: "N15", name: "Ikura – Lachskaviar", desc: "Sushireis mit Lachskaviar", allergens: "D,F", price: "7,90 €" }
          ]
        },
        {
          title: "Maki (6 Stk.)",
          items: [
            { code: "M1", name: "Kampyo", desc: "Reisrolle mit Kürbis", price: "5,20 €", veg: true },
            { code: "M2", name: "Kappa", desc: "Reisrolle mit Gurke", price: "5,20 €", veg: true },
            { code: "M3", name: "Avocado", desc: "Reisrolle mit Avocado", price: "5,20 €", veg: true },
            { code: "M4", name: "Ebi Rucola", desc: "Reisrolle mit Garnelen und Rucola", price: "6,90 €" },
            { code: "M5", name: "Sake", desc: "Reisrolle mit Lachs", price: "6,20 €" },
            { code: "M6", name: "Tekka", desc: "Reisrolle mit Thunfisch", price: "6,50 €" },
            { code: "M7", name: "Hot Tuna", desc: "gekochter Thunfisch, Mayo Chili, Lauch", price: "6,20 €", spicy: true },
            { code: "M8", name: "Kani", desc: "Reisrolle mit Surimi und Avocado", price: "5,50 €" },
            { code: "M9", name: "Sake Avocado", desc: "Reisrolle mit Lachs und Avocado", price: "6,20 €" },
            { code: "M10", name: "Ebitempura Maki", desc: "mit Frischkäse", allergens: "B", price: "8,90 €" },
            { code: "M11", name: "Kentucky Maki", desc: "Hähnchen mit Frischkäse", allergens: "B", price: "6,50 €" },
            { code: "M12", name: "Mango Maki", desc: "Reisrolle mit Mango", price: "5,50 €", veg: true },
            { code: "M13", name: "Tamago Maki", desc: "Reisrolle mit Tamago und Sesam", allergens: "C", price: "5,50 €", veg: true },
            { code: "M14", name: "Sake Ikura Maki", desc: "Reisrolle mit Lachs und Lachskaviar", allergens: "D,F", price: "6,90 €" }
          ]
        },
        {
          title: "Uramaki – Inside Out (8 Stk.)",
          items: [
            { code: "U1", name: "Alaska", desc: "Reisrolle mit Avocado, Lachs und Fischrogen", price: "9,90 €" },
            { code: "U2", name: "Tuna Kappa", desc: "Reisrolle mit Thunfisch, Gurke und Fischrogen", price: "10,90 €" },
            { code: "U3", name: "California", desc: "Reisrolle mit Surimi, Avocado, Fischrogen und Sesam", price: "9,90 €" },
            { code: "U4", name: "Tempura Lachs", desc: "Reisrolle mit Tempura Lachs, Avocado und Sesam, Unagi Soße", price: "10,90 €" },
            { code: "U5", name: "Chicken-Gurken Rolls", desc: "Reisrolle mit frittiertem Chicken, Gurke mit Sesam, Unagi Soße", price: "9,90 €" },
            { code: "U6", name: "Ebi Rolls", desc: "Reisrolle mit frittierter Garnele, Gurke mit Sesam, Unagi Soße", price: "9,90 €" },
            { code: "U7", name: "Osaka", desc: "Reisrolle mit gekochtem Thunfisch, Gurke umwickelt mit Röstzwiebel", price: "9,90 €" },
            { code: "U8", name: "Rucola", desc: "Reisrolle mit Rucola, Gurke, Avocado und Sesam", price: "9,20 €", veg: true },
            { code: "U9", name: "Avocado", desc: "Reisrolle mit Avocado, Gurke und Sesam", price: "9,20 €", veg: true },
            { code: "U10", name: "Tiger Eye (2 Stk.)", desc: "Lachs, Thunfisch, Tobiko mit Gurken umwickelt", allergens: "D", price: "9,50 €" },
            { code: "U11", name: "Tiger Roll", desc: "Reisrolle mit Mango, Gurke, frittierten Garnelen, Cream Cheese und Unagi Sauce, umwickelt mit flambiertem Lachs", allergens: "A,B,C,D", price: "4 Stk 8,90 € / 6 Stk 16,90 €" },
            { code: "U12", name: "Dragon Roll", desc: "Reisrolle mit Mango, Gurke, frittierter Garnele, Cream Cheese und Unagi Sauce, umwickelt mit flambiertem Aal", allergens: "A,B,C,D,F,1,4", price: "4 Stk 8,90 € / 6 Stk 16,90 €" },
            { code: "U13", name: "Phönix Rolls", desc: "Reisrolle mit Mango, Gurke, Rucola, Cream Cheese und Unagi Sauce, umwickelt mit flambiertem Thunfisch", allergens: "D", price: "4 Stk 8,90 € / 6 Stk 16,50 €" },
            { code: "U14", name: "Drei Farben", desc: "Reisrolle mit Surimi, Lachs, Avocado, Cream Cheese und Unagi Sauce, umwickelt mit Thunfisch", allergens: "A,B,D,1,4", price: "4 Stk 8,90 € / 6 Stk 16,90 €" },
            { code: "U15", name: "Tazuna Roll", desc: "Reisrolle mit Lachs, Gurke, Avocado, Cream Cheese und Unagi Sauce, umwickelt mit Avocado", allergens: "D", price: "4 Stk 8,90 € / 6 Stk 16,50 €" },
            { code: "U16", name: "Veggie Spezial", desc: "Reisrolle mit Gurke, Avocado, Tofutasche und Cream Cheese, umwickelt mit Avocado", allergens: "A,F", price: "4 Stk 7,90 € / 6 Stk 15,90 €", veg: true },
            { code: "U17", name: "Love Roll", desc: "Reisrolle mit Tempura, Gurke, Mango, Erdbeere, Honig und Cream Cheese, umwickelt mit Avocado", allergens: "A,C", price: "4 Stk 8,90 € / 6 Stk 16,50 €" },
            { code: "U18", name: "Tamako Rolls", desc: "Lachs, Avocado, Gurke, Frühlingszwiebeln, Cream Cheese und Unagi Sauce, umwickelt im Ei-Mantel", allergens: "C,D,G", price: "4 Stk 7,90 € / 8 Stk 15,50 €" },
            { code: "U19", name: "Ebi Tempura Rolls", desc: "Inside Out mit panierter Garnele, Gurke, Cream Cheese, Sesam, Fischrogen und Unagi Sauce, umwickelt im Ei-Mantel", allergens: "B,G,K", price: "4 Stk 7,90 € / 8 Stk 15,50 €" }
          ]
        },
        {
          title: "Spezial Rolls (8 Stk.) & Tataki",
          items: [
            { code: "U20", name: "Fire Gyu Rolls", desc: "Mango, Avocado, Rucola, Frischkäse, Sesam umwickelt mit flambiertem Rinderfilet und Trüffelöl", allergens: "K,G", price: "16,90 €" },
            { code: "U21", name: "Green Rolls", desc: "Schottischer Lachs, Mango, Frischkäse umwickelt mit Avocado", allergens: "D,G", price: "16,90 €" },
            { code: "U22", name: "Lady in Red", desc: "Schottischer Lachs, Avocado, Gurken, Trüffelöl, pikantes Lachstatar", allergens: "D,G", price: "16,90 €", spicy: true },
            { code: "U23", name: "Tataki vom Lachs und Thunfisch", desc: "Lachs und Thunfisch auf Teppanyaki-Grill kurz angebraten mit asiatischen Mix-Kräutern und spezieller Limetten-Jakitori-Sesam Sauce", allergens: "D,K", price: "22,00 €" },
            { code: "U24", name: "Tataki vom Thunfisch", desc: "Thunfisch auf Teppanyaki-Grill kurz angebraten mit asiatischen Mix-Kräutern und spezieller Limetten-Jakitori-Sesam Sauce", allergens: "D,K", price: "22,00 €" },
            { code: "U25", name: "Tataki vom Lachs", desc: "Lachs auf Teppanyaki-Grill kurz angebraten mit asiatischen Mix-Kräutern und spezieller Limetten-Jakitori-Sesam Sauce", allergens: "D,K", price: "22,00 €" }
          ]
        },
        {
          title: "Sashimi & Futomaki",
          items: [
            { code: "S1", name: "Sake Sashimi", desc: "Das Beste vom Lachs auf Seetang", allergens: "D,N", price: "4 Stk 11,50 € / 8 Stk 20,90 €" },
            { code: "S2", name: "The Red Sun", desc: "Lachs, Thunfisch, Lachsrogen, Hamachi, gemischter Seetang", allergens: "D,N", price: "4 Stk 11,50 € / 8 Stk 23,90 €" },
            { code: "S3", name: "Maguro Sashimi", desc: "Das Beste vom Thunfisch auf Seetang", allergens: "D", price: "4 Stk 11,50 € / 8 Stk 22,90 €" },
            { code: "S4", name: "Moriavase Sashimi", desc: "gemischte rohe Fischsorten, Zwiebeln, Rettich und Seetang", allergens: "D,N,R", price: "25,00 €" },
            { code: "F1", name: "Sumo Futo Maki (6 Stk.)", desc: "mit Lachs, Thunfisch, Avocado, Gurke, Kürbis, Fischrogen und Frischkäse", price: "9,90 €" },
            { code: "F2", name: "Sumo Futo Tori (6 Stk.)", desc: "knuspriges Hühnerfleisch, Gurke, Sesam und Frischkäse", price: "9,90 €" },
            { code: "F3", name: "Sumo Futo Veggie (6 Stk.)", desc: "Avocado, Gurke, Kürbis und Frischkäse", price: "8,50 €", veg: true }
          ]
        },
        {
          title: "Tempura Sushi – Big Rolls & Mini Rolls",
          items: [
            { code: "CR1", name: "Alaska Crunchy", desc: "Reisrolle mit Avocado, Gurke und Lachs, Unagi Soße, Cream Cheese, Mayonnaise", price: "6 Stk 9,90 € / 12 Stk 17,90 €" },
            { code: "CR2", name: "Tuna Crunchy", desc: "Reisrolle mit Thunfisch, Gurke und Avocado, Unagi Soße, Mayonnaise", price: "6 Stk 9,90 € / 12 Stk 17,90 €" },
            { code: "CR3", name: "Spicy Salmon Crunchy", desc: "Reisrolle mit Lachs, Avocado, Gurke, Unagi Soße, Mayonnaise, leicht scharf", price: "6 Stk 9,90 € / 12 Stk 17,90 €", spicy: true },
            { code: "CR4", name: "Chicken Crunchy", desc: "Reisrolle mit frittiertem Hähnchen und Gurke, Unagi Soße, Mayonnaise", price: "6 Stk 9,90 € / 12 Stk 17,90 €" },
            { code: "CR5", name: "Ebi Crunchy", desc: "Reisrolle mit frittierter Garnele, Avocado und Gurke, Unagi Soße, Mayonnaise", price: "6 Stk 9,90 € / 12 Stk 17,90 €" },
            { code: "CR6", name: "Veggie Crunchy", desc: "Reisrolle mit Avocado, Gurke und Kürbis, Unagi Soße, Mayonnaise", price: "6 Stk 8,90 € / 12 Stk 16,50 €", veg: true },
            { code: "CR10", name: "SAKE ROLLS (8 Stk.)", desc: "Panierte Rolle, Lachs mit Klebreis, Avocado, Cream Cheese", allergens: "A,D", price: "9,50 €" },
            { code: "CR11", name: "SPICY ROLLS (8 Stk.)", desc: "Panierte Rolle mit Tuna, Chili, Lauch, Avocado, Cream Cheese", allergens: "A,D", price: "9,50 €", spicy: true },
            { code: "CR12", name: "EBI ROLLS (8 Stk.)", desc: "Panierte Rolle Garnelen mit Klebreis, Avocado, Cream Cheese", allergens: "A,B", price: "9,50 €" },
            { code: "CR13", name: "KANI ROLLS (8 Stk.)", desc: "Panierte Rolle mit Krebsfleisch, Mayo, Lauch, Avocado, Cream Cheese", allergens: "A,C,G", price: "9,50 €" },
            { code: "CR14", name: "VEGI ROLLS (8 Stk.)", desc: "Panierte Rolle mit Gurke, Kürbis, Avocado, Cream Cheese", allergens: "A", price: "8,50 €", veg: true }
          ]
        }
      ]
    },
    {
      id: "vegetarisch",
      label: "Vegetarisch",
      note: "Frische vegetarische Spezialitäten aus unserer Wok- und Sushi-Küche. Alle Hauptgerichte mit Jasminreis.",
      subcategories: [
        {
          title: "Vegetarische Hauptgerichte (mit Jasmin Reis)",
          items: [
            { code: "153", name: "Đậu Hũ Sốt Lạc", desc: "Tofu mit grünen Bohnen, Paprika, Basilikum in Kokosnussmilch und Erdnusssauce", allergens: "E,G,F", price: "13,90 €", veg: true },
            { code: "154", name: "Đậu Hũ Sốt Mã Lai", desc: "Tofu mit Zwiebeln, Sellerie, Paprika, Pak Choi und Spezial-YOKO-Sauce (Hinweis: die Sauce besteht aus Shrimps)", allergens: "B,F,I", price: "13,90 €" },
            { code: "30T", name: "Geb. Reis mit Ei, Tofu und frischem Gemüse", desc: "Wok-gebratener Reis mit Tofu und Gemüse", price: "12,50 €", veg: true },
            { code: "31T", name: "Geb. Nudeln mit Ei, Tofu und frischem Gemüse", desc: "Wok-gebratene Nudeln mit Tofu und Gemüse", price: "12,50 €", veg: true },
            { code: "33T", name: "Pad Thái mit Tofu", desc: "Geb. Reisbandnudeln mit Ei, Tofu, Gemüse, Röstzwiebeln und Erdnüssen", price: "12,50 €", veg: true },
            { code: "34T", name: "Yoko Homemade Curry Sauce mit Tofu", desc: "Wildkräuter Curry mit Tofu, frischem Saison-Gemüse & Jasmin Reis", price: "12,50 €", veg: true },
            { code: "40T", name: "Pho Suppe mit Tofu", desc: "Aromatische, frische Bouillon mit Reisbandnudeln, Zimt, Anis, Zwiebeln & Koriander", price: "13,90 €", veg: true }
          ]
        },
        {
          title: "Vegetarische Vorspeisen & Sushi-Highlights",
          items: [
            { code: "07", name: "Edamame", desc: "Gedämpfte japanische Sojabohnen", price: "6,50 €", veg: true },
            { code: "22", name: "Gỏi Cuốn Chay (vegetarisch)", desc: "Frische Sommerrollen mit Reisnudeln, Tofu, asiatischen Kräutern", allergens: "D,F", price: "5,20 €", veg: true },
            { code: "25", name: "Mini Frühlingsrolle (7 Stk., Vegetarisch)", desc: "Mini Frühlingsrollen mit Süß-Sauer-Sauce", allergens: "D", price: "5,20 €", veg: true },
            { code: "28", name: "Avocadosalat", desc: "Avocado, Wildkräutersalat, Mango-Dressing", allergens: "G", price: "7,90 €", veg: true },
            { code: "200", name: "Miso Shiru", desc: "Miso Suppe mit Seetang, Tofuwürfeln und Frühlingszwiebeln", allergens: "F", price: "4,90 €", veg: true },
            { code: "204", name: "Seetang Salat", desc: "würzige Seetang-Algen, Rettich und Sesam", allergens: "K", price: "4,90 €", veg: true },
            { code: "208", name: "Gyosa Yasai", desc: "Frittierte Gemüseteigtaschen", allergens: "A", price: "5,90 €", veg: true },
            { code: "P1", name: "Midori Yasai (Sushi Komposition)", desc: "4 Vegi. I.O · 12 Maki: Avocado, Mango, Gurke · 8 Vegi. Rolls (inkl. Miso-Suppe oder Gyosa)", price: "18,50 €", veg: true },
            { code: "U16", name: "Veggie Spezial", desc: "Gurke, Avocado, Tofutasche und Cream Cheese, umwickelt mit Avocado", allergens: "A,F", price: "4 Stk 7,90 € / 6 Stk 15,90 €", veg: true },
            { code: "CR6", name: "Veggie Crunchy", desc: "Tempura-Reisrolle mit Avocado, Gurke und Kürbis, Unagi Soße, Mayonnaise", price: "6 Stk 8,90 € / 12 Stk 16,50 €", veg: true }
          ]
        }
      ]
    },
    {
      id: "dessert",
      label: "Dessert",
      note: "Süße Abschlüsse aus Japan und Vietnam.",
      subcategories: [
        {
          title: "Nachtisch",
          items: [
            { code: "160", name: "Chuối Chiên", desc: "Gebackene Banane", allergens: "A", price: "5,90 €", veg: true },
            { code: "161", name: "Chuối Chiên Với Kem", desc: "Gebackene Banane mit Vanille-Eis", allergens: "A", price: "6,90 €", veg: true },
            { code: "162", name: "Japanische MOCHI Ice Cream – Matcha Tea", desc: "Matcha Tea 2 Stk. mit Vanille-Eis", price: "6,90 €", veg: true },
            { code: "163", name: "Japanische MOCHI Ice Cream – Mango", desc: "Mango 2 Stk. mit Vanille-Eis", price: "6,90 €", veg: true },
            { code: "164", name: "Japanische MOCHI Ice Cream – Erdbeere", desc: "Erdbeere 2 Stk. mit Vanille-Eis", price: "6,90 €", veg: true },
            { code: "165", name: "Japanische MOCHI Ice Cream – Coconut", desc: "Coconut 2 Stk. mit Vanille-Eis", price: "6,90 €", veg: true },
            { code: "166", name: "Gebackenes Eis mit Sahne", desc: "Knusprig gebackenes Eis mit Sahne", allergens: "A,C", price: "6,90 €", veg: true },
            { code: "167", name: "Bananen Split", desc: "Gespaltene Banane mit Erdbeere-, Schoko- und Vanilleeis", price: "6,90 €", veg: true },
            { code: "168", name: "Gemischtes Eis mit Sahne", desc: "Gemischte Eissorten mit Sahne", price: "6,50 €", veg: true },
            { code: "169", name: "Zitrone-Eis", desc: "ganze Zitrone, gefüllt mit Zitronen-Eiscreme", price: "7,50 €", veg: true },
            { code: "170", name: "Kokos-Eis", desc: "1/2 Kokosnuss, gefüllt mit Kokosnuss-Eiscreme", price: "7,50 €", veg: true }
          ]
        }
      ]
    },
    {
      id: "getraenke",
      label: "Getränke",
      note: "Hausgemachte Erfrischungen, erlesene Tees, asiatische Biere, offene Weine, Cocktails & Aperitifs.",
      subcategories: [
        {
          title: "Hausgemachte Getränke & Summer Breeze (alkoholfrei)",
          items: [
            { code: "G1", name: "YOKO Eistee", desc: "aus schwarzem Tee gekocht, Limette-Geschmack", allergens: "9", price: "6,90 €" },
            { code: "G2", name: "Melone Eistee", desc: "aus grünem Tee gekocht, Wassermelonen-Geschmack", allergens: "1,9", price: "6,90 €" },
            { code: "G3", name: "Red Geisha", desc: "Limetten, Wild Berry, Sodawasser mit Beeren", allergens: "1,3", price: "6,90 €" },
            { code: "G4", name: "Ginger Breeze", desc: "Vietnamesische Kräuter in Eis mit Ginger und Zitronengras", price: "6,90 €" },
            { code: "G5", name: "Maralover", desc: "Frische Passionsfrucht, Sodawasser", price: "6,90 €" },
            { code: "G6", name: "Limetten Drink", desc: "Frische Limette, brauner Zucker und Minze", price: "6,90 €" },
            { code: "G7", name: "Lychee Land", desc: "Lycheesaft, Limette, Soda", allergens: "3", price: "6,90 €" },
            { code: "G11", name: "Mango – Summer Breeze", desc: "Fruchtsaft mit geraspeltem Eis und frischer Minze", price: "6,90 €" },
            { code: "G12", name: "Lychee – Summer Breeze", desc: "Fruchtsaft mit geraspeltem Eis und frischer Minze", price: "6,90 €" },
            { code: "G13", name: "Guave – Summer Breeze", desc: "Fruchtsaft mit geraspeltem Eis und frischer Minze", price: "6,90 €" }
          ]
        },
        {
          title: "Alkoholfreie Getränke & Säfte / Schorle",
          items: [
            { code: "G21", name: "Stilles Wasser (Teinacher)", desc: "0,25l / 0,75l", price: "3,20 € / 6,50 €" },
            { code: "G22", name: "Sprudel (Mineralwasser)", desc: "0,25l / 0,75l", price: "3,20 € / 6,50 €" },
            { code: "G23", name: "Coca Cola", desc: "0,2l / 0,4l", allergens: "1,2,3,4,5", price: "3,20 € / 4,00 €" },
            { code: "G24", name: "Coca Cola Light", desc: "0,2l / 0,4l", allergens: "1,2,3,4,5", price: "3,20 € / 4,00 €" },
            { code: "G25", name: "Coca Cola Zero", desc: "0,2l / 0,4l", allergens: "1,2,3,4,5", price: "3,20 € / 4,00 €" },
            { code: "G26", name: "Fanta", desc: "0,2l / 0,4l", allergens: "1,2,3,4,5", price: "3,20 € / 4,00 €" },
            { code: "G27", name: "Sprite", desc: "0,2l / 0,4l", allergens: "1,2,3,4,5", price: "3,20 € / 4,00 €" },
            { code: "G28", name: "Mezzo-Mix", desc: "0,2l / 0,4l", allergens: "1,2,3,4,5", price: "3,20 € / 4,00 €" },
            { code: "G29", name: "Orangina (rot)", desc: "0,25l", price: "3,90 €" },
            { code: "G30", name: "Orangina (gelb)", desc: "0,25l", price: "3,90 €" },
            { code: "G31", name: "Bitter Lemon", desc: "0,2l", price: "3,90 €" },
            { code: "G32", name: "Ginger Ale", desc: "0,2l", price: "3,90 €" },
            { code: "G41–G48", name: "Säfte o. Schorle", desc: "Lychee (G41), Mango (G42), Guave (G43), Apfelsaft (G44), Orangensaft (G45), Johannisbeersaft (G46), Maracujasaft (G47), Ananas (G48) · 0,2l / 0,4l", price: "3,50 € / 4,90 €" }
          ]
        },
        {
          title: "Warme Getränke",
          items: [
            { code: "G50", name: "Vietnamesischer Grüner Tee", desc: "Traditionell aufgebrüht", price: "4,20 €" },
            { code: "G51", name: "Chinesischer Jasmin Tee", desc: "Blumig & aromatisch", price: "4,20 €" },
            { code: "G52", name: "Frischer Minztee mit Orangenscheibe & Honig", desc: "Frisch aufgebrüht", price: "4,20 €" },
            { code: "G53", name: "Frischer Ingwertee mit Orangenscheibe & Honig", desc: "Wohltuend & aromatisch", price: "4,20 €" },
            { code: "G54", name: "Zen YOKO Tee", desc: "Wertvoller & gesunder Tee aus der asiatischen Heilkräuter-Medizin mit Gojibeeren, Ume-Pflaume, Süßholz, Chrysanthemenblüten und Asteraae-Wurzel", price: "5,00 €" },
            { code: "G55", name: "Kaffee", desc: "Frisch gebrüht", allergens: "11", price: "3,50 €" },
            { code: "G56", name: "Cappuccino", desc: "Mit feinem Milchschaum", allergens: "11", price: "4,50 €" },
            { code: "G57", name: "Espresso", desc: "Kräftiger Espresso", allergens: "11", price: "3,00 €" },
            { code: "G58", name: "Double Espresso", desc: "Doppelter Espresso", allergens: "11", price: "4,90 €" },
            { code: "G59", name: "Vietnamesischer Kaffee", desc: "Traditionell vietnamesisch zubereitet", allergens: "11", price: "5,90 €" },
            { code: "G60", name: "Vietnamesischer Eis-Kaffee", desc: "Auf Eis serviert", allergens: "11", price: "6,90 €" }
          ]
        },
        {
          title: "Biere",
          items: [
            { code: "G61", name: "Karlsberg Ur-Pils", desc: "0,3l / 0,5l", price: "3,30 € / 4,90 €" },
            { code: "G62", name: "Radler / Panaché", desc: "0,3l / 0,5l", price: "3,30 € / 4,90 €" },
            { code: "G63", name: "Cola-Bier / Gespritztes", desc: "0,3l / 0,5l", price: "3,30 € / 4,90 €" },
            { code: "G64", name: "Picon Bier", desc: "0,3l / 0,5l", price: "4,50 € / 5,90 €" },
            { code: "G65", name: "Flasche Karlsberg Weizen", desc: "hell / dunkel / alkoholfrei · 0,5l", price: "5,20 €" },
            { code: "G66", name: "Flasche Gründels Fresh alkoholfrei", desc: "0,33l", price: "3,90 €" },
            { code: "G67", name: "Flasche Gründels alkoholfrei", desc: "0,33l", price: "3,90 €" },
            { code: "G68", name: "Flasche Saigon Bier", desc: "0,33l", price: "4,50 €" },
            { code: "G69", name: "Flasche Kirin Bier", desc: "0,33l", price: "4,50 €" },
            { code: "G70", name: "Flasche Asahi Bier", desc: "0,33l", price: "4,50 €" },
            { code: "G71", name: "Flasche Singha Bier", desc: "0,33l", price: "4,50 €" }
          ]
        },
        {
          title: "Offene Weine",
          items: [
            { code: "G101", name: "Grauer Burgunder, trocken D.Q. – VJ", desc: "Weißwein · Fruchtaromen von Birne und Pfirsich mit pikanter Säure · 0,1l / 0,2l / 1l", price: "3,40 € / 6,20 € / 25,00 €" },
            { code: "G102", name: "Grauer Burgunder Spätlese – Petgen", desc: "Weißwein · Trocken, edel, ausdrucksstarker, voller Körper · 0,1l / 0,2l / 0,75l", price: "4,50 € / 7,50 € / 25,00 €" },
            { code: "G103", name: "Pinot Blanc – Gisselbrecht", desc: "Weißwein · Rund und delikat mit sortentypischen Aromen · 0,1l / 0,2l / 0,75l", price: "4,50 € / 7,50 € / 25,00 €" },
            { code: "G111", name: "Chateau Mentone Côte de Provence", desc: "Rosé · Expressive Aromen von roten Früchten, Frische und mineralisches Finale · 0,1l / 0,2l / 1l", price: "3,40 € / 6,20 € / 25,00 €" },
            { code: "G112", name: "Chateau de Gairard Rosé – Bio", desc: "Rosé · Trocken aus hochreifen Trauben · 0,1l / 0,2l / 0,75l", price: "4,50 € / 7,50 € / 25,00 €" },
            { code: "G121", name: "Beaujolais Parcellaire – AB", desc: "Rotwein · Kräftige rubinrote Farbe, intensive blumige Aromen · 0,1l / 0,2l / 0,75l", price: "4,50 € / 7,50 € / 25,00 €" },
            { code: "G122", name: "Rocca Bastia Primitivo IGP", desc: "Rotwein · Duft nach Kirschen, Brombeeren und Gewürzen, kräftig & balanciert · 0,1l / 0,2l / 0,75l", price: "4,50 € / 7,50 € / 25,00 €" },
            { code: "G131", name: "Weinschorle", desc: "0,2l", price: "5,20 €" }
          ]
        },
        {
          title: "Cocktails (alkoholfrei & mit Alkohol)",
          items: [
            { code: "G301", name: "Cindarella (alkoholfrei)", desc: "Ananas, Orangensaft, Sahne, Coconut cream, Grenadine", allergens: "1,2", price: "7,90 €" },
            { code: "G302", name: "CraciCoconut (alkoholfrei)", desc: "Mango, Guave, Maracuja, Coconut cream", allergens: "2", price: "7,90 €" },
            { code: "G303", name: "Fruit Punch (alkoholfrei)", desc: "Zitrone, Orangensaft, Ananas, Mango, Maracujasirup, Grenadine", allergens: "1,2", price: "7,90 €" },
            { code: "G304", name: "Orangenwelt (alkoholfrei)", desc: "Orangen, Maracujasaft, Sahne, Mandelsirup", price: "7,90 €" },
            { code: "G305", name: "Pinacoco (alkoholfrei)", desc: "Ananassaft, Coconut cream, Sahne", price: "7,90 €" },
            { code: "G401", name: "Planters Punch", desc: "Orange, Zitronensaft, brauner Rum, Grenadine", allergens: "1,2", price: "9,90 €" },
            { code: "G402", name: "Caipirinha", desc: "Limette, Limettensirup, Zuckersirup, Cachaca Rum", price: "9,90 €" },
            { code: "G403", name: "Sex on the Beach", desc: "Wodka, Pfirsichlikör, Zitronensaft, Orangensaft, Cranberry Juice", allergens: "1,2", price: "9,90 €" },
            { code: "G404", name: "Blue Jeans", desc: "Wodka, Blue Curacao, Ananassaft, Grapefruitsaft", allergens: "2", price: "9,90 €" },
            { code: "G405", name: "Pina Colada", desc: "Ananassaft, Coconut cream, Sahne, white Rum", allergens: "1,2", price: "9,90 €" },
            { code: "G406", name: "Maitai", desc: "Limette, brauner Rum, Cointreau, Captain Morgan, Mandelsirup, Limettensirup", allergens: "2", price: "10,50 €" },
            { code: "G407", name: "Phuket Coco", desc: "Coconut cream, Mangosirup, brauner Rum, Captain Morgan", price: "9,90 €" },
            { code: "G408", name: "Mojito", desc: "Limette, Rohrzucker, Minzblätter, white Rum und Midori Melon", price: "10,50 €" }
          ]
        },
        {
          title: "Aperitifs, Longdrinks & Spirituosen",
          items: [
            { code: "G501", name: "Hugo's", desc: "St. Germain Likör, Prosecco, Soda, Limette und Minze", price: "7,50 €" },
            { code: "G502", name: "Aperol Spritz", desc: "Klassischer Aperitif", price: "7,50 €" },
            { code: "G503", name: "Lillet Wild Berry", desc: "Fruchtig & erfrischend", price: "7,50 €" },
            { code: "G504", name: "Melone Spritz", desc: "Fruchtiger Spritz", price: "7,50 €" },
            { code: "G511", name: "Crémant", desc: "0,1l", price: "4,50 €" },
            { code: "G513", name: "Campari Orange", desc: "0,1l", price: "5,50 €" },
            { code: "G514", name: "Campari Soda", desc: "0,1l", price: "5,50 €" },
            { code: "G515", name: "Gin Tonic", desc: "0,1l", price: "5,50 €" },
            { code: "G521", name: "Martini", desc: "weiß / rot / dry · 5cl", price: "4,00 €" },
            { code: "G522", name: "Ramazzotti", desc: "5cl", price: "4,00 €" },
            { code: "G523", name: "Pflaumenwein", desc: "warm oder kalt · 5cl", price: "4,00 €" },
            { code: "G524", name: "Sake", desc: "japanischer Reiswein · 5cl", price: "4,00 €" },
            { code: "G525", name: "Ricard", desc: "4cl", price: "4,00 €" },
            { code: "G531", name: "Reisschnaps Nep Moi", desc: "2cl", price: "4,50 €" },
            { code: "G532", name: "Vodka", desc: "2cl", price: "4,00 €" },
            { code: "G533", name: "Tequila", desc: "2cl", price: "4,00 €" },
            { code: "G534", name: "Fernet Branca", desc: "2cl", price: "4,00 €" },
            { code: "G535", name: "Williams Birne", desc: "2cl", price: "4,00 €" },
            { code: "G537", name: "Chivas Regal", desc: "2cl", price: "4,00 €" },
            { code: "G539", name: "Remy Martin", desc: "2cl", price: "4,00 €" },
            { code: "G540", name: "Gin", desc: "2cl", price: "4,00 €" },
            { code: "G541", name: "Bailey's", desc: "4cl", price: "4,50 €" }
          ]
        }
      ]
    }
  ],

  allergens: [
    { code: "A", name: "Glutenhaltiges Getreide und daraus gewonnene Erzeugnisse" },
    { code: "B", name: "Krebstiere und daraus gewonnene Erzeugnisse" },
    { code: "C", name: "Eier von Geflügel und daraus gewonnene Erzeugnisse" },
    { code: "D", name: "Fisch und daraus gewonnene Erzeugnisse (außer Fischgelatine)" },
    { code: "E", name: "Erdnüsse und daraus gewonnene Erzeugnisse" },
    { code: "F", name: "Soja und daraus gewonnene Erzeugnisse" },
    { code: "G", name: "Milch von Säugetieren und daraus gewonnene Erzeugnisse (inklusive Laktose)" },
    { code: "H", name: "Schalenfrüchte und daraus gewonnene Erzeugnisse" },
    { code: "I", name: "Sellerie und daraus gewonnene Erzeugnisse" },
    { code: "J", name: "Senf und daraus gewonnene Erzeugnisse" },
    { code: "K", name: "Sesamsamen und daraus gewonnene Erzeugnisse" },
    { code: "L", name: "Schwefeldioxid und Sulfite" },
    { code: "M", name: "Lupine und daraus gewonnene Erzeugnisse" },
    { code: "N", name: "Weichtiere wie Schnecken, Muscheln, Tintenfische und daraus gewonnene Erzeugnisse" }
  ],

  additives: [
    { code: "1", name: "Konservierungsstoff" },
    { code: "2", name: "Farbstoff" },
    { code: "3", name: "Antioxidationsmittel" },
    { code: "4", name: "Süßungsmittel Saccharin" },
    { code: "5", name: "Süßungsmittel Cyclamat" },
    { code: "6", name: "Süßungsmittel Aspartam" },
    { code: "7", name: "Süßungsmittel Acesulfam" },
    { code: "8", name: "Phosphat" },
    { code: "9", name: "Geschwefelt" },
    { code: "10", name: "Chininhaltig" },
    { code: "11", name: "Koffeinhaltig" },
    { code: "12", name: "mit Geschmacksverstärker" },
    { code: "13", name: "geschwärzt" },
    { code: "14", name: "gewachst" },
    { code: "15", name: "gentechnisch verändert" }
  ]
};
