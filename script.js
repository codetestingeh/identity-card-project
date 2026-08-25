/* =========================================================
   IDENTITY CARD GENERATOR - JAVASCRIPT
   Only the fingerprint/signature are generated automatically.
   All personal information comes from the user.
   ========================================================= */

/* ---------------------------------------------------------
   Country -> City data (real countries and real major cities)
   --------------------------------------------------------- */
const locations = {
    "Afghanistan": ["Kabul", "Kandahar", "Herat", "Mazar-i-Sharif", "Jalalabad"],
    "Albania": ["Tirana", "Durres", "Vlore", "Elbasan", "Shkoder"],
    "Algeria": ["Algiers", "Oran", "Constantine", "Annaba", "Blida"],
    "Andorra": ["Andorra la Vella", "Escaldes-Engordany", "Encamp", "Sant Julia de Loria", "La Massana"],
    "Angola": ["Luanda", "Huambo", "Lobito", "Benguela", "Lubango"],
    "Antigua and Barbuda": ["St. John's", "All Saints", "Liberta", "Potters Village", "Bolans"],
    "Argentina": ["Buenos Aires", "Cordoba", "Rosario", "Mendoza", "La Plata"],
    "Armenia": ["Yerevan", "Gyumri", "Vanadzor", "Vagharshapat", "Abovyan"],
    "Australia": ["Canberra", "Sydney", "Melbourne", "Brisbane", "Perth"],
    "Austria": ["Vienna", "Graz", "Linz", "Salzburg", "Innsbruck"],
    "Azerbaijan": ["Baku", "Ganja", "Sumqayit", "Mingachevir", "Shirvan"],
    "Bahamas": ["Nassau", "Freeport", "West End", "Coopers Town", "Marsh Harbour"],
    "Bahrain": ["Manama", "Muharraq", "Riffa", "Hamad Town", "A'ali"],
    "Bangladesh": ["Dhaka", "Chittagong", "Khulna", "Rajshahi", "Sylhet"],
    "Barbados": ["Bridgetown", "Speightstown", "Oistins", "Bathsheba", "Holetown"],
    "Belarus": ["Minsk", "Gomel", "Mogilev", "Vitebsk", "Grodno"],
    "Belgium": ["Brussels", "Antwerp", "Ghent", "Charleroi", "Liege"],
    "Belize": ["Belmopan", "Belize City", "San Ignacio", "Orange Walk", "Dangriga"],
    "Benin": ["Porto-Novo", "Cotonou", "Parakou", "Djougou", "Bohicon"],
    "Bhutan": ["Thimphu", "Phuntsholing", "Punakha", "Wangdue Phodrang", "Paro"],
    "Bolivia": ["Sucre", "La Paz", "Santa Cruz de la Sierra", "Cochabamba", "Oruro"],
    "Bosnia and Herzegovina": ["Sarajevo", "Banja Luka", "Tuzla", "Zenica", "Mostar"],
    "Botswana": ["Gaborone", "Francistown", "Molepolole", "Maun", "Serowe"],
    "Brazil": ["Brasilia", "Sao Paulo", "Rio de Janeiro", "Salvador", "Fortaleza"],
    "Brunei": ["Bandar Seri Begawan", "Kuala Belait", "Seria", "Tutong", "Bangar"],
    "Bulgaria": ["Sofia", "Plovdiv", "Varna", "Burgas", "Ruse"],
    "Burkina Faso": ["Ouagadougou", "Bobo-Dioulasso", "Koudougou", "Ouahigouya", "Banfora"],
    "Burundi": ["Gitega", "Bujumbura", "Muyinga", "Ruyigi", "Ngozi"],
    "Cabo Verde": ["Praia", "Mindelo", "Santa Maria", "Assomada", "Espargos"],
    "Cambodia": ["Phnom Penh", "Siem Reap", "Battambang", "Sihanoukville", "Kampong Cham"],
    "Cameroon": ["Yaounde", "Douala", "Garoua", "Bamenda", "Maroua"],
    "Canada": ["Ottawa", "Toronto", "Vancouver", "Montreal", "Calgary"],
    "Central African Republic": ["Bangui", "Bimbo", "Berberati", "Carnot", "Bambari"],
    "Chad": ["N'Djamena", "Moundou", "Sarh", "Abeche", "Kelo"],
    "Chile": ["Santiago", "Valparaiso", "Concepcion", "La Serena", "Antofagasta"],
    "China": ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu"],
    "Colombia": ["Bogota", "Medellin", "Cali", "Barranquilla", "Cartagena"],
    "Comoros": ["Moroni", "Mutsamudu", "Fomboni", "Domoni", "Tsimbeo"],
    "Congo (Republic)": ["Brazzaville", "Pointe-Noire", "Dolisie", "Nkayi", "Owando"],
    "Congo (DRC)": ["Kinshasa", "Lubumbashi", "Mbuji-Mayi", "Kisangani", "Goma"],
    "Costa Rica": ["San Jose", "Alajuela", "Cartago", "Heredia", "Liberia"],
    "Croatia": ["Zagreb", "Split", "Rijeka", "Osijek", "Zadar"],
    "Cuba": ["Havana", "Santiago de Cuba", "Camaguey", "Holguin", "Santa Clara"],
    "Cyprus": ["Nicosia", "Limassol", "Larnaca", "Paphos", "Famagusta"],
    "Czech Republic": ["Prague", "Brno", "Ostrava", "Plzen", "Liberec"],
    "Denmark": ["Copenhagen", "Aarhus", "Odense", "Aalborg", "Esbjerg"],
    "Djibouti": ["Djibouti City", "Ali Sabieh", "Tadjourah", "Obock", "Dikhil"],
    "Dominica": ["Roseau", "Portsmouth", "Marigot", "Berekua", "Mahaut"],
    "Dominican Republic": ["Santo Domingo", "Santiago", "La Romana", "San Pedro de Macoris", "Puerto Plata"],
    "Ecuador": ["Quito", "Guayaquil", "Cuenca", "Santo Domingo", "Machala"],
    "Egypt": ["Cairo", "Alexandria", "Giza", "Luxor", "Aswan"],
    "El Salvador": ["San Salvador", "Santa Ana", "San Miguel", "Soyapango", "Mejicanos"],
    "Equatorial Guinea": ["Malabo", "Bata", "Ebebiyin", "Aconibe", "Anisoc"],
    "Eritrea": ["Asmara", "Keren", "Massawa", "Assab", "Mendefera"],
    "Estonia": ["Tallinn", "Tartu", "Narva", "Parnu", "Kohtla-Jarve"],
    "Eswatini": ["Mbabane", "Manzini", "Lobamba", "Siteki", "Nhlangano"],
    "Ethiopia": ["Addis Ababa", "Dire Dawa", "Mek'ele", "Gondar", "Bahir Dar"],
    "Fiji": ["Suva", "Nadi", "Lautoka", "Labasa", "Ba"],
    "Finland": ["Helsinki", "Espoo", "Tampere", "Vantaa", "Oulu"],
    "France": ["Paris", "Marseille", "Lyon", "Toulouse", "Nice"],
    "Gabon": ["Libreville", "Port-Gentil", "Franceville", "Oyem", "Moanda"],
    "Gambia": ["Banjul", "Serekunda", "Brikama", "Bakau", "Farafenni"],
    "Georgia": ["Tbilisi", "Batumi", "Kutaisi", "Rustavi", "Zugdidi"],
    "Germany": ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt"],
    "Ghana": ["Accra", "Kumasi", "Tamale", "Sekondi-Takoradi", "Ashaiman"],
    "Greece": ["Athens", "Thessaloniki", "Patras", "Heraklion", "Larissa"],
    "Grenada": ["St. George's", "Gouyave", "Grenville", "Victoria", "Sauteurs"],
    "Guatemala": ["Guatemala City", "Mixco", "Villa Nueva", "Quetzaltenango", "Escuintla"],
    "Guinea": ["Conakry", "Nzerekore", "Kankan", "Kindia", "Labe"],
    "Guinea-Bissau": ["Bissau", "Bafata", "Gabu", "Bissora", "Bolama"],
    "Guyana": ["Georgetown", "Linden", "New Amsterdam", "Anna Regina", "Bartica"],
    "Haiti": ["Port-au-Prince", "Cap-Haitien", "Gonaives", "Les Cayes", "Jacmel"],
    "Honduras": ["Tegucigalpa", "San Pedro Sula", "Choloma", "La Ceiba", "El Progreso"],
    "Hungary": ["Budapest", "Debrecen", "Szeged", "Miskolc", "Pecs"],
    "Iceland": ["Reykjavik", "Kopavogur", "Hafnarfjordur", "Akureyri", "Reykjanesbaer"],
    "India": ["New Delhi", "Mumbai", "Bengaluru", "Kolkata", "Chennai"],
    "Indonesia": ["Jakarta", "Surabaya", "Bandung", "Medan", "Semarang"],
    "Iran": ["Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz"],
    "Iraq": ["Baghdad", "Basra", "Mosul", "Erbil", "Najaf"],
    "Ireland": ["Dublin", "Cork", "Limerick", "Galway", "Waterford"],
    "Israel": ["Jerusalem", "Tel Aviv", "Haifa", "Rishon LeZion", "Beersheba"],
    "Italy": ["Rome", "Milan", "Naples", "Turin", "Palermo"],
    "Ivory Coast": ["Abidjan", "Yamoussoukro", "Bouake", "Daloa", "San-Pedro"],
    "Jamaica": ["Kingston", "Spanish Town", "Montego Bay", "May Pen", "Mandeville"],
    "Japan": ["Tokyo", "Osaka", "Yokohama", "Nagoya", "Sapporo"],
    "Jordan": ["Amman", "Zarqa", "Irbid", "Russeifa", "Aqaba"],
    "Kazakhstan": ["Astana", "Almaty", "Shymkent", "Karaganda", "Aktobe"],
    "Kenya": ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret"],
    "Kiribati": ["South Tarawa", "Betio", "Bikenibeu", "Teaoraereke", "Bairiki"],
    "Kosovo": ["Pristina", "Prizren", "Ferizaj", "Peja", "Gjakova"],
    "Kuwait": ["Kuwait City", "Al Ahmadi", "Hawalli", "As Salimiyah", "Sabah as Salim"],
    "Kyrgyzstan": ["Bishkek", "Osh", "Jalal-Abad", "Karakol", "Tokmok"],
    "Laos": ["Vientiane", "Pakse", "Savannakhet", "Luang Prabang", "Thakhek"],
    "Latvia": ["Riga", "Daugavpils", "Liepaja", "Jelgava", "Jurmala"],
    "Lebanon": ["Beirut", "Tripoli", "Sidon", "Tyre", "Jounieh"],
    "Lesotho": ["Maseru", "Teyateyaneng", "Mafeteng", "Hlotse", "Maputsoe"],
    "Liberia": ["Monrovia", "Gbarnga", "Kakata", "Bensonville", "Harper"],
    "Libya": ["Tripoli", "Benghazi", "Misrata", "Bayda", "Zawiya"],
    "Liechtenstein": ["Vaduz", "Schaan", "Triesen", "Balzers", "Eschen"],
    "Lithuania": ["Vilnius", "Kaunas", "Klaipeda", "Siauliai", "Panevezys"],
    "Luxembourg": ["Luxembourg City", "Esch-sur-Alzette", "Differdange", "Dudelange", "Ettelbruck"],
    "Madagascar": ["Antananarivo", "Toamasina", "Antsirabe", "Fianarantsoa", "Mahajanga"],
    "Malawi": ["Lilongwe", "Blantyre", "Mzuzu", "Zomba", "Kasungu"],
    "Malaysia": ["Kuala Lumpur", "George Town", "Ipoh", "Johor Bahru", "Malacca City"],
    "Maldives": ["Male", "Addu City", "Fuvahmulah", "Kulhudhuffushi", "Thinadhoo"],
    "Mali": ["Bamako", "Sikasso", "Mopti", "Koutiala", "Kayes"],
    "Malta": ["Valletta", "Birkirkara", "Mosta", "Qormi", "Zabbar"],
    "Marshall Islands": ["Majuro", "Ebeye", "Arno", "Jaluit", "Ailinglaplap"],
    "Mauritania": ["Nouakchott", "Nouadhibou", "Kiffa", "Kaedi", "Rosso"],
    "Mauritius": ["Port Louis", "Beau Bassin-Rose Hill", "Vacoas-Phoenix", "Curepipe", "Quatre Bornes"],
    "Mexico": ["Mexico City", "Guadalajara", "Monterrey", "Puebla", "Tijuana"],
    "Micronesia": ["Palikir", "Weno", "Tofol", "Kolonia", "Colonia"],
    "Moldova": ["Chisinau", "Tiraspol", "Balti", "Bender", "Orhei"],
    "Monaco": ["Monaco", "Monte Carlo", "La Condamine", "Fontvieille", "Moneghetti"],
    "Mongolia": ["Ulaanbaatar", "Erdenet", "Darkhan", "Choibalsan", "Moron"],
    "Montenegro": ["Podgorica", "Niksic", "Herceg Novi", "Pljevlja", "Bar"],
    "Morocco": ["Rabat", "Casablanca", "Marrakesh", "Fez", "Tangier"],
    "Mozambique": ["Maputo", "Matola", "Beira", "Nampula", "Chimoio"],
    "Myanmar": ["Naypyidaw", "Yangon", "Mandalay", "Mawlamyine", "Bago"],
    "Namibia": ["Windhoek", "Rundu", "Walvis Bay", "Swakopmund", "Oshakati"],
    "Nauru": ["Yaren", "Denigomodu", "Aiwo", "Baitsi", "Boe"],
    "Nepal": ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Bharatpur"],
    "Netherlands": ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven"],
    "New Zealand": ["Wellington", "Auckland", "Christchurch", "Hamilton", "Tauranga"],
    "Nicaragua": ["Managua", "Leon", "Masaya", "Chinandega", "Granada"],
    "Niger": ["Niamey", "Zinder", "Maradi", "Agadez", "Tahoua"],
    "Nigeria": ["Abuja", "Lagos", "Kano", "Ibadan", "Port Harcourt"],
    "North Korea": ["Pyongyang", "Hamhung", "Chongjin", "Nampo", "Wonsan"],
    "North Macedonia": ["Skopje", "Bitola", "Kumanovo", "Prilep", "Tetovo"],
    "Norway": ["Oslo", "Bergen", "Trondheim", "Stavanger", "Drammen"],
    "Oman": ["Muscat", "Seeb", "Salalah", "Bawshar", "Sohar"],
    "Pakistan": ["Islamabad", "Karachi", "Lahore", "Faisalabad", "Rawalpindi"],
    "Palau": ["Ngerulmud", "Koror", "Airai", "Meyuns", "Kloulklubed"],
    "Palestine": ["Ramallah", "Gaza City", "Hebron", "Nablus", "Bethlehem"],
    "Panama": ["Panama City", "San Miguelito", "Tocumen", "David", "Colon"],
    "Papua New Guinea": ["Port Moresby", "Lae", "Mount Hagen", "Popondetta", "Madang"],
    "Paraguay": ["Asuncion", "Ciudad del Este", "San Lorenzo", "Luque", "Capiata"],
    "Peru": ["Lima", "Arequipa", "Trujillo", "Chiclayo", "Cusco"],
    "Philippines": ["Manila", "Quezon City", "Davao City", "Cebu City", "Zamboanga City"],
    "Poland": ["Warsaw", "Krakow", "Lodz", "Wroclaw", "Poznan"],
    "Portugal": ["Lisbon", "Porto", "Amadora", "Braga", "Coimbra"],
    "Qatar": ["Doha", "Al Rayyan", "Al Wakrah", "Al Khor", "Umm Salal"],
    "Romania": ["Bucharest", "Cluj-Napoca", "Timisoara", "Iasi", "Constanta"],
    "Russia": ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan"],
    "Rwanda": ["Kigali", "Butare", "Gitarama", "Ruhengeri", "Gisenyi"],
    "Saint Kitts and Nevis": ["Basseterre", "Charlestown", "Sandy Point Town", "Cayon", "Dieppe Bay Town"],
    "Saint Lucia": ["Castries", "Vieux Fort", "Micoud", "Soufriere", "Gros Islet"],
    "Saint Vincent and the Grenadines": ["Kingstown", "Georgetown", "Byera", "Chateaubelair", "Layou"],
    "Samoa": ["Apia", "Vaitele", "Faleula", "Siusega", "Malie"],
    "San Marino": ["San Marino", "Serravalle", "Borgo Maggiore", "Domagnano", "Fiorentino"],
    "Sao Tome and Principe": ["Sao Tome", "Santo Antonio", "Neves", "Trindade", "Santana"],
    "Saudi Arabia": ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam"],
    "Senegal": ["Dakar", "Touba", "Thies", "Rufisque", "Kaolack"],
    "Serbia": ["Belgrade", "Novi Sad", "Nis", "Kragujevac", "Subotica"],
    "Seychelles": ["Victoria", "Anse Boileau", "Beau Vallon", "Anse Royale", "Cascade"],
    "Sierra Leone": ["Freetown", "Bo", "Kenema", "Makeni", "Koidu"],
    "Singapore": ["Singapore"],
    "Slovakia": ["Bratislava", "Kosice", "Presov", "Zilina", "Nitra"],
    "Slovenia": ["Ljubljana", "Maribor", "Celje", "Kranj", "Koper"],
    "Solomon Islands": ["Honiara", "Auki", "Gizo", "Kirakira", "Buala"],
    "Somalia": ["Mogadishu", "Hargeisa", "Kismayo", "Bosaso", "Marka"],
    "South Africa": ["Pretoria", "Cape Town", "Johannesburg", "Durban", "Bloemfontein"],
    "South Korea": ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon"],
    "South Sudan": ["Juba", "Wau", "Malakal", "Yei", "Bor"],
    "Spain": ["Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza"],
    "Sri Lanka": ["Colombo", "Kandy", "Galle", "Jaffna", "Negombo"],
    "Sudan": ["Khartoum", "Omdurman", "Port Sudan", "Kassala", "Nyala"],
    "Suriname": ["Paramaribo", "Lelydorp", "Nieuw Nickerie", "Moengo", "Nieuw Amsterdam"],
    "Sweden": ["Stockholm", "Gothenburg", "Malmo", "Uppsala", "Vasteras"],
    "Switzerland": ["Bern", "Zurich", "Geneva", "Basel", "Lausanne"],
    "Syria": ["Damascus", "Aleppo", "Homs", "Latakia", "Hama"],
    "Taiwan": ["Taipei", "Kaohsiung", "Taichung", "Tainan", "Hsinchu"],
    "Tajikistan": ["Dushanbe", "Khujand", "Kulob", "Bokhtar", "Istaravshan"],
    "Tanzania": ["Dodoma", "Dar es Salaam", "Mwanza", "Arusha", "Mbeya"],
    "Thailand": ["Bangkok", "Chiang Mai", "Nonthaburi", "Pattaya", "Phuket"],
    "Timor-Leste": ["Dili", "Baucau", "Maliana", "Suai", "Liquica"],
    "Togo": ["Lome", "Sokode", "Kara", "Kpalime", "Atakpame"],
    "Tonga": ["Nuku'alofa", "Neiafu", "Haveluloto", "Vaini", "Pangai"],
    "Trinidad and Tobago": ["Port of Spain", "San Fernando", "Chaguanas", "Arima", "Point Fortin"],
    "Tunisia": ["Tunis", "Sfax", "Sousse", "Kairouan", "Bizerte"],
    "Turkey": ["Ankara", "Istanbul", "Izmir", "Bursa", "Antalya"],
    "Turkmenistan": ["Ashgabat", "Turkmenabat", "Dasoguz", "Mary", "Balkanabat"],
    "Tuvalu": ["Funafuti", "Asau", "Kulia", "Tanrake", "Vaitupu"],
    "Uganda": ["Kampala", "Gulu", "Lira", "Mbarara", "Jinja"],
    "Ukraine": ["Kyiv", "Kharkiv", "Odesa", "Dnipro", "Lviv"],
    "United Arab Emirates": ["Abu Dhabi", "Dubai", "Sharjah", "Al Ain", "Ajman"],
    "United Kingdom": ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"],
    "United States": ["Washington D.C.", "New York", "Los Angeles", "Chicago", "Houston"],
    "Uruguay": ["Montevideo", "Salto", "Paysandu", "Las Piedras", "Rivera"],
    "Uzbekistan": ["Tashkent", "Samarkand", "Namangan", "Andijan", "Bukhara"],
    "Vanuatu": ["Port Vila", "Luganville", "Norsup", "Isangel", "Sola"],
    "Vatican City": ["Vatican City"],
    "Venezuela": ["Caracas", "Maracaibo", "Valencia", "Barquisimeto", "Maracay"],
    "Vietnam": ["Hanoi", "Ho Chi Minh City", "Da Nang", "Hai Phong", "Can Tho"],
    "Yemen": ["Sana'a", "Aden", "Taiz", "Al Hudaydah", "Mukalla"],
    "Zambia": ["Lusaka", "Kitwe", "Ndola", "Kabwe", "Chingola"],
    "Zimbabwe": ["Harare", "Bulawayo", "Chitungwiza", "Mutare", "Gweru"]
};

