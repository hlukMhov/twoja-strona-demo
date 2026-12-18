'use strict';
/* Base markup is English even without JavaScript. Only matching source text
   and accessibility attributes are localized; IDs, selectors and URLs stay stable. */
(() => {
  const polish = new Map(Object.entries({
  "Four interactive website concepts: car detailing, a bistro, a boutique hotel, and a real estate development.": "Cztery interaktywne koncepcje stron: detailing, bistro, hotel butikowy i inwestycja mieszkaniowa.",
  "Four interactive demos, from local businesses to an apartment development.": "Cztery interaktywne projekty, od lokalnych firm po inwestycję mieszkaniową.",
  "Real Estate Showcase": "Prezentacja nieruchomości",
  "Real estate · interactive apartment listings and floor plans": "Nieruchomości · interaktywny katalog mieszkań i rzuty",
  "Three interactive website concepts: car detailing, a bistro, and a boutique hotel.": "Trzy interaktywne koncepcje stron internetowych: detailing, bistro i hotel.",
  "Projects": "Projekty",
  "Websites in action.": "Strony w praktyce.",
  "Three interactive demos, each with three different visual styles.": "Trzy interaktywne projekty demonstracyjne. Każdy ma trzy warianty stylistyczne.",
  "Car detailing · service packages and a price estimator": "Detailing · pakiety i kalkulator orientacyjnej ceny",
  "Restaurant · filterable seasonal menu": "Gastronomia · sezonowa karta z filtrami",
  "Hotel · room selection and stay estimator": "Hotel · wybór pokoju i koszt pobytu",
  "Fictional brands and illustrative photos. These sites do not send forms or accept bookings.": "Fikcyjne marki, zdjęcia ilustracyjne. Strony nie wysyłają formularzy i nie przyjmują rezerwacji.",
  "Twoja strona · demo portfolio": "Twoja strona · portfolio demonstracyjne",
  "A seasonal bistro demo with an interactive menu.": "Demo sezonowego bistro z interaktywną kartą.",
  "Pora Bistro — Forma Studio demo": "Pora Bistro — demo Forma Studio",
  "Skip to content": "Przejdź do treści",
  "Demo websites": "Branże demonstracyjne",
  "Compare designs": "Porównaj projekty",
  "Choose a style": "Wybierz styl",
  "The same menu, three different layouts.": "Ta sama karta dań, trzy różne układy.",
  "Design styles": "Style projektu",
  "Seasonal": "Sezonowe",
  "Evening": "Wieczór",
  "Seasonal bistro": "Bistro sezonowe",
  "Menu": "Karta dań",
  "Seasonal menu · demo": "Karta sezonowa · demo",
  "Pull up a chair.": "Przy stole.",
  "Stay a little longer.": "Na dłużej.",
  "Oven-roasted vegetables, house-made bread, and a short menu that changes with the seasons.": "Warzywa z pieca, własny chleb i krótkie menu, które zmienia się razem z porą roku.",
  "Explore the menu": "Zobacz kartę dań",
  "Roasted cabbage with herbs on a ceramic plate": "Pieczona kapusta z ziołami na ceramicznym talerzu",
  "From the kitchen": "Prosto z kuchni",
  "Filter the menu": "Filtruj kartę dań",
  "All dishes": "Wszystko",
  "Vegetarian": "Wegetariańskie",
  "Desserts": "Desery",
  "Oven-roasted cabbage": "Kapusta z pieca",
  "Brown butter, herbs, and toasted seeds.": "Palone masło, zioła, prażone pestki.",
  "PLN 34": "34 zł",
  "Pan-seared chicken": "Kurczak z patelni",
  "Mashed potatoes, onions, and thyme sauce.": "Purée ziemniaczane, cebulka, sos tymiankowy.",
  "PLN 56": "56 zł",
  "Mushrooms on toast": "Grzyby na grzance",
  "Sourdough, cream, and chives.": "Chleb na zakwasie, śmietana, szczypiorek.",
  "PLN 38": "38 zł",
  "Warm apple pie": "Szarlotka na ciepło",
  "Apples, crumble, and vanilla ice cream.": "Jabłka, kruszonka, lody waniliowe.",
  "PLN 26": "26 zł",
  "Roasted mushrooms on toast on a wooden table": "Grzanka z pieczonymi grzybami na drewnianym stole",
  "Sample menu and prices. This is not a restaurant offer.": "Przykładowa karta i ceny. To nie jest oferta restauracji.",
  "Fictional brand · illustrative photos · Forma Studio demo": "Fikcyjna marka · zdjęcia ilustracyjne · demo Forma Studio",
  "All projects": "Wszystkie projekty",
  "A boutique hotel demo with room selection and a stay estimator.": "Demo hotelu butikowego z wyborem pokoju i kalkulatorem pobytu.",
  "Cicha Dolina — Forma Studio demo": "Cicha Dolina — demo Forma Studio",
  "The same rooms and calculator, three different layouts.": "Te same pokoje i kalkulator, trzy różne układy.",
  "Valley": "Dolina",
  "Boutique": "Butik",
  "Night": "Noc",
  "Rooms": "Pokoje",
  "Your stay": "Twój pobyt",
  "Bright suite overlooking the hills": "Jasny apartament z widokiem na wzgórza",
  "Boutique hotel · demo": "Hotel butikowy · demo",
  "Wake up": "Budź się",
  "in the hills.": "wśród wzgórz.",
  "Plan your stay": "Zaplanuj pobyt",
  "Slow mornings": "Spokojne poranki",
  "Two ways to unwind.": "Dwa sposoby na odpoczynek.",
  "Bed beside the suite’s large window": "Łóżko przy dużym oknie apartamentu",
  "2 guests · valley view": "2 osoby · widok na dolinę",
  "Panorama Suite": "Apartament Panorama",
  "Choose · PLN 520/night": "Wybierz · 520 zł/noc",
  "Seating area in the Forest Room": "Strefa do odpoczynku w pokoju Leśnym",
  "2 guests · seating area": "2 osoby · kącik wypoczynkowy",
  "Forest Room": "Pokój Leśny",
  "Choose · PLN 360/night": "Wybierz · 360 zł/noc",
  "Stay estimator": "Kalkulator pobytu",
  "Choose your dates.": "Wybierz termin.",
  "Check-in": "Przyjazd",
  "Check-out": "Wyjazd",
  "Room": "Pokój",
  "Estimate the cost": "Oblicz koszt",
  "Price preview only. This demo does not check live availability or make reservations.": "Podgląd ceny. Demo nie sprawdza realnej dostępności ani nie rezerwuje pobytu.",
  "A car detailing demo website with a price estimator.": "Demonstracyjna strona detailingu z orientacyjną wyceną.",
  "Linia Detail — car detailing demo": "Linia Detail — demo studia detailingu",
  "Main navigation": "Główna",
  "Packages": "Pakiety",
  "Details": "Detale",
  "Estimate": "Wycena",
  "The same content and estimator.": "Ta sama treść i kalkulator.",
  "Studio: light reflections.": "Studio: świetlne refleksy.",
  "Light": "Jasny",
  "Reduce motion": "Ogranicz animacje",
  "Sample detailing studio · demo": "Przykładowe studio · projekt demo",
  "Detailing you": "Detailing, który",
  "can see.": "widać.",
  "Interior detailing, hand washing, and paint correction. Choose a package to get an estimate for your car.": "Pielęgnacja wnętrza, mycie detailingowe i korekta lakieru. Wybierz pakiet i sprawdź orientacyjny koszt dla swojego auta.",
  "Estimate your price": "Policz koszt",
  "Compare packages": "Porównaj pakiety",
  "Graphite coupe in a dark detailing studio": "Grafitowe coupé w ciemnym studiu detailingu",
  "Concept image · Linia Detail": "Wizualizacja · Linia Detail",
  "Detailing services": "Zakres usług",
  "Interior": "Wnętrze",
  "Hand wash": "Mycie ręczne",
  "Paint correction": "Korekta lakieru",
  "Find the right care for your car.": "Wybierz, czego potrzebuje auto.",
  "CABIN CARE": "PIELĘGNACJA KABINY",
  "Vacuuming, cleaning plastic trim and windows, and refreshing the interior.": "Odkurzanie, pielęgnacja plastików, mycie szyb i odświeżenie wnętrza.",
  "From PLN 280": "od 280 zł",
  "Choose interior detailing": "Wybierz wnętrze",
  "EXTERIOR CARE": "CZYSTE NADWOZIE",
  "Detailing wash": "Mycie detailingowe",
  "Hand washing the body, wheels, and recesses, followed by careful drying.": "Mycie ręczne nadwozia, felg i wnęk oraz bezpieczne osuszenie.",
  "From PLN 180": "od 180 zł",
  "Choose the wash": "Wybierz mycie",
  "PAINT AND PROTECTION": "LAKIER I ZABEZPIECZENIE",
  "Correction and protection": "Korekta i ochrona",
  "Single-stage paint correction and a protective coat of wax.": "Jednoetapowa korekta lakieru i zabezpieczenie woskiem.",
  "From PLN 790": "od 790 zł",
  "Choose paint correction": "Wybierz korektę",
  "Up close": "Z bliska",
  "Every detail counts.": "Liczy się każdy detal.",
  "Three close-ups from the same studio concept.": "Trzy kadry z jednej wizualizacji studyjnej.",
  "Close-up of the graphite coupe’s headlight": "Zbliżenie na reflektor grafitowego coupé",
  "Headlight": "Reflektor",
  "Front wheel and wheel arch of the graphite coupe": "Przednia felga i nadkole grafitowego coupé",
  "Wheel": "Felga",
  "Studio lights reflected in the graphite paintwork": "Odbicie lamp studyjnych na grafitowym lakierze",
  "Paintwork": "Lakier",
  "Under the studio lights": "Studio pod światłem",
  "Light brings out the detail.": "To światło pokazuje detal.",
  "Move the light across the bodywork to see how the finish changes.": "Przesuń światło nad nadwoziem, żeby zobaczyć, jak zmienia się sposób, w jaki widać lakier.",
  "Light position": "Pozycja światła",
  "Drag the slider or use the arrow keys": "Przeciągnij suwak albo użyj strzałek",
  "A lighting illustration, not before-and-after photos.": "Wizualizacja oświetlenia, nie zdjęcia przed i po.",
  "Lighting illustration of the graphite car": "Wizualizacja oświetlenia grafitowego auta",
  "Calculator": "Kalkulator",
  "Get an estimate in a minute.": "Sprawdź koszt w minutę.",
  "Choose a service and vehicle size. The final price depends on the car’s condition.": "Wybierz usługę i gabaryt auta. Cena końcowa zależy od stanu pojazdu.",
  "Demo mode: this form sends nothing. Do not enter contact details.": "Tryb demo: formularz niczego nie wysyła. Nie wpisuj danych kontaktowych.",
  "Price estimator": "Kalkulator wyceny",
  "Package": "Pakiet",
  "Vehicle size": "Wielkość auta",
  "Small / compact": "Małe / kompakt",
  "Sedan / wagon": "Sedan / kombi",
  "Show estimate": "Pokaż wycenę",
  "Enable JavaScript to calculate a price. See Packages for starting prices.": "Włącz JavaScript, aby policzyć cenę. Ceny bazowe znajdziesz w sekcji Pakiety.",
  "Sample prices only; not a quote.": "Ceny przykładowe, nie stanowią oferty.",
  "Before your visit": "Przed wizytą",
  "Is the estimate the final price?": "Czy podana cena jest ostateczna?",
  "No. The calculator gives you a starting point. The final price depends on the vehicle inspection and the scope of work.": "Nie. Kalkulator daje punkt odniesienia; ostateczną cenę ustala się po ocenie auta i zakresu.",
  "Does the form book an appointment?": "Czy formularz rezerwuje termin?",
  "No. This interactive demo does not make bookings or send data.": "Nie. To interaktywne demo bez realnych rezerwacji i bez wysyłania danych.",
  "Linia Detail is a fictional brand · Forma Studio demo": "Linia Detail to marka fikcyjna · demo Forma Studio",
  "Back to the portfolio": "Powrót do portfolio",
  "Twoja strona | Demo websites": "Twoja strona | Projekty demonstracyjne",
  "Real Estate": "Nieruchomości",
  "Site language": "Język strony",
  "Lunch": "Lunch dzienny",
  "SUV / van": "SUV / samochód dostawczy"
}));
  const controls = [...document.querySelectorAll('[data-demo-language]')];
  const wrapper = document.querySelector('[data-i18n-lang]');
  const source = [];
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
    if (node.parentElement?.closest('script,style,[data-demo-language]')) continue;
    const value = node.nodeValue;
    const translated = polish.get(value.trim());
    if (translated) source.push([next => { node.nodeValue = next; }, value, value.replace(value.trim(), translated)]);
  }
  for (const element of document.querySelectorAll('[aria-label],[alt],meta[name="description"]')) {
    if (element.matches('[data-demo-language]')) continue;
    for (const key of ['aria-label', 'alt', 'content']) {
      const value = element.getAttribute(key);
      if (polish.has(value)) source.push([next => element.setAttribute(key, next), value, polish.get(value)]);
    }
  }
  const englishTitle = document.title;
  const key = 'forma-demo-language';
  const explicit = new URL(location.href).searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  let language;
  const api = {
    get language() { return language; },
    t: (en, pl) => language === 'pl' ? pl : en,
    amount: amount => new Intl.NumberFormat(language === 'pl' ? 'pl-PL' : 'en', {
      style: 'currency', currency: 'PLN', currencyDisplay: language === 'pl' ? 'symbol' : 'code', maximumFractionDigits: 0
    }).format(amount),
    title: () => language === 'pl' ? polish.get(englishTitle) || englishTitle : englishTitle
  };
  window.demoLocale = api;
  function setLanguage(next, persist = false) {
    language = next === 'pl' ? 'pl' : 'en';
    if (persist) {
      try { localStorage.setItem(key, language); } catch {}
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', language);
        history.replaceState(null, '', url);
      }
    }
    document.documentElement.lang = language;
    document.title = api.title();
    for (const [write, en, pl] of source) write(language === 'pl' ? pl : en);
    for (const button of controls) {
      const isEnglish = button.dataset.demoLanguage === 'en';
      const label = isEnglish ? api.t('English', 'Angielski') : api.t('Polish', 'Polski');
      button.setAttribute('aria-pressed', String(button.dataset.demoLanguage === language));
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    for (const link of document.querySelectorAll('[data-property-demo]')) link.setAttribute('href', language === 'pl' ? 'nieruchomosci.html?portfolio=1' : 'real-estate.html');
    document.dispatchEvent(new Event('demo:language'));
  }
  for (const button of controls) button.addEventListener('click', () => setLanguage(button.dataset.demoLanguage, true));
  const hasExplicit = explicit === 'pl' || explicit === 'en';
  setLanguage(hasExplicit ? explicit : saved, hasExplicit);
  if (wrapper) { wrapper.hidden = false; wrapper.closest('.demo-language').hidden = false; }
})();