const formPanel = document.getElementById("formPanel");
const cardStage = document.getElementById("cardStage");
const form = document.getElementById("identityForm");

const profileInput = document.getElementById("profileInput");
const photoPreview = document.getElementById("photoPreview");
const fileName = document.getElementById("fileName");

const countrySelect = document.getElementById("country");
const citySelect = document.getElementById("city");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");

/* ---------------------------------------------------------
   Fill country dropdown
   --------------------------------------------------------- */
Object.keys(locations).sort().forEach(country => {
    const option = document.createElement("option");
    option.value = country;
    option.textContent = country;
    countrySelect.appendChild(option);
});

/* ---------------------------------------------------------
   Country changes -> city list changes
   --------------------------------------------------------- */
countrySelect.addEventListener("change", () => {
    citySelect.innerHTML = "";

    const first = document.createElement("option");
    first.value = "";
    first.textContent = countrySelect.value
        ? "Select city"
        : "Select country first";
    citySelect.appendChild(first);

    citySelect.disabled = !countrySelect.value;

    if (!countrySelect.value) return;

    locations[countrySelect.value].slice().sort().forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });
});

/* ---------------------------------------------------------
   User chooses their own profile photo
   --------------------------------------------------------- */
profileInput.addEventListener("change", () => {
    const file = profileInput.files[0];

    if (!file) return;

    fileName.textContent = file.name;

    const reader = new FileReader();

    reader.onload = event => {
        photoPreview.innerHTML = `
            <img src="${event.target.result}" alt="Selected profile photo">
        `;
    };

    reader.readAsDataURL(file);
});

/* =========================================================
   CUSTOM DATE OF BIRTH PICKER
   ========================================================= */
const datePicker = document.getElementById("datePicker");
const dateDisplay = document.getElementById("birthDateDisplay");
const dateText = document.getElementById("birthDateText");
const dateCalendar = document.getElementById("dateCalendar");
const hiddenBirthDate = document.getElementById("birthDate");
const calMonth = document.getElementById("calMonth");
const calYear = document.getElementById("calYear");
const calendarDays = document.getElementById("calendarDays");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const calTodayBtn = document.getElementById("calToday");

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const today = new Date();
let viewMonth = today.getMonth();
let viewYear = today.getFullYear() - 18; /* sensible default view */
let selectedDate = null;

/* Populate month select */
monthNames.forEach((name, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = name;
    calMonth.appendChild(option);
});

/* Populate year select: current year down to 100 years ago */
const currentYear = today.getFullYear();
for (let y = currentYear; y >= currentYear - 100; y--) {
    const option = document.createElement("option");
    option.value = y;
    option.textContent = y;
    calYear.appendChild(option);
}

function renderCalendar() {
    calMonth.value = viewMonth;
    calYear.value = viewYear;

    calendarDays.innerHTML = "";

    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startOffset = firstOfMonth.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

    const cells = [];

    /* Trailing days from previous month */
    for (let i = startOffset - 1; i >= 0; i--) {
        cells.push({ day: daysInPrevMonth - i, outside: true });
    }

    /* Days of current month */
    for (let d = 1; d <= daysInMonth; d++) {
        cells.push({ day: d, outside: false });
    }

    /* Leading days from next month to fill the final row */
    while (cells.length % 7 !== 0) {
        cells.push({ day: cells.length - (startOffset + daysInMonth) + 1, outside: true });
    }

    cells.forEach(cell => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day";
        btn.textContent = cell.day;

        if (cell.outside) {
            btn.classList.add("outside");
            btn.disabled = true;
        } else {
            const cellDate = new Date(viewYear, viewMonth, cell.day);

            if (
                cellDate.getFullYear() === today.getFullYear() &&
                cellDate.getMonth() === today.getMonth() &&
                cellDate.getDate() === today.getDate()
            ) {
                btn.classList.add("today");
            }

            if (
                selectedDate &&
                cellDate.getFullYear() === selectedDate.getFullYear() &&
                cellDate.getMonth() === selectedDate.getMonth() &&
                cellDate.getDate() === selectedDate.getDate()
            ) {
                btn.classList.add("selected");
            }

            btn.addEventListener("click", () => {
                selectedDate = cellDate;
                applySelectedDate();
                renderCalendar();
                closeCalendar();
            });
        }

        calendarDays.appendChild(btn);
    });
}

function applySelectedDate() {
    if (!selectedDate) return;

    const yyyy = selectedDate.getFullYear();
    const mm = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const dd = String(selectedDate.getDate()).padStart(2, "0");

    hiddenBirthDate.value = `${yyyy}-${mm}-${dd}`;

    dateText.textContent = new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }).format(selectedDate);

    dateDisplay.classList.add("has-value");
}

function openCalendar() {
    datePicker.classList.add("open");
    renderCalendar();
}

function closeCalendar() {
    datePicker.classList.remove("open");
}

dateDisplay.addEventListener("click", () => {
    if (datePicker.classList.contains("open")) {
        closeCalendar();
    } else {
        openCalendar();
    }
});

prevMonthBtn.addEventListener("click", () => {
    viewMonth--;
    if (viewMonth < 0) {
        viewMonth = 11;
        viewYear--;
    }
    renderCalendar();
});

nextMonthBtn.addEventListener("click", () => {
    viewMonth++;
    if (viewMonth > 11) {
        viewMonth = 0;
        viewYear++;
    }
    renderCalendar();
});

calMonth.addEventListener("change", () => {
    viewMonth = Number(calMonth.value);
    renderCalendar();
});

calYear.addEventListener("change", () => {
    viewYear = Number(calYear.value);
    renderCalendar();
});

calTodayBtn.addEventListener("click", () => {
    viewMonth = today.getMonth();
    viewYear = today.getFullYear();
    renderCalendar();
});

document.addEventListener("click", event => {
    if (!datePicker.contains(event.target)) {
        closeCalendar();
    }
});

/* ---------------------------------------------------------
   Generate a display-only card number.
   It is NOT a replacement for the user's National ID.
   --------------------------------------------------------- */
function generateCardNumber() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let result = "ID-";

    for (let i = 0; i < 8; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }

    return result;
}

/* ---------------------------------------------------------
   Random signature — minimal style
   A single smooth handwritten stroke with a thin underline.
   Only the visual signature is random.
   --------------------------------------------------------- */
function generateSignature() {
    const paths = [];

    let x = 10;
    let y = 32;

    /* One continuous, restrained stroke */
    for (let i = 0; i < 4; i++) {
        const nextX = x + 45 + Math.random() * 25;
        const nextY = 20 + Math.random() * 24;

        const c1x = x + 12 + Math.random() * 14;
        const c1y = 8 + Math.random() * 36;
        const c2x = nextX - 12 - Math.random() * 14;
        const c2y = 8 + Math.random() * 36;

        if (i === 0) {
            paths.push(`M ${x} ${y}`);
        }

        paths.push(
            `C ${c1x} ${c1y}, ${c2x} ${c2y}, ${nextX} ${nextY}`
        );

        x = nextX;
        y = nextY;
    }

    /* Thin, subtle underline beneath part of the signature */
    paths.push(
        `M 22 52 C 70 57, 140 57, ${185 + Math.random() * 25} 52`
    );

    return `
        <svg viewBox="0 0 230 62" xmlns="http://www.w3.org/2000/svg">
            <path
                d="${paths.join(" ")}"
                fill="none"
                stroke="#ff3b4f"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    `;
}

/* ---------------------------------------------------------
   Random fingerprint — more natural loop pattern
   IMPORTANT:
   This is a decorative, fake fingerprint only.
   It follows the topology of a real loop-type print: ridge
   lines that curve around an off-center core, get gradually
   wider apart toward the edges, and include a couple of
   natural ridge breaks (bifurcations).
   --------------------------------------------------------- */
function generateFingerprint() {
    const cx = 47 + (Math.random() * 4 - 2);
    const cy = 36 + (Math.random() * 4 - 2);

    let paths = "";

    /* 15 nested ridge lines, each built from two gently mismatched
       arc segments so the ridge wavers slightly instead of tracing
       a perfect ellipse — this is what reads as "natural". */
    for (let i = 0; i < 15; i++) {
        const rx = 8 + i * 2.7;
        const ry = 7 + i * 2.05;

        const rotation = -7 + Math.random() * 14;

        const start = 203 + Math.random() * 10;
        const end = 337 - Math.random() * 10;
        const mid = (start + end) / 2 + (Math.random() * 12 - 6);

        const toPoint = (deg, rxAdj, ryAdj) => {
            const rad = deg * Math.PI / 180;
            return [
                (cx + rxAdj * Math.cos(rad)).toFixed(2),
                (cy + ryAdj * Math.sin(rad)).toFixed(2)
            ];
        };

        const [x1, y1] = toPoint(start, rx, ry);
        const [xm, ym] = toPoint(mid, rx * (0.99 + Math.random() * 0.03), ry * (0.99 + Math.random() * 0.03));
        const [x2, y2] = toPoint(end, rx, ry);

        const largeArc1 = mid - start > 180 ? 1 : 0;
        const largeArc2 = end - mid > 180 ? 1 : 0;

        paths += `
            <path
                d="M ${x1} ${y1}
                   A ${rx.toFixed(2)} ${ry.toFixed(2)} ${rotation.toFixed(2)} ${largeArc1} 1 ${xm} ${ym}
                   A ${rx.toFixed(2)} ${ry.toFixed(2)} ${rotation.toFixed(2)} ${largeArc2} 1 ${x2} ${y2}"
                fill="none"
                stroke="#ff3b4f"
                stroke-width="${(1.05 + Math.random() * 0.4).toFixed(2)}"
                stroke-linecap="round"
            />
        `;
    }

    /* Inner core — the tight curl at the pattern's center */
    paths += `
        <path
            d="M ${(cx - 7).toFixed(1)} ${(cy + 3).toFixed(1)}
               C ${(cx - 8).toFixed(1)} ${(cy - 5).toFixed(1)}, ${(cx + 1).toFixed(1)} ${(cy - 9).toFixed(1)}, ${(cx + 8).toFixed(1)} ${(cy - 4).toFixed(1)}
               C ${(cx + 13).toFixed(1)} ${(cy).toFixed(1)}, ${(cx + 9).toFixed(1)} ${(cy + 8).toFixed(1)}, ${(cx + 1).toFixed(1)} ${(cy + 8).toFixed(1)}"
            fill="none"
            stroke="#ff3b4f"
            stroke-width="1.3"
            stroke-linecap="round"
        />
    `;

    /* A few natural ridge breaks (bifurcations) */
    for (let i = 0; i < 5; i++) {
        const x = cx - 32 + Math.random() * 64;
        const y = cy - 4 + Math.random() * 28;

        paths += `
            <path
                d="M ${x.toFixed(1)} ${y.toFixed(1)} l ${(2 + Math.random() * 4).toFixed(1)} ${(-1 + Math.random() * 2).toFixed(1)}"
                stroke="#ff3b4f"
                stroke-width="1.1"
                stroke-linecap="round"
                opacity="0.8"
            />
        `;
    }

    return `
        <svg
            viewBox="0 0 94 70"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Decorative fingerprint"
        >
            ${paths}
        </svg>
    `;
}

/* ---------------------------------------------------------
   Format date for the card
   --------------------------------------------------------- */
function formatDate(value) {
    if (!value) return "—";

    const date = new Date(`${value}T00:00:00`);

    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).format(date);
}

/* ---------------------------------------------------------
   Sanitize the full name for use as a downloaded file name
   --------------------------------------------------------- */
function sanitizeFileName(value) {
    return value
        .trim()
        .replace(/[^a-zA-Z0-9\s-]/g, "")
        .replace(/\s+/g, "_") || "identity_card";
}

/* ---------------------------------------------------------
   Fill the card with exactly what the user entered
   --------------------------------------------------------- */
function createCard() {
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const nationalId = document.getElementById("nationalId").value.trim();
    const birthDate = hiddenBirthDate.value;
    const gender = document.getElementById("gender").value;
    const height = document.getElementById("height").value;
    const country = countrySelect.value;
    const city = citySelect.value;
    const eyeColor = document.getElementById("eyeColor").value;
    const occupation = document.getElementById("occupation").value.trim();

    document.getElementById("cardFullName").textContent =
        `${firstName} ${lastName}`;

    document.getElementById("cardNationalId").textContent = nationalId;
    document.getElementById("cardBirthDate").textContent = formatDate(birthDate);
    document.getElementById("cardGender").textContent = gender;
    document.getElementById("cardHeight").textContent = `${height} CM`;
    document.getElementById("cardCountry").textContent = country;
    document.getElementById("cardCity").textContent = city;
    document.getElementById("cardEyes").textContent = eyeColor;
    document.getElementById("cardOccupation").textContent =
        occupation || "—";

    /*
       Card number is only a visual card identifier.
       National ID above remains exactly what the user entered.
    */
    document.getElementById("cardNumber").textContent =
        generateCardNumber();

    /* User's real selected profile image */
    const cardPhoto = document.getElementById("cardPhoto");
    const emptyPhoto = document.getElementById("cardPhotoEmpty");

    if (profileInput.files[0]) {
        const reader = new FileReader();

        reader.onload = event => {
            cardPhoto.src = event.target.result;
            cardPhoto.style.display = "block";
            emptyPhoto.style.display = "none";
        };

        reader.readAsDataURL(profileInput.files[0]);
    }

    /* Only these two parts are random */
    document.getElementById("signature").innerHTML =
        generateSignature();

    document.getElementById("fingerprint").innerHTML =
        generateFingerprint();

    /* Switch from form to card */
    formPanel.style.display = "none";
    cardStage.style.display = "block";

    /* Step indicator now reflects step 2 */
    step1.classList.remove("active");
    step1.classList.add("done");
    step2.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* ---------------------------------------------------------
   Form submit
   --------------------------------------------------------- */
form.addEventListener("submit", event => {
    event.preventDefault();
    createCard();
});

/* ---------------------------------------------------------
   Edit: return to the form without losing entered values
   --------------------------------------------------------- */
function editInformation() {
    cardStage.style.display = "none";
    formPanel.style.display = "block";

    /* Step indicator back to step 1 */
    step2.classList.remove("active");
    step1.classList.remove("done");
    step1.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.getElementById("editButtonBottom")
    .addEventListener("click", editInformation);

/* ---------------------------------------------------------
   Save card: render the card to a PNG and download it,
   named after the full name entered on the form.
   --------------------------------------------------------- */
document.getElementById("saveCardButton")
    .addEventListener("click", () => {
        const saveButton = document.getElementById("saveCardButton");
        const card = document.getElementById("identityCard");
        const fullName = document.getElementById("cardFullName").textContent.trim();

        saveButton.disabled = true;
        const originalLabel = saveButton.textContent;
        saveButton.textContent = "Saving…";

        html2canvas(card, {
            scale: 3,
            useCORS: true,
            backgroundColor: null
        }).then(canvas => {
            const link = document.createElement("a");
            link.download = `${sanitizeFileName(fullName)}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        }).finally(() => {
            saveButton.disabled = false;
            saveButton.textContent = originalLabel;
        });
    });

/* ---------------------------------------------------------
   New card: reset everything
   --------------------------------------------------------- */
function resetNewCard() {
        form.reset();

        citySelect.innerHTML =
            '<option value="">Select country first</option>';

        citySelect.disabled = true;

        photoPreview.innerHTML = `
            <span class="upload-plus">+</span>
            <span>Upload Photo</span>
        `;

        fileName.textContent = "No photo selected";

        /* Reset the custom date picker */
        selectedDate = null;
        hiddenBirthDate.value = "";
        dateText.textContent = "Select date";
        dateDisplay.classList.remove("has-value");
        viewMonth = today.getMonth();
        viewYear = today.getFullYear() - 18;

        cardStage.style.display = "none";
        formPanel.style.display = "block";

        /* Step indicator back to step 1 */
        step2.classList.remove("active");
        step1.classList.remove("done");
        step1.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

/* =========================================================
   UI ENHANCEMENTS — theme, developer skill radar, smart profile
   The original identity/card logic above is intentionally kept intact.
   ========================================================= */
(function () {
    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeLabel = document.getElementById("themeLabel");
    const themeIcon = document.querySelector(".theme-icon");
    const profileStage = document.getElementById("profileStage");
    const smartProfileButton = document.getElementById("smartProfileButton");
    const backToCardButton = document.getElementById("backToCardButton");
    const profileNewCardButton = document.getElementById("profileNewCardButton");

    const skillDefinitions = [
        { key: "Frontend", input: "skillFrontend", value: "frontendValue" },
        { key: "Backend", input: "skillBackend", value: "backendValue" },
        { key: "Python", input: "skillPython", value: "pythonValue" },
        { key: "Java", input: "skillJava", value: "javaValue" },
        { key: "JavaScript", input: "skillJavascript", value: "javascriptValue" },
        { key: "HTML / CSS", input: "skillHtmlcss", value: "htmlcssValue" },
        { key: "UI / UX", input: "skillUiux", value: "uiuxValue" },
        { key: "Database", input: "skillDatabase", value: "databaseValue" }
    ];

    function getSkills() {
        return skillDefinitions.map(item => ({
            key: item.key,
            value: Number(document.getElementById(item.input).value)
        }));
    }

    function updateSkillInputs() {
        skillDefinitions.forEach(item => {
            const input = document.getElementById(item.input);
            const output = document.getElementById(item.value);
            const value = Number(input.value);
            output.textContent = `${value}%`;
            input.style.setProperty("--value", `${value}%`);
        });
        renderAllRadars();
    }

    function polarPoint(cx, cy, radius, angle) {
        const radians = (angle - 90) * Math.PI / 180;
        return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
    }

    function pointsString(points) {
        return points.map(point => `${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(" ");
    }

    function makeRadar(container, large = false, cardMode = false) {
        if (!container) return;

        const skills = getSkills();
        const width = 520;
        const height = large ? 430 : (cardMode ? 240 : 270);
        const cx = width / 2;
        const cy = height / 2 + 8;
        const radius = Math.min(width, height) * (large ? .35 : .37);
        const levels = 5;
        const accent = getComputedStyle(root).getPropertyValue("--accent").trim();
        const grid = getComputedStyle(root).getPropertyValue("--grid").trim();
        const labelFill = cardMode
            ? getComputedStyle(root).getPropertyValue("--card-muted").trim()
            : getComputedStyle(root).getPropertyValue("--muted").trim();

        let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Developer skill radar chart">`;

        for (let level = 1; level <= levels; level++) {
            const r = radius * level / levels;
            const ring = skills.map((_, i) => polarPoint(cx, cy, r, i * 360 / skills.length));
            svg += `<polygon points="${pointsString(ring)}" fill="none" stroke="${grid}" stroke-width="1"/>`;
        }

        skills.forEach((skill, i) => {
            const angle = i * 360 / skills.length;
            const outer = polarPoint(cx, cy, radius, angle);
            const inner = polarPoint(cx, cy, radius * .15, angle);
            const label = polarPoint(cx, cy, radius + (large ? 30 : 25), angle);
            const anchor = label.x < cx - 8 ? "end" : label.x > cx + 8 ? "start" : "middle";
            svg += `<line x1="${inner.x}" y1="${inner.y}" x2="${outer.x}" y2="${outer.y}" stroke="${grid}" stroke-width="1"/>`;
            svg += `<text x="${label.x}" y="${label.y}" text-anchor="${anchor}" dominant-baseline="middle" fill="${labelFill}" class="radar-label">${skill.key}</text>`;
        });

        const valuePoints = skills.map((skill, i) => polarPoint(cx, cy, radius * skill.value / 100, i * 360 / skills.length));
        svg += `<polygon points="${pointsString(valuePoints)}" fill="${accent}" fill-opacity=".14" stroke="${accent}" stroke-width="2" stroke-linejoin="round"/>`;
        valuePoints.forEach(point => {
            svg += `<circle cx="${point.x}" cy="${point.y}" r="4" fill="${accent}"/>`;
        });
        svg += `<circle cx="${cx}" cy="${cy}" r="2.5" fill="${accent}"/>`;
        svg += `</svg>`;
        container.innerHTML = svg;
    }

    function renderAllRadars() {
        makeRadar(document.getElementById("formRadar"), false, false);
        makeRadar(document.getElementById("cardRadar"), false, true);
        makeRadar(document.getElementById("profileRadar"), true, false);
        renderLegend();
    }

    function renderLegend() {
        const legend = document.getElementById("skillLegend");
        if (!legend) return;
        legend.innerHTML = getSkills().map(skill => `<div><span>${skill.key}</span><b>${skill.value}%</b></div>`).join("");
    }

    function updateThemeUI() {
        const isLight = root.getAttribute("data-theme") === "light";
        themeLabel.textContent = isLight ? "Light" : "Dark";
        themeIcon.textContent = isLight ? "☀" : "☾";
        renderAllRadars();
    }

    const savedTheme = localStorage.getItem("identity-card-theme");
    if (savedTheme === "light" || savedTheme === "dark") root.setAttribute("data-theme", savedTheme);

    themeToggle.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        localStorage.setItem("identity-card-theme", next);
        updateThemeUI();
    });

    skillDefinitions.forEach(item => {
        document.getElementById(item.input).addEventListener("input", updateSkillInputs);
    });

    function getIdentityData() {
        const first = document.getElementById("firstName").value.trim();
        const last = document.getElementById("lastName").value.trim();
        const occupation = document.getElementById("occupation").value.trim() || "Frontend Developer";
        const country = document.getElementById("country").value || "—";
        const city = document.getElementById("city").value || "—";
        return { first, last, full: `${first} ${last}`.trim(), occupation, country, city };
    }

    function setProfilePhoto() {
        const file = profileInput.files && profileInput.files[0];
        const img = document.getElementById("profileCardPhoto");
        const fallback = document.getElementById("profilePhotoFallback");
        if (!file) {
            img.style.display = "none";
            fallback.style.display = "grid";
            return;
        }
        const reader = new FileReader();
        reader.onload = event => {
            img.src = event.target.result;
            img.style.display = "block";
            fallback.style.display = "none";
        };
        reader.readAsDataURL(file);
    }

    function typeStory(lines) {
        const lineIds = ["storyLine1"];
        lineIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) { el.textContent = ""; el.classList.remove("visible"); }
        });

        const caret = document.getElementById("storyCaret");
        let lineIndex = 0;

        function typeLine() {
            if (lineIndex >= lines.length) {
                if (caret) caret.classList.add("finished");
                return;
            }

            const target = document.getElementById(lineIds[lineIndex]);
            if (!target) return;
            target.classList.add("visible");
            const text = lines[lineIndex];
            let index = 0;
            if (caret) caret.classList.remove("finished");

            const timer = setInterval(() => {
                target.textContent = text.slice(0, index);
                index += 1;
                if (index > text.length) {
                    clearInterval(timer);
                    lineIndex += 1;
                    setTimeout(typeLine, 520);
                }
            }, 34);
        }

        typeLine();
    }

    function showDeveloperProfile() {
        const data = getIdentityData();
        document.getElementById("profileName").textContent = data.full || "Your Name";
        document.getElementById("profileOccupation").textContent = data.occupation;
        document.getElementById("profileLocation").textContent = data.city;
        document.getElementById("profileNationality").textContent = data.country;
        document.getElementById("terminalName").textContent = data.full || "developer";
        const skills = getSkills().filter(skill => skill.value > 0).sort((a, b) => b.value - a.value);
        const skillNames = skills.slice(0, 5).map(skill => skill.key).join(" · ");
        const name = data.full || "Developer";
        const place = [data.city, data.country].filter(value => value && value !== "—").join(", ") || "somewhere in the world";

        setProfilePhoto();
        renderAllRadars();

        cardStage.style.display = "none";
        formPanel.style.display = "none";
        profileStage.style.display = "block";
        step1.classList.remove("active");
        step1.classList.add("done");
        step2.classList.remove("active");
        step2.classList.add("done");
        step3.classList.add("active");

        typeStory([
            `Hello, my name is ${name}`
        ]);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    smartProfileButton.addEventListener("click", showDeveloperProfile);

    backToCardButton.addEventListener("click", () => {
        profileStage.style.display = "none";
        cardStage.style.display = "block";
        step3.classList.remove("active");
        step2.classList.add("active");
        renderAllRadars();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    profileNewCardButton.addEventListener("click", () => {
        resetNewCard();
        profileStage.style.display = "none";
        cardStage.style.display = "none";
        formPanel.style.display = "block";
        step3.classList.remove("active");
        step2.classList.remove("active");
        step1.classList.remove("done");
        step1.classList.add("active");
        updateSkillInputs();
    });

    /* Keep the original Edit action, but also guarantee step 3 is hidden. */
    document.getElementById("editButtonBottom").addEventListener("click", () => {
        profileStage.style.display = "none";
        renderAllRadars();
    });

    /* When the original card is created, refresh the visual developer layer. */
    form.addEventListener("submit", () => {
        setTimeout(() => {
            renderAllRadars();
            setProfilePhoto();
        }, 0);
    });

    updateSkillInputs();
    updateThemeUI();
})();
