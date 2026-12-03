"use strict";
// UI translations are separate from company records: partner names, addresses,
// entered titles and contact data must not be sent to external translation APIs.
const UI_TRANSLATIONS = {
  de: {
    'Dashboard':'Übersicht','Partners':'Partner','Job Positions':'Stellenangebote','Analytics':'Analysen',
    'Language':'Sprache','Search countries or languages...':'Länder oder Sprachen suchen...',
    'Countries & languages':'Länder und Sprachen','Choose a country and its main language':'Land und Hauptsprache auswählen',
    'WORKSPACE':'ARBEITSBEREICH','SHARED DATABASE':'GEMEINSAME DATENBANK','Connected to SQLite':'Mit SQLite verbunden',
    'PLACEMENT CONTROL CENTER':'PRAKTIKUMSVERWALTUNG','Make every placement':'Jedes Praktikum zählt','count.':'wirklich.',
    'Organise partner companies, manage opportunities and see the big picture — all in one place.':'Partnerunternehmen und Praktikumsplätze zentral verwalten und den Überblick behalten.',
    '+ Add Partner':'+ Partner hinzufügen','Explore Positions ↗':'Stellen ansehen ↗','AT A GLANCE':'AUF EINEN BLICK',
    'Workspace overview':'Übersicht','Select a card to view its full table ↗':'Karte anklicken, um die Tabelle zu öffnen ↗',
    'Partner Businesses':'Partnerunternehmen','Open Positions':'Offene Stellen','Available Openings':'Freie Plätze',
    'Explore partner directory':'Partnerverzeichnis öffnen','Browse all job positions':'Alle Stellen ansehen','View available places':'Freie Plätze ansehen',
    'QUICK ACTIONS':'SCHNELLAKTIONEN','Keep things moving':'Nächste Schritte','Build your placement network and keep every opportunity up to date.':'Partnernetzwerk und Stellenangebote aktuell halten.',
    'Register a partner':'Partner registrieren','Add a new business to your network':'Neues Unternehmen hinzufügen','Create a position':'Stelle erstellen',
    'Connect a role to a partner':'Stelle einem Partner zuordnen','NETWORK HEALTH':'NETZWERKSTATUS','Live snapshot':'Aktuelle Zahlen',
    'Partners':'Partner','Positions':'Stellen','Total places':'Plätze','Your figures update automatically when records change.':'Die Zahlen aktualisieren sich automatisch.',
    'COMPANY NETWORK':'PARTNERNETZWERK','Keep your contacts and organisations organised.':'Kontakte und Unternehmen verwalten.',
    'View directory ↗':'Verzeichnis ansehen ↗','PARTNER DETAILS':'PARTNERDATEN','Add a new partner':'Neuen Partner hinzufügen',
    'Business Name':'Unternehmensname','Business Sector':'Branche','City':'Stadt','Contact Person':'Kontaktperson','Email Address':'E-Mail-Adresse',
    'Cancel editing':'Bearbeiten abbrechen','RECENTLY REGISTERED':'KÜRZLICH HINZUGEFÜGT','OPPORTUNITY MANAGEMENT':'STELLENVERWALTUNG',
    'Connect available internship places to your partners.':'Freie Praktikumsplätze Partnern zuordnen.','POSITION DETAILS':'STELLENDATEN',
    'Add a new position':'Neue Stelle hinzufügen','Partner Business':'Partnerunternehmen','Select Partner':'Partner wählen','Job Title':'Berufsbezeichnung',
    'Available Openings':'Freie Plätze','Position Status':'Stellenstatus','Open':'Offen','Filled':'Besetzt','+ Add Position':'+ Stelle hinzufügen',
    'RECENT OPPORTUNITIES':'NEUE STELLEN','INSIGHTS & PERFORMANCE':'KENNZAHLEN','See the distribution of your partner network and open roles.':'Verteilung der Partner und freien Stellen.',
    'Registered partners':'Registrierte Partner','Job positions':'Stellen','Available places':'Freie Plätze',
    'Businesses in your network':'Unternehmen im Netzwerk','Active role records':'Gespeicherte Stellen','Unallocated internship places':'Unbesetzte Praktikumsplätze',
    'NETWORK COMPOSITION':'NETZWERKÜBERSICHT','Partners by sector':'Partner nach Branche','DATA MANAGEMENT':'DATENVERWALTUNG',
    'Backup and export':'Sicherung und Export','PARTNER DIRECTORY':'PARTNERVERZEICHNIS','All Partner Businesses':'Alle Partnerunternehmen',
    'Find partners quickly and open their records for editing.':'Partner suchen und Datensätze bearbeiten.','← Dashboard':'← Übersicht',
    '+ New Partner':'+ Neuer Partner','Business':'Unternehmen','Sector':'Branche','Contact':'Kontakt','Email':'E-Mail','Actions':'Aktionen',
    'ROLE DIRECTORY':'STELLENVERZEICHNIS','All Job Positions':'Alle Stellenangebote','Review every role and the partner who offers it.':'Alle Stellen und ihre Partner ansehen.',
    '+ New Position':'+ Neue Stelle','Status':'Status','Available Places':'Freie Plätze','PLACEMENT AVAILABILITY':'PRAKTIKUMSPLÄTZE',
    'A live overview of internship places across your partner network.':'Alle verfügbaren Praktikumsplätze im Überblick.',
    'All statuses':'Alle Status','All cities':'Alle Städte','All sectors':'Alle Branchen','Reset filters':'Filter zurücksetzen',
    'Edit':'Bearbeiten','Delete':'Löschen','Save Changes':'Änderungen speichern','Edit partner':'Partner bearbeiten','Edit position':'Stelle bearbeiten',
    'No matching partner businesses.':'Keine passenden Partnerunternehmen.','No matching job positions.':'Keine passenden Stellen.',
    'No placements match these filters.':'Keine passenden Praktikumsplätze.',
    'Search by business, sector, city, contact...':'Nach Unternehmen, Branche, Stadt, Kontakt suchen ...',
    'Search by title or business...':'Nach Stelle oder Unternehmen suchen ...',
    'Search companies or job positions...':'Unternehmen oder Stellen suchen ...','Status':'Status',
    'Designed for focused work':'Für effizientes Arbeiten entwickelt'
  },
  ru: {
    'Dashboard':'Панель управления','Partners':'Партнёры','Job Positions':'Вакансии','Analytics':'Аналитика','Language':'Язык',
    'Search countries or languages...':'Поиск страны или языка...','Countries & languages':'Страны и языки','Choose a country and its main language':'Выберите страну и основной язык',
    'WORKSPACE':'РАБОЧЕЕ ПРОСТРАНСТВО','SHARED DATABASE':'ОБЩАЯ БАЗА ДАННЫХ','Connected to SQLite':'Подключено к SQLite',
    'PLACEMENT CONTROL CENTER':'ЦЕНТР УПРАВЛЕНИЯ ПРАКТИКОЙ','Make every placement':'Каждая практика','count.':'имеет значение.',
    'Organise partner companies, manage opportunities and see the big picture — all in one place.':'Управляйте компаниями, вакансиями и местами практики в одном месте.',
    '+ Add Partner':'+ Добавить партнёра','Explore Positions ↗':'Смотреть вакансии ↗','AT A GLANCE':'КРАТКИЙ ОБЗОР','Workspace overview':'Обзор системы',
    'Select a card to view its full table ↗':'Нажмите на карточку, чтобы открыть таблицу ↗','Partner Businesses':'Компании-партнёры',
    'Open Positions':'Открытые вакансии','Available Openings':'Свободные места','Explore partner directory':'Открыть партнёров',
    'Browse all job positions':'Все вакансии','View available places':'Просмотр свободных мест','QUICK ACTIONS':'БЫСТРЫЕ ДЕЙСТВИЯ',
    'Keep things moving':'Управление задачами','Build your placement network and keep every opportunity up to date.':'Развивайте сеть партнёров и обновляйте доступные места.',
    'Register a partner':'Зарегистрировать партнёра','Add a new business to your network':'Добавить компанию в сеть','Create a position':'Создать вакансию',
    'Connect a role to a partner':'Связать вакансию с партнёром','NETWORK HEALTH':'СОСТОЯНИЕ СЕТИ','Live snapshot':'Актуальная статистика',
    'Positions':'Вакансии','Total places':'Всего мест','Your figures update automatically when records change.':'Данные обновляются автоматически.',
    'COMPANY NETWORK':'СЕТЬ ПАРТНЁРОВ','Keep your contacts and organisations organised.':'Управление компаниями и контактами.','View directory ↗':'Открыть каталог ↗',
    'PARTNER DETAILS':'ДАННЫЕ ПАРТНЁРА','Add a new partner':'Добавить партнёра','Business Name':'Название компании',
    'Business Sector':'Сфера деятельности','City':'Город','Contact Person':'Контактное лицо','Email Address':'Электронная почта',
    'Cancel editing':'Отменить редактирование','RECENTLY REGISTERED':'НЕДАВНО ДОБАВЛЕННЫЕ','OPPORTUNITY MANAGEMENT':'УПРАВЛЕНИЕ ВАКАНСИЯМИ',
    'Connect available internship places to your partners.':'Привязывайте места практики к компаниям.','POSITION DETAILS':'ДАННЫЕ ВАКАНСИИ',
    'Add a new position':'Добавить вакансию','Partner Business':'Компания-партнёр','Select Partner':'Выберите партнёра',
    'Job Title':'Должность','Position Status':'Статус вакансии','Open':'Открыта','Filled':'Занята','+ Add Position':'+ Добавить вакансию',
    'RECENT OPPORTUNITIES':'ПОСЛЕДНИЕ ВАКАНСИИ','INSIGHTS & PERFORMANCE':'АНАЛИТИКА','See the distribution of your partner network and open roles.':'Статистика партнёров и доступных вакансий.',
    'Registered partners':'Зарегистрированные партнёры','Job positions':'Вакансии','Available places':'Доступные места',
    'Businesses in your network':'Компании в сети','Active role records':'Записи о вакансиях','Unallocated internship places':'Свободные места практики',
    'NETWORK COMPOSITION':'СТРУКТУРА СЕТИ','Partners by sector':'Партнёры по сфере деятельности','DATA MANAGEMENT':'УПРАВЛЕНИЕ ДАННЫМИ',
    'Backup and export':'Резервные копии и экспорт','PARTNER DIRECTORY':'КАТАЛОГ ПАРТНЁРОВ','All Partner Businesses':'Все компании-партнёры',
    'Find partners quickly and open their records for editing.':'Ищите партнёров и редактируйте данные.','← Dashboard':'← Главная',
    '+ New Partner':'+ Новый партнёр','Business':'Компания','Sector':'Сфера','Contact':'Контакт','Email':'Почта','Actions':'Действия',
    'ROLE DIRECTORY':'КАТАЛОГ ВАКАНСИЙ','All Job Positions':'Все вакансии','Review every role and the partner who offers it.':'Просмотр вакансий и компаний.',
    '+ New Position':'+ Новая вакансия','Status':'Статус','Available Places':'Свободные места','PLACEMENT AVAILABILITY':'ДОСТУПНЫЕ МЕСТА',
    'A live overview of internship places across your partner network.':'Актуальные места практики у партнёров.',
    'All statuses':'Все статусы','All cities':'Все города','All sectors':'Все сферы','Reset filters':'Сбросить фильтры',
    'Edit':'Изменить','Delete':'Удалить','Save Changes':'Сохранить изменения','Edit partner':'Изменить партнёра','Edit position':'Изменить вакансию',
    'No matching partner businesses.':'Подходящих партнёров нет.','No matching job positions.':'Подходящих вакансий нет.',
    'No placements match these filters.':'Нет мест по выбранным фильтрам.',
    'Search by business, sector, city, contact...':'Поиск по компании, сфере, городу, контакту...',
    'Search by title or business...':'Поиск по вакансии или компании...',
    'Search companies or job positions...':'Поиск компании или вакансии...',
    'Designed for focused work':'Для эффективной работы'
  },
  uk: {
    'Dashboard':'Панель керування','Partners':'Партнери','Job Positions':'Вакансії','Analytics':'Аналітика','Language':'Мова',
    'Search countries or languages...':'Пошук країни або мови...','Countries & languages':'Країни та мови','Choose a country and its main language':'Оберіть країну та основну мову',
    'WORKSPACE':'РОБОЧИЙ ПРОСТІР','SHARED DATABASE':'СПІЛЬНА БАЗА ДАНИХ','Connected to SQLite':'Підключено до SQLite',
    'PLACEMENT CONTROL CENTER':'ЦЕНТР КЕРУВАННЯ ПРАКТИКОЮ','Make every placement':'Кожна практика','count.':'має значення.',
    'Organise partner companies, manage opportunities and see the big picture — all in one place.':'Керуйте партнерами, вакансіями та місцями практики в одному місці.',
    '+ Add Partner':'+ Додати партнера','Explore Positions ↗':'Переглянути вакансії ↗','AT A GLANCE':'КОРОТКИЙ ОГЛЯД','Workspace overview':'Огляд системи',
    'Select a card to view its full table ↗':'Натисніть на картку, щоб відкрити таблицю ↗',
    'Partner Businesses':'Компанії-партнери','Open Positions':'Відкриті вакансії','Available Openings':'Вільні місця',
    'Explore partner directory':'Каталог партнерів','Browse all job positions':'Усі вакансії','View available places':'Переглянути вільні місця',
    'QUICK ACTIONS':'ШВИДКІ ДІЇ','Keep things moving':'Керування завданнями',
    'Build your placement network and keep every opportunity up to date.':'Розвивайте мережу партнерів і оновлюйте пропозиції.',
    'Register a partner':'Зареєструвати партнера','Add a new business to your network':'Додати компанію','Create a position':'Створити вакансію',
    'Connect a role to a partner':'Зв’язати вакансію з партнером','NETWORK HEALTH':'СТАН МЕРЕЖІ','Live snapshot':'Поточна статистика',
    'Positions':'Вакансії','Total places':'Усього місць','Your figures update automatically when records change.':'Дані оновлюються автоматично.',
    'COMPANY NETWORK':'МЕРЕЖА ПАРТНЕРІВ','Keep your contacts and organisations organised.':'Керуйте компаніями та контактами.',
    'View directory ↗':'Відкрити каталог ↗','PARTNER DETAILS':'ДАНІ ПАРТНЕРА','Add a new partner':'Додати партнера',
    'Business Name':'Назва компанії','Business Sector':'Галузь','City':'Місто','Contact Person':'Контактна особа','Email Address':'Електронна пошта',
    'Cancel editing':'Скасувати редагування','RECENTLY REGISTERED':'НЕЩОДАВНО ДОДАНІ','OPPORTUNITY MANAGEMENT':'КЕРУВАННЯ ВАКАНСІЯМИ',
    'Connect available internship places to your partners.':'Пов’яжіть місця практики з партнерами.','POSITION DETAILS':'ДАНІ ВАКАНСІЇ',
    'Add a new position':'Додати вакансію','Partner Business':'Компанія-партнер','Select Partner':'Оберіть партнера',
    'Job Title':'Посада','Position Status':'Статус вакансії','Open':'Відкрита','Filled':'Зайнята','+ Add Position':'+ Додати вакансію',
    'RECENT OPPORTUNITIES':'ОСТАННІ ВАКАНСІЇ','INSIGHTS & PERFORMANCE':'АНАЛІТИКА',
    'See the distribution of your partner network and open roles.':'Статистика партнерів та вакансій.',
    'Registered partners':'Зареєстровані партнери','Job positions':'Вакансії','Available places':'Доступні місця',
    'Businesses in your network':'Компанії в мережі','Active role records':'Записи вакансій','Unallocated internship places':'Вільні місця практики',
    'NETWORK COMPOSITION':'СКЛАД МЕРЕЖІ','Partners by sector':'Партнери за галузями','DATA MANAGEMENT':'КЕРУВАННЯ ДАНИМИ',
    'Backup and export':'Резервні копії та експорт','PARTNER DIRECTORY':'КАТАЛОГ ПАРТНЕРІВ','All Partner Businesses':'Усі компанії-партнери',
    'Find partners quickly and open their records for editing.':'Шукайте партнерів та редагуйте записи.','← Dashboard':'← Головна',
    '+ New Partner':'+ Новий партнер','Business':'Компанія','Sector':'Галузь','Contact':'Контакт','Email':'Пошта','Actions':'Дії',
    'ROLE DIRECTORY':'КАТАЛОГ ВАКАНСІЙ','All Job Positions':'Усі вакансії','Review every role and the partner who offers it.':'Перегляд вакансій і компаній.',
    '+ New Position':'+ Нова вакансія','Status':'Статус','Available Places':'Вільні місця','PLACEMENT AVAILABILITY':'ДОСТУПНІ МІСЦЯ',
    'A live overview of internship places across your partner network.':'Актуальні місця практики у партнерів.',
    'All statuses':'Усі статуси','All cities':'Усі міста','All sectors':'Усі галузі','Reset filters':'Скинути фільтри',
    'Edit':'Змінити','Delete':'Видалити','Save Changes':'Зберегти зміни','Edit partner':'Змінити партнера','Edit position':'Змінити вакансію',
    'No matching partner businesses.':'Відповідних партнерів немає.','No matching job positions.':'Відповідних вакансій немає.',
    'No placements match these filters.':'За цими фільтрами немає місць.',
    'Search by business, sector, city, contact...':'Пошук компанії, галузі, міста, контакту...',
    'Search by title or business...':'Пошук вакансії або компанії...',
    'Search companies or job positions...':'Пошук компанії або вакансії...',
    'Designed for focused work':'Для ефективної роботи'
  },
  el: {
    'Dashboard':'Πίνακας ελέγχου','Partners':'Συνεργάτες','Job Positions':'Θέσεις εργασίας','Analytics':'Αναλύσεις',
    'Language':'Γλώσσα','Search countries or languages...':'Αναζήτηση χώρας ή γλώσσας...','Countries & languages':'Χώρες και γλώσσες',
    'Choose a country and its main language':'Επιλέξτε χώρα και κύρια γλώσσα','WORKSPACE':'ΧΩΡΟΣ ΕΡΓΑΣΙΑΣ',
    'SHARED DATABASE':'ΚΟΙΝΗ ΒΑΣΗ ΔΕΔΟΜΕΝΩΝ','Connected to SQLite':'Σύνδεση με SQLite',
    'PLACEMENT CONTROL CENTER':'ΚΕΝΤΡΟ ΔΙΑΧΕΙΡΙΣΗΣ ΠΡΑΚΤΙΚΗΣ','Make every placement':'Κάθε πρακτική','count.':'μετράει.',
    'Organise partner companies, manage opportunities and see the big picture — all in one place.':'Διαχειριστείτε συνεργάτες και διαθέσιμες θέσεις πρακτικής σε ένα μέρος.',
    '+ Add Partner':'+ Προσθήκη συνεργάτη','Explore Positions ↗':'Προβολή θέσεων ↗','AT A GLANCE':'ΜΕ ΜΙΑ ΜΑΤΙΑ',
    'Workspace overview':'Επισκόπηση','Select a card to view its full table ↗':'Επιλέξτε κάρτα για προβολή του πίνακα ↗',
    'Partner Businesses':'Συνεργαζόμενες επιχειρήσεις','Open Positions':'Ανοιχτές θέσεις','Available Openings':'Διαθέσιμες θέσεις',
    'Explore partner directory':'Κατάλογος συνεργατών','Browse all job positions':'Όλες οι θέσεις','View available places':'Προβολή διαθέσιμων θέσεων',
    'QUICK ACTIONS':'ΓΡΗΓΟΡΕΣ ΕΝΕΡΓΕΙΕΣ','Keep things moving':'Επόμενες ενέργειες',
    'Build your placement network and keep every opportunity up to date.':'Διατηρήστε ενημερωμένο το δίκτυο συνεργατών.',
    'Register a partner':'Καταχώριση συνεργάτη','Add a new business to your network':'Προσθήκη επιχείρησης','Create a position':'Δημιουργία θέσης',
    'Connect a role to a partner':'Σύνδεση θέσης με συνεργάτη','NETWORK HEALTH':'ΚΑΤΑΣΤΑΣΗ ΔΙΚΤΥΟΥ','Live snapshot':'Τρέχουσα εικόνα',
    'Positions':'Θέσεις','Total places':'Σύνολο θέσεων','Your figures update automatically when records change.':'Τα στοιχεία ενημερώνονται αυτόματα.',
    'COMPANY NETWORK':'ΔΙΚΤΥΟ ΕΠΙΧΕΙΡΗΣΕΩΝ','Keep your contacts and organisations organised.':'Οργανώστε συνεργάτες και επαφές.',
    'View directory ↗':'Προβολή καταλόγου ↗','PARTNER DETAILS':'ΣΤΟΙΧΕΙΑ ΣΥΝΕΡΓΑΤΗ','Add a new partner':'Νέος συνεργάτης',
    'Business Name':'Επωνυμία','Business Sector':'Κλάδος','City':'Πόλη','Contact Person':'Υπεύθυνος επικοινωνίας','Email Address':'Διεύθυνση email',
    'Cancel editing':'Ακύρωση επεξεργασίας','RECENTLY REGISTERED':'ΠΡΟΣΦΑΤΕΣ ΕΓΓΡΑΦΕΣ',
    'OPPORTUNITY MANAGEMENT':'ΔΙΑΧΕΙΡΙΣΗ ΘΕΣΕΩΝ','Connect available internship places to your partners.':'Συνδέστε θέσεις πρακτικής με συνεργάτες.',
    'POSITION DETAILS':'ΣΤΟΙΧΕΙΑ ΘΕΣΗΣ','Add a new position':'Προσθήκη θέσης','Partner Business':'Συνεργαζόμενη επιχείρηση',
    'Select Partner':'Επιλέξτε συνεργάτη','Job Title':'Τίτλος θέσης','Position Status':'Κατάσταση θέσης',
    'Open':'Ανοιχτή','Filled':'Καλυμμένη','+ Add Position':'+ Προσθήκη θέσης','RECENT OPPORTUNITIES':'ΠΡΟΣΦΑΤΕΣ ΘΕΣΕΙΣ',
    'INSIGHTS & PERFORMANCE':'ΑΝΑΛΥΣΕΙΣ','See the distribution of your partner network and open roles.':'Στατιστικά συνεργατών και διαθέσιμων θέσεων.',
    'Registered partners':'Εγγεγραμμένοι συνεργάτες','Job positions':'Θέσεις εργασίας','Available places':'Διαθέσιμες θέσεις',
    'Businesses in your network':'Επιχειρήσεις στο δίκτυο','Active role records':'Εγγραφές θέσεων',
    'Unallocated internship places':'Διαθέσιμες θέσεις πρακτικής','NETWORK COMPOSITION':'ΣΥΝΘΕΣΗ ΔΙΚΤΥΟΥ',
    'Partners by sector':'Συνεργάτες ανά κλάδο','DATA MANAGEMENT':'ΔΙΑΧΕΙΡΙΣΗ ΔΕΔΟΜΕΝΩΝ',
    'Backup and export':'Αντίγραφα και εξαγωγή','PARTNER DIRECTORY':'ΚΑΤΑΛΟΓΟΣ ΣΥΝΕΡΓΑΤΩΝ',
    'All Partner Businesses':'Όλες οι συνεργαζόμενες επιχειρήσεις','Find partners quickly and open their records for editing.':'Αναζητήστε και επεξεργαστείτε συνεργάτες.',
    '← Dashboard':'← Αρχική','+ New Partner':'+ Νέος συνεργάτης','Business':'Επιχείρηση','Sector':'Κλάδος',
    'Contact':'Επικοινωνία','Email':'Email','Actions':'Ενέργειες','ROLE DIRECTORY':'ΚΑΤΑΛΟΓΟΣ ΘΕΣΕΩΝ',
    'All Job Positions':'Όλες οι θέσεις','Review every role and the partner who offers it.':'Δείτε θέσεις ανά συνεργάτη.',
    '+ New Position':'+ Νέα θέση','Status':'Κατάσταση','Available Places':'Διαθέσιμες θέσεις',
    'PLACEMENT AVAILABILITY':'ΔΙΑΘΕΣΙΜΟΤΗΤΑ','A live overview of internship places across your partner network.':'Επισκόπηση διαθέσιμων θέσεων πρακτικής.',
    'All statuses':'Όλες οι καταστάσεις','All cities':'Όλες οι πόλεις','All sectors':'Όλοι οι κλάδοι',
    'Reset filters':'Επαναφορά φίλτρων','Edit':'Επεξεργασία','Delete':'Διαγραφή',
    'Save Changes':'Αποθήκευση αλλαγών','Edit partner':'Επεξεργασία συνεργάτη','Edit position':'Επεξεργασία θέσης',
    'No matching partner businesses.':'Δεν βρέθηκαν συνεργάτες.','No matching job positions.':'Δεν βρέθηκαν θέσεις.',
    'No placements match these filters.':'Δεν βρέθηκαν διαθέσιμες θέσεις.',
    'Search by business, sector, city, contact...':'Αναζήτηση επιχείρησης, κλάδου, πόλης...',
    'Search by title or business...':'Αναζήτηση θέσης ή επιχείρησης...',
    'Search companies or job positions...':'Αναζήτηση επιχειρήσεων ή θέσεων...',
    'Designed for focused work':'Σχεδιασμένο για αποδοτική εργασία'
  }
};
// Short labels and shared header elements.
const UI_EXTRAS={
  de:{'Job Position':'Stellenangebot','Placement Manager':'Praktikumsverwaltung',
    'SQLite · Central server · Live records':'SQLite · Zentraler Server · Aktuelle Daten',
    '✦ PLACEMENT CONTROL CENTER':'✦ PRAKTIKUMSVERWALTUNG',
    '✦ Your figures update automatically when records change.':'✦ Die Zahlen aktualisieren sich automatisch.',
    '🌍 Countries & languages':'🌍 Länder und Sprachen',
    '5 languages work offline. Other languages require a configured translation service.':'5 Sprachen funktionieren offline. Weitere benötigen einen Übersetzungsdienst.',
    'Language selection is saved on this computer.':'Die Sprache wird auf diesem Computer gespeichert.'},
  ru:{'Job Position':'Вакансия','Placement Manager':'Управление практикой',
    'SQLite · Central server · Live records':'SQLite · Общий сервер · Актуальные данные',
    '✦ PLACEMENT CONTROL CENTER':'✦ ЦЕНТР УПРАВЛЕНИЯ ПРАКТИКОЙ',
    '✦ Your figures update automatically when records change.':'✦ Данные обновляются автоматически.',
    '🌍 Countries & languages':'🌍 Страны и языки',
    '5 languages work offline. Other languages require a configured translation service.':'5 языков работают без интернета. Для остальных нужен сервис перевода.',
    'Language selection is saved on this computer.':'Выбранный язык сохранён на этом компьютере.'},
  uk:{'Job Position':'Вакансія','Placement Manager':'Керування практикою',
    'SQLite · Central server · Live records':'SQLite · Спільний сервер · Актуальні дані',
    '✦ PLACEMENT CONTROL CENTER':'✦ ЦЕНТР КЕРУВАННЯ ПРАКТИКОЮ',
    '✦ Your figures update automatically when records change.':'✦ Дані оновлюються автоматично.',
    '🌍 Countries & languages':'🌍 Країни та мови',
    '5 languages work offline. Other languages require a configured translation service.':'5 мов працюють автономно. Для інших потрібен сервіс перекладу.',
    'Language selection is saved on this computer.':'Мову збережено на цьому комп’ютері.'},
  el:{'Job Position':'Θέση εργασίας','Placement Manager':'Διαχείριση πρακτικής',
    'SQLite · Central server · Live records':'SQLite · Κοινός διακομιστής · Ενημερωμένα δεδομένα',
    '✦ PLACEMENT CONTROL CENTER':'✦ ΚΕΝΤΡΟ ΠΡΑΚΤΙΚΗΣ',
    '✦ Your figures update automatically when records change.':'✦ Τα στοιχεία ενημερώνονται αυτόματα.',
    '🌍 Countries & languages':'🌍 Χώρες και γλώσσες',
    '5 languages work offline. Other languages require a configured translation service.':'5 γλώσσες λειτουργούν εκτός σύνδεσης. Οι άλλες χρειάζονται υπηρεσία μετάφρασης.',
    'Language selection is saved on this computer.':'Η γλώσσα αποθηκεύτηκε σε αυτόν τον υπολογιστή.'}
};
for(const [code,extra] of Object.entries(UI_EXTRAS)) Object.assign(UI_TRANSLATIONS[code],extra);
for (const dict of Object.values(UI_TRANSLATIONS)) {
  // A few common dynamic labels used by JavaScript-generated components.
  Object.assign(dict, dict === UI_TRANSLATIONS.de ? {
    'Unknown partner':'Unbekannter Partner','Edit':'Bearbeiten','Delete':'Löschen',
    'No positions yet. Register a partner, then add a position.':'Noch keine Stellen. Registriere zuerst einen Partner.',
    'No partners registered yet. Add your first partner above.':'Noch keine Partner registriert.',
    'No available places with these filters.':'Keine freien Plätze mit diesen Filtern.',
    'Add partners to display sector analytics.':'Partner hinzufügen, um die Branchenanalyse zu sehen.',
    'Partner saved successfully':'Partner erfolgreich gespeichert','Position saved successfully':'Stelle erfolgreich gespeichert',
    'Partner deleted':'Partner gelöscht','Position deleted':'Stelle gelöscht',
    'Partner saved in SQLite.':'Partner in SQLite gespeichert.','Position saved in SQLite.':'Stelle in SQLite gespeichert.',
    'Editing cancelled.':'Bearbeitung abgebrochen.','Editing an existing partner.':'Partner wird bearbeitet.',
    'Editing an existing position.':'Stelle wird bearbeitet.',
    '↓ Partners CSV':'↓ Partner CSV','↓ Positions CSV':'↓ Stellen CSV',
    '↓ Export full JSON backup':'↓ JSON-Sicherung exportieren','↑ Import previous browser data':'↑ Alte Browserdaten importieren',
    'Data is stored in the shared SQLite database on the server. Export backups regularly.':'Daten liegen in der gemeinsamen SQLite-Datenbank. Regelmäßig sichern.'
  } : dict === UI_TRANSLATIONS.ru ? {
    'Unknown partner':'Неизвестный партнёр','No positions yet. Register a partner, then add a position.':'Вакансий пока нет. Сначала добавьте партнёра.',
    'No partners registered yet. Add your first partner above.':'Партнёров пока нет. Добавьте первого партнёра.',
    'No available places with these filters.':'По этим фильтрам нет свободных мест.',
    'Add partners to display sector analytics.':'Добавьте партнёров для аналитики по секторам.',
    'Partner saved successfully':'Партнёр успешно сохранён','Position saved successfully':'Вакансия успешно сохранена',
    'Partner deleted':'Партнёр удалён','Position deleted':'Вакансия удалена',
    'Partner saved in SQLite.':'Партнёр сохранён в SQLite.','Position saved in SQLite.':'Вакансия сохранена в SQLite.',
    'Editing cancelled.':'Редактирование отменено.','Editing an existing partner.':'Редактирование партнёра.',
    'Editing an existing position.':'Редактирование вакансии.',
    '↓ Partners CSV':'↓ Партнёры CSV','↓ Positions CSV':'↓ Вакансии CSV',
    '↓ Export full JSON backup':'↓ Экспорт JSON-копии','↑ Import previous browser data':'↑ Импорт старых данных',
    'Data is stored in the shared SQLite database on the server. Export backups regularly.':'Данные хранятся в общей базе SQLite на сервере. Регулярно делайте резервные копии.'
  } : dict === UI_TRANSLATIONS.uk ? {
    'Unknown partner':'Невідомий партнер','No positions yet. Register a partner, then add a position.':'Вакансій ще немає. Спершу додайте партнера.',
    'No partners registered yet. Add your first partner above.':'Партнерів ще немає. Додайте першого партнера.',
    'No available places with these filters.':'За цими фільтрами немає вільних місць.',
    'Add partners to display sector analytics.':'Додайте партнерів для аналітики.',
    'Partner saved successfully':'Партнера збережено','Position saved successfully':'Вакансію збережено',
    'Partner deleted':'Партнера видалено','Position deleted':'Вакансію видалено',
    'Partner saved in SQLite.':'Партнера збережено в SQLite.','Position saved in SQLite.':'Вакансію збережено в SQLite.',
    'Editing cancelled.':'Редагування скасовано.','Editing an existing partner.':'Редагування партнера.',
    'Editing an existing position.':'Редагування вакансії.',
    '↓ Partners CSV':'↓ Партнери CSV','↓ Positions CSV':'↓ Вакансії CSV',
    '↓ Export full JSON backup':'↓ Експорт JSON-копії','↑ Import previous browser data':'↑ Імпорт старих даних',
    'Data is stored in the shared SQLite database on the server. Export backups regularly.':'Дані зберігаються у спільній SQLite-базі. Регулярно створюйте резервні копії.'
  } : {
    'Unknown partner':'Άγνωστος συνεργάτης','No positions yet. Register a partner, then add a position.':'Δεν υπάρχουν θέσεις. Προσθέστε συνεργάτη.',
    'No partners registered yet. Add your first partner above.':'Δεν υπάρχουν συνεργάτες. Προσθέστε τον πρώτο.',
    'No available places with these filters.':'Δεν υπάρχουν διαθέσιμες θέσεις με αυτά τα φίλτρα.',
    'Add partners to display sector analytics.':'Προσθέστε συνεργάτες για ανάλυση κλάδων.',
    'Partner saved successfully':'Ο συνεργάτης αποθηκεύτηκε','Position saved successfully':'Η θέση αποθηκεύτηκε',
    'Partner deleted':'Ο συνεργάτης διαγράφηκε','Position deleted':'Η θέση διαγράφηκε',
    'Partner saved in SQLite.':'Ο συνεργάτης αποθηκεύτηκε στη SQLite.','Position saved in SQLite.':'Η θέση αποθηκεύτηκε στη SQLite.',
    'Editing cancelled.':'Η επεξεργασία ακυρώθηκε.','Editing an existing partner.':'Επεξεργασία συνεργάτη.',
    'Editing an existing position.':'Επεξεργασία θέσης.',
    '↓ Partners CSV':'↓ Συνεργάτες CSV','↓ Positions CSV':'↓ Θέσεις CSV',
    '↓ Export full JSON backup':'↓ Εξαγωγή JSON','↑ Import previous browser data':'↑ Εισαγωγή παλιών δεδομένων',
    'Data is stored in the shared SQLite database on the server. Export backups regularly.':'Τα δεδομένα αποθηκεύονται στην κοινή βάση SQLite. Δημιουργείτε αντίγραφα ασφαλείας.'
  });
}
// Local translations: extended languages cover the core interface; missing strings fall back to English.
const coreCodes=['fr','es','it','pl','ar','tr','bg','ro','zh'];
const coreRows=`Dashboard|Tableau de bord|Panel|Panoramica|Panel|لوحة التحكم|Kontrol paneli|Табло|Panou de control|仪表板
Partners|Partenaires|Socios|Partner|Partnerzy|الشركاء|Ortaklar|Партньори|Parteneri|合作伙伴
Job Positions|Postes|Puestos|Posizioni|Stanowiska|الوظائف|Pozisyonlar|Позиции|Posturi|职位
Analytics|Analyses|Análisis|Analisi|Analityka|التحليلات|Analiz|Анализи|Analize|数据分析
Languages|Langues|Idiomas|Lingue|Języki|اللغات|Diller|Езици|Limbi|语言
Choose your interface language|Choisissez la langue de l’interface|Elige el idioma de la interfaz|Scegli la lingua dell’interfaccia|Wybierz język interfejsu|اختر لغة الواجهة|Arayüz dilini seçin|Изберете език на интерфейса|Alegeți limba interfeței|选择界面语言
Search languages...|Rechercher une langue...|Buscar idiomas...|Cerca lingue...|Szukaj języków...|ابحث عن لغة...|Dil ara...|Търсене на езици...|Căutați limbi...|搜索语言...
Language selection is saved on this computer.|La langue est enregistrée sur cet appareil.|El idioma se guarda en este dispositivo.|La lingua viene salvata su questo dispositivo.|Język jest zapisywany na tym urządzeniu.|يُحفظ اختيار اللغة على هذا الجهاز.|Dil seçimi bu cihazda kaydedilir.|Езикът се запазва на това устройство.|Limba este salvată pe acest dispozitiv.|语言选择保存在此设备上。
Sign in|Connexion|Iniciar sesión|Accedi|Zaloguj się|تسجيل الدخول|Oturum aç|Вход|Autentificare|登录
Email|E-mail|Correo electrónico|Email|E-mail|البريد الإلكتروني|E-posta|Имейл|E-mail|电子邮箱
Password|Mot de passe|Contraseña|Password|Hasło|كلمة المرور|Parola|Парола|Parolă|密码
Full name|Nom complet|Nombre completo|Nome completo|Imię i nazwisko|الاسم الكامل|Ad soyad|Пълно име|Nume complet|全名
Create account|Créer un compte|Crear cuenta|Crea account|Utwórz konto|إنشاء حساب|Hesap oluştur|Създаване на акаунт|Creează cont|创建账户
Create first Developer account|Créer le premier compte développeur|Crear la primera cuenta de desarrollador|Crea il primo account sviluppatore|Utwórz pierwsze konto dewelopera|إنشاء أول حساب مطور|İlk geliştirici hesabını oluştur|Създаване на първи акаунт на разработчик|Creează primul cont de dezvoltator|创建首个开发者账户
Create Developer account|Créer un compte développeur|Crear cuenta de desarrollador|Crea account sviluppatore|Utwórz konto dewelopera|إنشاء حساب مطور|Geliştirici hesabı oluştur|Създаване на акаунт на разработчик|Creează cont de dezvoltator|创建开发者账户
Server setup key|Clé de configuration du serveur|Clave de configuración del servidor|Chiave di configurazione del server|Klucz konfiguracji serwera|مفتاح إعداد الخادم|Sunucu kurulum anahtarı|Ключ за настройка на сървъра|Cheie de configurare a serverului|服务器设置密钥
Secure workspace|Espace sécurisé|Espacio seguro|Area sicura|Bezpieczny obszar roboczy|مساحة عمل آمنة|Güvenli çalışma alanı|Защитено работно пространство|Spațiu de lucru securizat|安全工作区
Placement Manager · Secure workspace|Gestion des stages · Espace sécurisé|Gestión de prácticas · Espacio seguro|Gestione tirocini · Area sicura|Zarządzanie stażami · Bezpieczny obszar|إدارة التدريب · مساحة عمل آمنة|Staj yönetimi · Güvenli çalışma alanı|Управление на стажове · Защитена среда|Gestionarea stagiilor · Spațiu securizat|实习管理 · 安全工作区
👁 Continue as visitor · View only|👁 Continuer en visiteur · Lecture seule|👁 Continuar como visitante · Solo lectura|👁 Continua come visitatore · Sola lettura|👁 Kontynuuj jako gość · Tylko odczyt|👁 المتابعة كزائر · عرض فقط|👁 Ziyaretçi olarak devam et · Salt okunur|👁 Продължи като посетител · Само преглед|👁 Continuă ca vizitator · Doar vizualizare|👁 以访客身份继续 · 仅查看
Visitors can browse public company and vacancy information without an account. Editing requires staff sign-in.|Les visiteurs peuvent consulter les entreprises et offres publiques. La modification nécessite une connexion.|Los visitantes pueden consultar empresas y vacantes públicas. Para editar, inicia sesión.|I visitatori possono consultare aziende e offerte pubbliche. Per modificare occorre accedere.|Goście mogą przeglądać publiczne firmy i oferty. Edycja wymaga zalogowania.|يمكن للزوار عرض معلومات الشركات والوظائف العامة. يتطلب التعديل تسجيل الدخول.|Ziyaretçiler herkese açık şirket ve pozisyon bilgilerini görebilir. Düzenleme için giriş gerekir.|Посетителите могат да разглеждат публични фирми и позиции. За редакция е необходим вход.|Vizitatorii pot vedea companiile și posturile publice. Editarea necesită autentificare.|访客可浏览公开公司及职位信息，编辑需员工登录。
WORKSPACE|ESPACE DE TRAVAIL|ESPACIO DE TRABAJO|AREA DI LAVORO|OBSZAR ROBOCZY|مساحة العمل|ÇALIŞMA ALANI|РАБОТНО ПРОСТРАНСТВО|SPAȚIU DE LUCRU|工作区
Connected to SQLite|Connecté à SQLite|Conectado a SQLite|Connesso a SQLite|Połączono z SQLite|متصل بـ SQLite|SQLite bağlantısı var|Свързано със SQLite|Conectat la SQLite|已连接 SQLite
Workspace overview|Vue d’ensemble|Vista general|Panoramica|Przegląd|نظرة عامة|Genel bakış|Общ преглед|Prezentare generală|工作区概览
Partner Businesses|Entreprises partenaires|Empresas asociadas|Aziende partner|Firmy partnerskie|الشركات الشريكة|Ortak işletmeler|Партньорски фирми|Companii partenere|合作企业
Open Positions|Postes ouverts|Puestos abiertos|Posizioni aperte|Otwarte stanowiska|الوظائف الشاغرة|Açık pozisyonlar|Отворени позиции|Posturi deschise|开放职位
Available Openings|Places disponibles|Plazas disponibles|Posti disponibili|Dostępne miejsca|الأماكن المتاحة|Mevcut kontenjanlar|Свободни места|Locuri disponibile|可用名额
Positions|Postes|Puestos|Posizioni|Stanowiska|الوظائف|Pozisyonlar|Позиции|Posturi|职位
Total places|Total de places|Total de plazas|Posti totali|Łącznie miejsc|إجمالي الأماكن|Toplam kontenjan|Общо места|Total locuri|总名额
Business|Entreprise|Empresa|Azienda|Firma|الشركة|İşletme|Фирма|Companie|企业
Sector|Secteur|Sector|Settore|Branża|القطاع|Sektör|Сектор|Sector|行业
City|Ville|Ciudad|Città|Miasto|المدينة|Şehir|Град|Oraș|城市
Contact|Contact|Contacto|Contatto|Kontakt|جهة الاتصال|İletişim|Контакт|Contact|联系人
Actions|Actions|Acciones|Azioni|Działania|الإجراءات|İşlemler|Действия|Acțiuni|操作
Action|Action|Acción|Azione|Działanie|إجراء|İşlem|Действие|Acțiune|操作
Status|Statut|Estado|Stato|Status|الحالة|Durum|Статус|Stare|状态
Open|Ouvert|Abierto|Aperto|Otwarte|مفتوح|Açık|Отворено|Deschis|开放
Filled|Pourvu|Cubierto|Occupato|Obsadzone|ممتلئ|Dolu|Заето|Ocupat|已满
Edit|Modifier|Editar|Modifica|Edytuj|تعديل|Düzenle|Редакция|Editează|编辑
Delete|Supprimer|Eliminar|Elimina|Usuń|حذف|Sil|Изтрий|Șterge|删除
Save Changes|Enregistrer|Guardar cambios|Salva modifiche|Zapisz zmiany|حفظ التغييرات|Değişiklikleri kaydet|Запази промените|Salvează modificările|保存更改
Cancel editing|Annuler|Cancelar edición|Annulla|Anuluj edycję|إلغاء التعديل|Düzenlemeyi iptal et|Отказ от редакция|Anulează editarea|取消编辑
Job Title|Intitulé du poste|Título del puesto|Titolo del ruolo|Nazwa stanowiska|المسمى الوظيفي|Pozisyon adı|Длъжност|Denumirea postului|职位名称
Partner Business|Entreprise partenaire|Empresa asociada|Azienda partner|Firma partnerska|الشركة الشريكة|Ortak işletme|Партньорска фирма|Companie parteneră|合作企业
Business Name|Nom de l’entreprise|Nombre de empresa|Nome azienda|Nazwa firmy|اسم الشركة|İşletme adı|Име на фирмата|Numele companiei|企业名称
Business Sector|Secteur d’activité|Sector empresarial|Settore aziendale|Branża firmy|قطاع الشركة|İşletme sektörü|Сектор на фирмата|Sectorul companiei|企业行业
Contact Person|Personne de contact|Persona de contacto|Referente|Osoba kontaktowa|الشخص المسؤول|İrtibat kişisi|Лице за контакт|Persoană de contact|联系人
Email Address|Adresse e-mail|Correo electrónico|Indirizzo email|Adres e-mail|عنوان البريد الإلكتروني|E-posta adresi|Имейл адрес|Adresă de e-mail|电子邮箱地址
Select Partner|Choisir un partenaire|Seleccionar socio|Seleziona partner|Wybierz partnera|اختر شريكًا|Ortak seç|Избери партньор|Selectează partener|选择合作伙伴
Position Status|Statut du poste|Estado del puesto|Stato posizione|Status stanowiska|حالة الوظيفة|Pozisyon durumu|Статус на позицията|Starea postului|职位状态
Available Places|Places disponibles|Plazas disponibles|Posti disponibili|Dostępne miejsca|الأماكن المتاحة|Mevcut kontenjan|Свободни места|Locuri disponibile|可用名额
+ Add Partner|+ Ajouter un partenaire|+ Añadir socio|+ Aggiungi partner|+ Dodaj partnera|+ إضافة شريك|+ Ortak ekle|+ Добави партньор|+ Adaugă partener|+ 添加伙伴
+ Add Position|+ Ajouter un poste|+ Añadir puesto|+ Aggiungi posizione|+ Dodaj stanowisko|+ إضافة وظيفة|+ Pozisyon ekle|+ Добави позиция|+ Adaugă post|+ 添加职位
Reset filters|Réinitialiser les filtres|Restablecer filtros|Azzera filtri|Resetuj filtry|إعادة ضبط الفلاتر|Filtreleri sıfırla|Нулирай филтрите|Resetează filtrele|重置筛选
All statuses|Tous les statuts|Todos los estados|Tutti gli stati|Wszystkie statusy|كل الحالات|Tüm durumlar|Всички статуси|Toate stările|所有状态
All cities|Toutes les villes|Todas las ciudades|Tutte le città|Wszystkie miasta|كل المدن|Tüm şehirler|Всички градове|Toate orașele|所有城市
All sectors|Tous les secteurs|Todos los sectores|Tutti i settori|Wszystkie branże|كل القطاعات|Tüm sektörler|Всички сектори|Toate sectoarele|所有行业
Team access|Accès équipe|Acceso del equipo|Accesso del team|Dostęp zespołu|وصول الفريق|Ekip erişimi|Достъп на екипа|Acces echipă|团队访问
Change password|Modifier le mot de passe|Cambiar contraseña|Cambia password|Zmień hasło|تغيير كلمة المرور|Parolayı değiştir|Смени паролата|Schimbă parola|修改密码
Sign out|Déconnexion|Cerrar sesión|Esci|Wyloguj się|تسجيل الخروج|Oturumu kapat|Изход|Deconectare|退出登录
Name|Nom|Nombre|Nome|Nazwa|الاسم|Ad|Име|Nume|姓名
Role|Rôle|Rol|Ruolo|Rola|الدور|Rol|Роля|Rol|角色
Active|Actif|Activo|Attivo|Aktywny|نشط|Etkin|Активен|Activ|启用
Disabled|Désactivé|Desactivado|Disattivato|Wyłączony|معطل|Devre dışı|Неактивен|Dezactivat|已停用
Enable|Activer|Activar|Attiva|Włącz|تفعيل|Etkinleştir|Активирай|Activează|启用
Disable|Désactiver|Desactivar|Disattiva|Wyłącz|تعطيل|Devre dışı bırak|Деактивирай|Dezactivează|停用
Show password|Afficher le mot de passe|Mostrar contraseña|Mostra password|Pokaż hasło|إظهار كلمة المرور|Parolayı göster|Покажи паролата|Arată parola|显示密码
Hide password|Masquer le mot de passe|Ocultar contraseña|Nascondi password|Ukryj hasło|إخفاء كلمة المرور|Parolayı gizle|Скрий паролата|Ascunde parola|隐藏密码
No matching languages.|Aucune langue trouvée.|No se encontraron idiomas.|Nessuna lingua trovata.|Nie znaleziono języków.|لا توجد لغات مطابقة.|Eşleşen dil yok.|Няма намерени езици.|Nu s-au găsit limbi.|未找到匹配的语言。`;
for(const code of coreCodes)UI_TRANSLATIONS[code]={};
for(const line of coreRows.split('\n')){const [key,...values]=line.split('|');coreCodes.forEach((code,i)=>{UI_TRANSLATIONS[code][key]=values[i]||key;});}
const baseExtra={de:['Sprachen','Wählen Sie die Sprache der Oberfläche','Sprachen suchen...','Passwort anzeigen','Passwort ausblenden','Keine passenden Sprachen.','Anmelden','Passwort','Sicherer Arbeitsbereich','Konto erstellen','Vollständiger Name','Teamzugang','Passwort ändern','Abmelden'],ru:['Языки','Выберите язык интерфейса','Поиск языков...','Показать пароль','Скрыть пароль','Языки не найдены.','Войти','Пароль','Защищённое пространство','Создать аккаунт','Полное имя','Доступ команды','Изменить пароль','Выйти'],uk:['Мови','Виберіть мову інтерфейсу','Пошук мов...','Показати пароль','Приховати пароль','Мов не знайдено.','Увійти','Пароль','Захищений простір','Створити обліковий запис','Повне ім’я','Доступ команди','Змінити пароль','Вийти'],el:['Γλώσσες','Επιλέξτε γλώσσα διεπαφής','Αναζήτηση γλωσσών...','Εμφάνιση κωδικού','Απόκρυψη κωδικού','Δεν βρέθηκαν γλώσσες.','Σύνδεση','Κωδικός πρόσβασης','Ασφαλής χώρος εργασίας','Δημιουργία λογαριασμού','Ονοματεπώνυμο','Πρόσβαση ομάδας','Αλλαγή κωδικού','Αποσύνδεση']};
const baseKeys=['Languages','Choose your interface language','Search languages...','Show password','Hide password','No matching languages.','Sign in','Password','Secure workspace','Create account','Full name','Team access','Change password','Sign out'];
for(const [code,values] of Object.entries(baseExtra))baseKeys.forEach((key,i)=>UI_TRANSLATIONS[code][key]=values[i]);
for(const dict of Object.values(UI_TRANSLATIONS))for(const [key,value] of Object.entries(dict))for(const symbol of ['♙','⚿','↪','🔐'])dict[symbol+' '+key]=symbol+' '+value;
const authKeys=['Create first Developer account','Create Developer account','Server setup key','Placement Manager · Secure workspace','👁 Continue as visitor · View only','Visitors can browse public company and vacancy information without an account. Editing requires staff sign-in.','Name','Role','Action','Active','Disabled','Enable','Disable','Current password','New password (12+ chars)','Temporary password (12+ chars)','Save new password','12+ characters required','Change theme'];
const authExtra={
de:['Erstes Entwicklerkonto erstellen','Entwicklerkonto erstellen','Server-Einrichtungsschlüssel','Praktikumsverwaltung · Sicherer Arbeitsbereich','👁 Als Gast fortfahren · Nur Ansicht','Gäste können öffentliche Firmen und Stellen ansehen. Änderungen erfordern eine Anmeldung.','Name','Rolle','Aktion','Aktiv','Deaktiviert','Aktivieren','Deaktivieren','Aktuelles Passwort','Neues Passwort (12+ Zeichen)','Temporäres Passwort (12+ Zeichen)','Neues Passwort speichern','Mindestens 12 Zeichen erforderlich','Design wechseln'],
ru:['Создать первый аккаунт разработчика','Создать аккаунт разработчика','Ключ настройки сервера','Управление практикой · Защищённое пространство','👁 Продолжить как гость · Только просмотр','Гости могут просматривать публичную информацию о компаниях и вакансиях. Для редактирования нужен вход сотрудника.','Имя','Роль','Действие','Активен','Отключён','Включить','Отключить','Текущий пароль','Новый пароль (12+ символов)','Временный пароль (12+ символов)','Сохранить новый пароль','Минимум 12 символов','Сменить тему'],
uk:['Створити перший обліковий запис розробника','Створити обліковий запис розробника','Ключ налаштування сервера','Керування практикою · Захищений простір','👁 Продовжити як гість · Лише перегляд','Гості можуть переглядати публічні дані про компанії та вакансії. Для редагування потрібен вхід працівника.','Ім’я','Роль','Дія','Активний','Вимкнено','Увімкнути','Вимкнути','Поточний пароль','Новий пароль (12+ символів)','Тимчасовий пароль (12+ символів)','Зберегти новий пароль','Мінімум 12 символів','Змінити тему'],
el:['Δημιουργία πρώτου λογαριασμού προγραμματιστή','Δημιουργία λογαριασμού προγραμματιστή','Κλειδί ρύθμισης διακομιστή','Διαχείριση πρακτικής · Ασφαλής χώρος εργασίας','👁 Συνέχεια ως επισκέπτης · Μόνο προβολή','Οι επισκέπτες βλέπουν δημόσια στοιχεία εταιρειών και θέσεων. Η επεξεργασία απαιτεί σύνδεση προσωπικού.','Όνομα','Ρόλος','Ενέργεια','Ενεργός','Ανενεργός','Ενεργοποίηση','Απενεργοποίηση','Τρέχων κωδικός','Νέος κωδικός (12+ χαρακτήρες)','Προσωρινός κωδικός (12+ χαρακτήρες)','Αποθήκευση νέου κωδικού','Απαιτούνται τουλάχιστον 12 χαρακτήρες','Αλλαγή θέματος']};
for(const [code,values] of Object.entries(authExtra))authKeys.forEach((key,i)=>UI_TRANSLATIONS[code][key]=values[i]);
for(const [code,label] of Object.entries({de:'Basis-UI',ru:'Основной интерфейс',uk:'Основний інтерфейс',el:'Βασικό περιβάλλον',fr:'Interface principale',es:'Interfaz básica',it:'Interfaccia base',pl:'Interfejs podstawowy',ar:'الواجهة الأساسية',tr:'Temel arayüz',bg:'Основен интерфейс',ro:'Interfață de bază',zh:'基础界面'}))UI_TRANSLATIONS[code]['Core UI']=label;
// Rows use the same locale order as the existing core catalog.
const placementCodes = ['de', 'ru', 'uk', 'el', ...coreCodes];
const placementRows = `Students / Interns|Studierende / Praktikanten|Студенты и стажёры|Студенти й стажисти|Σπουδαστές / Ασκούμενοι|Étudiants / Stagiaires|Estudiantes / Becarios|Studenti / Tirocinanti|Studenci / Stażyści|الطلاب والمتدربون|Öğrenciler / Stajyerler|Студенти / Стажанти|Studenți / Stagiari|学生与实习生
Add a student|Studierenden hinzufügen|Добавление студента|Додавання студента|Προσθήκη σπουδαστή|Ajouter un étudiant|Añadir un estudiante|Aggiungi uno studente|Dodaj studenta|إضافة طالب|Öğrenci ekle|Добавяне на студент|Adaugă un student|添加学生
Add student|Studierenden hinzufügen|Добавить студента|Додати студента|Προσθήκη σπουδαστή|Ajouter l’étudiant|Añadir estudiante|Aggiungi studente|Dodaj studenta|إضافة طالب|Öğrenci ekle|Добави студент|Adaugă studentul|添加学生
Edit student|Studierenden bearbeiten|Редактирование студента|Редагування студента|Επεξεργασία σπουδαστή|Modifier l’étudiant|Editar estudiante|Modifica studente|Edytuj studenta|تعديل بيانات الطالب|Öğrenciyi düzenle|Редактиране на студент|Editează studentul|编辑学生
First name|Vorname|Имя|Ім’я|Όνομα|Prénom|Nombre|Nome|Imię|الاسم الأول|Ad|Собствено име|Prenume|名
Last name|Nachname|Фамилия|Прізвище|Επώνυμο|Nom de famille|Apellidos|Cognome|Nazwisko|اسم العائلة|Soyadı|Фамилия|Nume de familie|姓
Educational institution|Bildungseinrichtung|Учебное заведение|Заклад освіти|Εκπαιδευτικό ίδρυμα|Établissement d’enseignement|Centro educativo|Istituto di istruzione|Placówka edukacyjna|المؤسسة التعليمية|Eğitim kurumu|Учебно заведение|Instituție de învățământ|教育机构
Country of origin|Herkunftsland|Страна происхождения|Країна походження|Χώρα προέλευσης|Pays d’origine|País de origen|Paese di origine|Kraj pochodzenia|بلد المنشأ|Menşe ülke|Държава на произход|Țara de origine|原籍国
Field of specialization|Fachrichtung|Специальность|Спеціальність|Τομέας ειδίκευσης|Domaine de spécialisation|Área de especialización|Area di specializzazione|Dziedzina specjalizacji|مجال التخصص|Uzmanlık alanı|Област на специализация|Domeniu de specializare|专业领域
Specialization|Fachrichtung|Специальность|Спеціальність|Ειδίκευση|Spécialisation|Especialidad|Specializzazione|Specjalizacja|التخصص|Uzmanlık alanı|Специалност|Specializare|专业
Group|Gruppe|Группа|Група|Ομάδα|Groupe|Grupo|Gruppo|Grupa|المجموعة|Grup|Група|Grupă|组别
Internship duration|Praktikumsdauer|Продолжительность стажировки|Тривалість стажування|Διάρκεια πρακτικής άσκησης|Durée du stage|Duración de las prácticas|Durata del tirocinio|Czas trwania stażu|مدة التدريب|Staj süresi|Продължителност на стажа|Durata stagiului|实习时长
e.g. 4 weeks|z. B. 4 Wochen|например, 4 недели|наприклад, 4 тижні|π.χ. 4 εβδομάδες|p. ex. 4 semaines|p. ej. 4 semanas|es. 4 settimane|np. 4 tygodnie|مثال: ٤ أسابيع|ör. 4 hafta|напр. 4 седмици|de ex. 4 săptămâni|例如：4 周
e.g. Web Development|z. B. Webentwicklung|например, веб-разработка|наприклад, веброзробка|π.χ. ανάπτυξη ιστοσελίδων|p. ex. développement web|p. ej. desarrollo web|es. sviluppo web|np. tworzenie stron internetowych|مثال: تطوير الويب|ör. web geliştirme|напр. уеб разработка|de ex. dezvoltare web|例如：网页开发
Search by name or specialization|Nach Name oder Fachrichtung suchen|Поиск по имени или специальности|Пошук за іменем або спеціальністю|Αναζήτηση κατά όνομα ή ειδίκευση|Rechercher par nom ou spécialisation|Buscar por nombre o especialidad|Cerca per nome o specializzazione|Szukaj według imienia lub specjalizacji|البحث بالاسم أو التخصص|Ada veya uzmanlık alanına göre ara|Търсене по име или специалност|Caută după nume sau specializare|按姓名或专业搜索
All specializations|Alle Fachrichtungen|Все специальности|Усі спеціальності|Όλες οι ειδικεύσεις|Toutes les spécialisations|Todas las especialidades|Tutte le specializzazioni|Wszystkie specjalizacje|كل التخصصات|Tüm uzmanlık alanları|Всички специалности|Toate specializările|所有专业
Matching positions|Passende Stellen|Подходящие вакансии|Відповідні вакансії|Κατάλληλες θέσεις|Postes correspondants|Puestos compatibles|Posizioni compatibili|Pasujące stanowiska|الوظائف المطابقة|Uygun pozisyonlar|Подходящи позиции|Poziții potrivite|匹配岗位
No matches|Keine passenden Stellen|Нет подходящих вакансий|Немає відповідних вакансій|Δεν υπάρχουν κατάλληλες θέσεις|Aucun poste correspondant|No hay puestos compatibles|Nessuna posizione compatibile|Brak pasujących stanowisk|لا توجد وظائف مطابقة|Uygun pozisyon yok|Няма подходящи позиции|Nu există poziții potrivite|无匹配岗位
No students found.|Keine Studierenden gefunden.|Студенты не найдены.|Студентів не знайдено.|Δεν βρέθηκαν σπουδαστές.|Aucun étudiant trouvé.|No se encontraron estudiantes.|Nessuno studente trovato.|Nie znaleziono studentów.|لم يتم العثور على طلاب.|Öğrenci bulunamadı.|Няма намерени студенти.|Nu s-au găsit studenți.|未找到学生。
Student added.|Studierender hinzugefügt.|Студент добавлен.|Студента додано.|Ο σπουδαστής προστέθηκε.|Étudiant ajouté.|Estudiante añadido.|Studente aggiunto.|Dodano studenta.|تمت إضافة الطالب.|Öğrenci eklendi.|Студентът е добавен.|Student adăugat.|学生已添加。
Student updated.|Studierendendaten aktualisiert.|Данные студента обновлены.|Дані студента оновлено.|Τα στοιχεία του σπουδαστή ενημερώθηκαν.|Données de l’étudiant mises à jour.|Datos del estudiante actualizados.|Dati dello studente aggiornati.|Dane studenta zaktualizowane.|تم تحديث بيانات الطالب.|Öğrenci bilgileri güncellendi.|Данните на студента са обновени.|Datele studentului au fost actualizate.|学生信息已更新。
Student not found|Studierender nicht gefunden|Студент не найден|Студента не знайдено|Ο σπουδαστής δεν βρέθηκε|Étudiant introuvable|Estudiante no encontrado|Studente non trovato|Nie znaleziono studenta|الطالب غير موجود|Öğrenci bulunamadı|Студентът не е намерен|Studentul nu a fost găsit|未找到该学生
Open places: {0} · Matching positions: {1}|Freie Plätze: {0} · Passende Stellen: {1}|Свободных мест: {0} · Подходящих вакансий: {1}|Вільних місць: {0} · Відповідних вакансій: {1}|Διαθέσιμες θέσεις: {0} · Κατάλληλες θέσεις: {1}|Places libres : {0} · Postes correspondants : {1}|Plazas libres: {0} · Puestos compatibles: {1}|Posti liberi: {0} · Posizioni compatibili: {1}|Wolne miejsca: {0} · Pasujące stanowiska: {1}|الأماكن المتاحة: {0} · الوظائف المطابقة: {1}|Boş kontenjan: {0} · Uygun pozisyonlar: {1}|Свободни места: {0} · Подходящи позиции: {1}|Locuri libere: {0} · Poziții potrivite: {1}|空缺名额：{0} · 匹配岗位：{1}
Open places: {0}|Freie Plätze: {0}|Свободных мест: {0}|Вільних місць: {0}|Διαθέσιμες θέσεις: {0}|Places libres : {0}|Plazas libres: {0}|Posti liberi: {0}|Wolne miejsca: {0}|الأماكن المتاحة: {0}|Boş kontenjan: {0}|Свободни места: {0}|Locuri libere: {0}|空缺名额：{0}
Developer|Entwickler|Разработчик|Розробник|Προγραμματιστής|Développeur|Desarrollador|Sviluppatore|Programista|مطوّر|Geliştirici|Разработчик|Dezvoltator|开发者
Owner|Inhaber|Владелец|Власник|Ιδιοκτήτης|Propriétaire|Propietario|Titolare|Właściciel|المالك|Sahip|Собственик|Proprietar|所有者
Administrator|Administrator|Администратор|Адміністратор|Διαχειριστής|Administrateur|Administrador|Amministratore|Administrator|مسؤول|Yönetici|Администратор|Administrator|管理员
Employee|Mitarbeiter|Сотрудник|Працівник|Υπάλληλος|Employé|Empleado|Dipendente|Pracownik|موظف|Çalışan|Служител|Angajat|员工
{0} records|Einträge: {0}|Записей: {0}|Записів: {0}|Εγγραφές: {0}|Enregistrements : {0}|Registros: {0}|Record: {0}|Rekordy: {0}|السجلات: {0}|Kayıt: {0}|Записи: {0}|Înregistrări: {0}|记录：{0}
Partners: {0}|Partner: {0}|Партнёров: {0}|Партнерів: {0}|Συνεργάτες: {0}|Partenaires : {0}|Socios: {0}|Partner: {0}|Partnerzy: {0}|الشركاء: {0}|Ortaklar: {0}|Партньори: {0}|Parteneri: {0}|合作伙伴：{0}
Company: {0}|Unternehmen: {0}|Компания: {0}|Компанія: {0}|Εταιρεία: {0}|Entreprise : {0}|Empresa: {0}|Azienda: {0}|Firma: {0}|الشركة: {0}|Şirket: {0}|Фирма: {0}|Companie: {0}|公司：{0}
Showing {0} of {1} partners|Partner: {0} von {1}|Партнёры: {0} из {1}|Партнери: {0} з {1}|Συνεργάτες: {0} από {1}|Partenaires : {0} sur {1}|Socios: {0} de {1}|Partner: {0} di {1}|Partnerzy: {0} z {1}|الشركاء: {0} من {1}|Ortaklar: {1} kayıttan {0}|Партньори: {0} от {1}|Parteneri: {0} din {1}|合作伙伴：{0} / {1}
Showing {0} of {1} positions|Stellen: {0} von {1}|Вакансии: {0} из {1}|Вакансії: {0} з {1}|Θέσεις: {0} από {1}|Postes : {0} sur {1}|Puestos: {0} de {1}|Posizioni: {0} di {1}|Stanowiska: {0} z {1}|الوظائف: {0} من {1}|Pozisyonlar: {1} kayıttan {0}|Позиции: {0} от {1}|Poziții: {0} din {1}|岗位：{0} / {1}
Showing {0} positions · {1} available places across {2} partners|Stellen: {0} · Freie Plätze: {1} · Partner: {2}|Вакансий: {0} · Свободных мест: {1} · Партнёров: {2}|Вакансій: {0} · Вільних місць: {1} · Партнерів: {2}|Θέσεις: {0} · Διαθέσιμες: {1} · Συνεργάτες: {2}|Postes : {0} · Places libres : {1} · Partenaires : {2}|Puestos: {0} · Plazas libres: {1} · Socios: {2}|Posizioni: {0} · Posti liberi: {1} · Partner: {2}|Stanowiska: {0} · Wolne miejsca: {1} · Partnerzy: {2}|الوظائف: {0} · الأماكن المتاحة: {1} · الشركاء: {2}|Pozisyonlar: {0} · Boş kontenjan: {1} · Ortaklar: {2}|Позиции: {0} · Свободни места: {1} · Партньори: {2}|Poziții: {0} · Locuri libere: {1} · Parteneri: {2}|岗位：{0} · 空缺名额：{1} · 合作伙伴：{2}
Application sidebar|Seitenleiste|Боковая панель|Бічна панель|Πλευρική γραμμή
Main navigation|Hauptnavigation|Главное меню|Головне меню|Κύρια πλοήγηση
Close languages|Sprachauswahl schließen|Закрыть выбор языка|Закрити вибір мови|Κλείσιμο επιλογής γλώσσας
Search languages|Sprachen suchen|Поиск языков|Пошук мов|Αναζήτηση γλωσσών
Search openings|Freie Plätze suchen|Поиск свободных мест|Пошук вільних місць|Αναζήτηση διαθέσιμων θέσεων
Search partners|Partner suchen|Поиск партнёров|Пошук партнерів|Αναζήτηση συνεργατών
Search positions|Stellen suchen|Поиск вакансий|Пошук вакансій|Αναζήτηση θέσεων
PLACEMENT MANAGER|PRAKTIKUMSVERWALTUNG|УПРАВЛЕНИЕ СТАЖИРОВКАМИ|КЕРУВАННЯ СТАЖУВАННЯМИ|ΔΙΑΧΕΙΡΙΣΗ ΠΡΑΚΤΙΚΗΣ
Create staff accounts and disable access when needed. Temporary passwords must be changed on first login.|Erstellen Sie Mitarbeiterkonten und sperren Sie den Zugang bei Bedarf. Temporäre Passwörter müssen bei der ersten Anmeldung geändert werden.|Создавайте аккаунты сотрудников и при необходимости отключайте доступ. При первом входе нужно сменить временный пароль.|Створюйте облікові записи працівників і за потреби вимикайте доступ. Під час першого входу потрібно змінити тимчасовий пароль.|Δημιουργήστε λογαριασμούς προσωπικού και απενεργοποιήστε την πρόσβαση όταν χρειάζεται. Οι προσωρινοί κωδικοί πρέπει να αλλάζουν στην πρώτη σύνδεση.
Staff sign in →|Anmeldung für Mitarbeiter →|Вход для сотрудников →|Вхід для працівників →|Σύνδεση προσωπικού →
🔐 Staff sign in|🔐 Anmeldung für Mitarbeiter|🔐 Вход для сотрудников|🔐 Вхід для працівників|🔐 Σύνδεση προσωπικού
👁 Visitor mode — public information only · Read-only|👁 Gastmodus — öffentliche Informationen · Nur Ansicht|👁 Гостевой режим · Только просмотр общедоступных данных|👁 Гостьовий режим · Лише перегляд загальнодоступних даних|👁 Λειτουργία επισκέπτη · Προβολή δημόσιων στοιχείων μόνο
↓ Export partners and positions JSON|↓ Partner und Stellen als JSON exportieren|↓ Экспорт партнёров и вакансий в JSON|↓ Експорт партнерів і вакансій у JSON|↓ Εξαγωγή συνεργατών και θέσεων σε JSON
e.g. Acme Studios|z. B. Acme Studios|например, Acme Studios|наприклад, Acme Studios|π.χ. Acme Studios
e.g. Heraklion|z. B. Heraklion|например, Ираклион|наприклад, Іракліон|π.χ. Ηράκλειο
e.g. Maria Papadaki|z. B. Maria Papadaki|например, Мария Пападаки|наприклад, Марія Пападакі|π.χ. Μαρία Παπαδάκη
e.g. Technology|z. B. Technologie|например, технологии|наприклад, технології|π.χ. Τεχνολογία
e.g. Web Developer|z. B. Webentwickler|например, веб-разработчик|наприклад, веброзробник|π.χ. Προγραμματιστής ιστοσελίδων
Visitor · View only|Gast · Nur Ansicht|Гость · Только просмотр|Гість · Лише перегляд|Επισκέπτης · Μόνο προβολή
Choose a new password to access the workspace.|Wählen Sie ein neues Passwort für den Zugang zum Arbeitsbereich.|Задайте новый пароль для доступа к рабочему пространству.|Створіть новий пароль для доступу до робочого простору.|Επιλέξτε νέο κωδικό για πρόσβαση στον χώρο εργασίας.
Account created. Share the temporary password securely with the staff member.|Konto erstellt. Übermitteln Sie das temporäre Passwort auf sicherem Weg.|Аккаунт создан. Передайте временный пароль сотруднику безопасным способом.|Обліковий запис створено. Безпечно передайте працівнику тимчасовий пароль.|Ο λογαριασμός δημιουργήθηκε. Κοινοποιήστε με ασφάλεια τον προσωρινό κωδικό.
Password changed successfully.|Passwort geändert.|Пароль изменён.|Пароль змінено.|Ο κωδικός άλλαξε.
Session expired. Sign in again.|Sitzung abgelaufen. Melden Sie sich erneut an.|Сеанс завершён. Войдите снова.|Сеанс завершено. Увійдіть знову.|Η συνεδρία έληξε. Συνδεθείτε ξανά.
Editing an existing partner.|Partner wird bearbeitet.|Редактирование партнёра.|Редагування партнера.|Επεξεργασία συνεργάτη.
Editing an existing position.|Stelle wird bearbeitet.|Редактирование вакансии.|Редагування вакансії.|Επεξεργασία θέσης.
Editing cancelled.|Bearbeitung abgebrochen.|Редактирование отменено.|Редагування скасовано.|Η επεξεργασία ακυρώθηκε.
Partner saved in SQLite.|Partner in SQLite gespeichert.|Партнёр сохранён в SQLite.|Партнера збережено в SQLite.|Ο συνεργάτης αποθηκεύτηκε στη SQLite.
Position saved in SQLite.|Stelle in SQLite gespeichert.|Вакансия сохранена в SQLite.|Вакансію збережено в SQLite.|Η θέση αποθηκεύτηκε στη SQLite.
Partner saved successfully|Partner gespeichert|Партнёр сохранён|Партнера збережено|Ο συνεργάτης αποθηκεύτηκε
Position saved successfully|Stelle gespeichert|Вакансия сохранена|Вакансію збережено|Η θέση αποθηκεύτηκε
Partner deleted|Partner gelöscht|Партнёр удалён|Партнера видалено|Ο συνεργάτης διαγράφηκε
Position deleted|Stelle gelöscht|Вакансия удалена|Вакансію видалено|Η θέση διαγράφηκε
Choose a partner, title and 0–100000 openings.|Wählen Sie einen Partner, einen Titel und 0–100000 freie Plätze.|Укажите партнёра, название вакансии и количество мест от 0 до 100 000.|Укажіть партнера, назву вакансії та кількість місць від 0 до 100 000.|Επιλέξτε συνεργάτη, τίτλο και 0–100000 διαθέσιμες θέσεις.
Exported {0}|Exportiert: {0}|Экспортировано: {0}|Експортовано: {0}|Εξαγωγή: {0}
Imported {0} partners and {1} positions|Importiert: {0} Partner, {1} Stellen|Импортировано партнёров: {0}, вакансий: {1}|Імпортовано партнерів: {0}, вакансій: {1}|Εισαγωγή: {0} συνεργάτες και {1} θέσεις
No old browser records found|Keine alten Browserdaten gefunden|В браузере нет старых записей|У браузері немає старих записів|Δεν βρέθηκαν παλιές εγγραφές στο πρόγραμμα περιήγησης
Old records have an invalid format|Alte Datensätze haben ein ungültiges Format|Неверный формат старых записей|Неправильний формат старих записів|Μη έγκυρη μορφή παλιών εγγραφών
Delete {0}?|{0} löschen?|Удалить «{0}»?|Видалити «{0}»?|Διαγραφή «{0}»;
This will also delete {0} positions.|Dadurch werden auch Stellen gelöscht: {0}.|Связанных вакансий к удалению: {0}.|Пов’язаних вакансій до видалення: {0}.|Θα διαγραφούν επίσης θέσεις: {0}.
Delete position “{0}”?|Stelle „{0}“ löschen?|Удалить вакансию «{0}»?|Видалити вакансію «{0}»?|Διαγραφή θέσης «{0}»;
Import {0} partners and {1} positions from this browser? Existing SQLite records will not be overwritten.|{0} Partner und {1} Stellen aus diesem Browser importieren? Vorhandene SQLite-Daten bleiben erhalten.|Импортировать данные из браузера? Партнёров: {0}, вакансий: {1}. Существующие записи SQLite сохранятся.|Імпортувати дані з браузера? Партнерів: {0}, вакансій: {1}. Наявні записи SQLite збережуться.|Εισαγωγή {0} συνεργατών και {1} θέσεων από το πρόγραμμα περιήγησης; Οι υπάρχουσες εγγραφές SQLite διατηρούνται.
Could not connect to shared SQLite database: {0}. Run node server.js and open http://localhost:3000.|Keine Verbindung zur SQLite-Datenbank: {0}. Starten Sie node server.js und öffnen Sie http://localhost:3000.|Не удалось подключиться к SQLite: {0}. Запустите node server.js и откройте http://localhost:3000.|Не вдалося підключитися до SQLite: {0}. Запустіть node server.js і відкрийте http://localhost:3000.|Αποτυχία σύνδεσης με τη SQLite: {0}. Εκτελέστε node server.js και ανοίξτε το http://localhost:3000.
Import failed: {0}|Import fehlgeschlagen: {0}|Ошибка импорта: {0}|Помилка імпорту: {0}|Αποτυχία εισαγωγής: {0}
Excel import and export|Excel-Import und -Export|Импорт и экспорт Excel|Імпорт та експорт Excel|Εισαγωγή και εξαγωγή Excel
Use the first worksheet. Keep the template headers and enter up to 200 rows per import.|Verwenden Sie das erste Tabellenblatt und behalten Sie die Überschriften bei. Pro Import sind bis zu 200 Zeilen möglich.|Используйте первый лист. Сохраните заголовки шаблона и добавьте до 200 строк за один импорт.|Використовуйте перший аркуш. Збережіть заголовки шаблону та додайте до 200 рядків за один імпорт.|Χρησιμοποιήστε το πρώτο φύλλο. Διατηρήστε τις επικεφαλίδες του προτύπου και εισαγάγετε έως 200 γραμμές.
Record type|Datensatztyp|Тип записей|Тип записів|Τύπος εγγραφής
Excel file|Excel-Datei|Файл Excel|Файл Excel|Αρχείο Excel
Download blank template|Leere Vorlage herunterladen|Скачать пустой шаблон|Завантажити порожній шаблон|Λήψη κενού προτύπου
Export to Excel|Nach Excel exportieren|Выгрузить в Excel|Експортувати в Excel|Εξαγωγή σε Excel
Check file|Datei prüfen|Проверить файл|Перевірити файл|Έλεγχος αρχείου
Import into site|In die Anwendung importieren|Загрузить на сайт|Завантажити на сайт|Εισαγωγή στην εφαρμογή
The Excel file contains errors. Click Check file for details.|Die Excel-Datei enthält Fehler. Klicken Sie für Details auf „Datei prüfen“.|В файле Excel есть ошибки. Нажмите «Проверить файл», чтобы узнать подробности.|У файлі Excel є помилки. Натисніть «Перевірити файл», щоб дізнатися подробиці.|Το αρχείο Excel περιέχει σφάλματα. Πατήστε «Έλεγχος αρχείου» για λεπτομέρειες.
Choose an Excel file first.|Wählen Sie zuerst eine Excel-Datei aus.|Сначала выберите файл Excel.|Спочатку виберіть файл Excel.|Επιλέξτε πρώτα ένα αρχείο Excel.
The Excel worksheet has no data rows.|Das Tabellenblatt enthält keine Datenzeilen.|На листе Excel нет строк с данными.|На аркуші Excel немає рядків із даними.|Το φύλλο Excel δεν περιέχει γραμμές δεδομένων.
Correct the listed rows and check the file again.|Korrigieren Sie die aufgeführten Zeilen und prüfen Sie die Datei erneut.|Исправьте указанные строки и проверьте файл ещё раз.|Виправте вказані рядки й перевірте файл повторно.|Διορθώστε τις γραμμές που εμφανίζονται και ελέγξτε ξανά το αρχείο.
Ready to import: {0} · Duplicates skipped: {1}|Bereit zum Import: {0} · Übersprungene Duplikate: {1}|Готово к импорту: {0} · Дубликатов пропущено: {1}|Готово до імпорту: {0} · Дублікатів пропущено: {1}|Έτοιμες για εισαγωγή: {0} · Διπλότυπες: {1}
Imported: {0} · Duplicates skipped: {1}|Importiert: {0} · Übersprungene Duplikate: {1}|Импортировано: {0} · Дубликатов пропущено: {1}|Імпортовано: {0} · Дублікатів пропущено: {1}|Εισήχθησαν: {0} · Διπλότυπες: {1}
Excel row {0}: {1}|Excel-Zeile {0}: {1}|Строка Excel {0}: {1}|Рядок Excel {0}: {1}|Γραμμή Excel {0}: {1}
Excel operation failed: {0}|Excel-Vorgang fehlgeschlagen: {0}|Ошибка Excel: {0}|Помилка Excel: {0}|Αποτυχία λειτουργίας Excel: {0}
Matching students|Passende Studierende|Подходящие стажёры|Відповідні стажисти|Κατάλληλοι σπουδαστές
Matching students for: {0}|Passende Studierende für: {0}|Подходящие стажёры для вакансии: {0}|Відповідні стажисти для вакансії: {0}|Κατάλληλοι σπουδαστές για: {0}`;
for (const row of placementRows.split('\n')) {
  const [key, ...values] = row.split('|');
  values.forEach((value, index) => { UI_TRANSLATIONS[placementCodes[index]][key] = value; });
}

for (const row of `Internship archive|Архив стажёров
Internship details|Данные о стажировке
Add rating and review|Добавить оценку и отзыв
Restart the server with the current project files and try again.|Перезапустите сервер с файлами из свежего архива и повторите удаление.
Personal review (optional)|Личный отзыв (необязательно)
Save rating and review|Сохранить оценку и отзыв
Staff evaluations: {0}|Оценок сотрудников: {0}
The review must be text of up to 2000 characters.|Отзыв должен содержать не более 2000 символов.
Archive internship|Архивировать стажировку
Work performed|Выполненная работа
Actual internship duration|Фактическая длительность стажировки
Move to archive|Перенести в архив
Internship dates|Даты стажировки
No ratings yet.|Оценок пока нет.
Average rating|Средняя оценка
Ratings: {0}|Оценок: {0}
Rating from 1 to 5|Оценка от 1 до 5
e.g. 4.5|например, 4,5
Save rating|Сохранить оценку
Rating saved|Оценка сохранена
No archived interns yet.|В архиве пока нет стажёров.
Student archived|Студент перенесён в архив
Student deleted|Запись студента удалена
Student rated|Выставлена оценка стажёру
Permanently delete {0}?|Удалить запись «{0}» навсегда?
Enter the work performed and the actual internship duration.|Укажите выполненную работу и фактическую длительность стажировки.
Close the active placement before archiving this student.|Закройте активную стажировку перед переносом студента в архив.
This student is already archived.|Этот студент уже в архиве.
Students with placement history must be archived.|Студентов с историей назначений можно перенести в архив.
Enter a rating from 1 to 5 with up to two decimal places.|Введите оценку от 1 до 5 с точностью до двух знаков после запятой.
Archived student not found.|Стажёр в архиве не найден.
Internship calendar|Календарь стажировок
Change history|История изменений
Assign an intern|Назначение стажёра
Assign intern|Назначить стажёра
Student|Студент
Start date|Дата начала
End date|Дата окончания
Reminders|Напоминания
Calendar month|Месяц календаря
Latest 200 events|Последние 200 событий
Date and time|Дата и время
Staff member|Сотрудник
Details|Подробности
Total places|Всего мест
Select a student|Выберите студента
Select a position|Выберите вакансию
Internship starts: {0} · {1}|Начало стажировки: {0} · {1}
Internship ends: {0} · {1}|Окончание стажировки: {0} · {1}
End date passed: {0} · {1}|Стажировка просрочена: {0} · {1}
Internship reminders: {0}|Напоминаний о стажировках: {0}
No upcoming reminders.|Нет предстоящих напоминаний.
No placements this month.|В этом месяце нет стажировок.
Completed|Завершена
Cancelled|Отменена
Complete placement|Завершить стажировку
Cancel placement|Отменить стажировку
Complete this placement?|Завершить эту стажировку?
Cancel this placement?|Отменить эту стажировку?
Placement created|Стажировка назначена
Placement completed|Стажировка завершена
Placement cancelled|Стажировка отменена
Student created|Студент добавлен
Student updated|Данные студента обновлены
Partner created|Партнёр добавлен
Partner updated|Данные партнёра обновлены
Partner deleted|Партнёр удалён
Position created|Вакансия добавлена
Position updated|Вакансия обновлена
Position deleted|Вакансия удалена
Excel import|Импорт из Excel
Browser data import|Импорт данных браузера
No changes yet.|Событий пока нет.
Initial setup|Первоначальная настройка
Sign in|Вход в систему
Password changed|Смена пароля
Account created|Создание аккаунта
Account enabled|Включение аккаунта
Account disabled|Отключение аккаунта
Enter valid start and end dates.|Укажите корректные даты начала и окончания.
Select a student and a position.|Выберите студента и вакансию.
Student or position not found.|Студент или вакансия не найдены.
This student already has an active placement.|У студента уже есть активная стажировка.
This position has no available places.|На этой вакансии нет свободных мест.
This placement is already closed.|Эта стажировка уже закрыта.
Close the active placements before deleting this record.|Перед удалением записи закройте активные стажировки.
Total places cannot be below the number of active placements.|Всего мест должно быть не меньше, чем активных стажировок.`.split("\n")) {
  const [key, value] = row.split("|");
  UI_TRANSLATIONS.ru[key] = value;
}

// Translate the remaining interface copy without overriding the established locales.
function addInterfaceRows(codes, rows) {
  for (const row of rows.split("\n")) {
    const [key, ...values] = row.split("|");
    codes.forEach((code, index) => { UI_TRANSLATIONS[code][key] = values[index]; });
  }
}
addInterfaceRows(placementCodes.filter(code => code !== "ru"), `Internship archive|Praktikumsarchiv|Архів стажерів|Αρχείο πρακτικής|Archives des stages|Archivo de prácticas|Archivio tirocini|Archiwum staży|أرشيف التدريب|Staj arşivi|Архив на стажовете|Arhiva stagiilor|实习档案
Internship calendar|Praktikumskalender|Календар стажувань|Ημερολόγιο πρακτικής|Calendrier des stages|Calendario de prácticas|Calendario tirocini|Kalendarz staży|تقويم التدريب|Staj takvimi|Календар на стажовете|Calendarul stagiilor|实习日历
Change history|Änderungsverlauf|Історія змін|Ιστορικό αλλαγών|Historique des modifications|Historial de cambios|Cronologia modifiche|Historia zmian|سجل التغييرات|Değişiklik geçmişi|История на промените|Istoricul modificărilor|变更记录
Assign intern|Praktikant zuweisen|Призначити стажера|Ανάθεση ασκουμένου|Affecter un stagiaire|Asignar a un becario|Assegna tirocinante|Przydziel stażystę|تعيين متدرب|Stajyer ata|Назначи стажант|Alocă un stagiar|分配实习生
Student|Studierender|Студент|Σπουδαστής|Étudiant|Estudiante|Studente|Student|طالب|Öğrenci|Студент|Student|学生
Start date|Startdatum|Дата початку|Ημερομηνία έναρξης|Date de début|Fecha de inicio|Data di inizio|Data rozpoczęcia|تاريخ البدء|Başlangıç tarihi|Начална дата|Data de început|开始日期
End date|Enddatum|Дата завершення|Ημερομηνία λήξης|Date de fin|Fecha de fin|Data di fine|Data zakończenia|تاريخ الانتهاء|Bitiş tarihi|Крайна дата|Data de încheiere|结束日期
Reminders|Erinnerungen|Нагадування|Υπενθυμίσεις|Rappels|Recordatorios|Promemoria|Przypomnienia|التذكيرات|Hatırlatmalar|Напомняния|Mementouri|提醒
Calendar month|Kalendermonat|Місяць календаря|Μήνας ημερολογίου|Mois du calendrier|Mes del calendario|Mese del calendario|Miesiąc kalendarza|شهر التقويم|Takvim ayı|Месец от календара|Luna calendaristică|日历月份
Latest 200 events|Letzte 200 Ereignisse|Останні 200 подій|Τελευταία 200 συμβάντα|200 derniers événements|Últimos 200 eventos|Ultimi 200 eventi|Ostatnie 200 zdarzeń|آخر 200 حدث|Son 200 olay|Последните 200 събития|Ultimele 200 de evenimente|最近 200 条记录
Date and time|Datum und Uhrzeit|Дата й час|Ημερομηνία και ώρα|Date et heure|Fecha y hora|Data e ora|Data i godzina|التاريخ والوقت|Tarih ve saat|Дата и час|Data și ora|日期和时间
Staff member|Mitarbeiter|Працівник|Μέλος προσωπικού|Membre du personnel|Empleado|Membro del personale|Pracownik|الموظف|Personel|Служител|Membru al personalului|员工
Details|Details|Подробиці|Λεπτομέρειες|Détails|Detalles|Dettagli|Szczegóły|التفاصيل|Ayrıntılar|Подробности|Detalii|详情
Select a student|Studierenden auswählen|Виберіть студента|Επιλέξτε σπουδαστή|Sélectionner un étudiant|Selecciona un estudiante|Seleziona uno studente|Wybierz studenta|اختر طالبًا|Öğrenci seç|Избери студент|Alege un student|选择学生
Select a position|Stelle auswählen|Виберіть вакансію|Επιλέξτε θέση|Sélectionner un poste|Selecciona un puesto|Seleziona una posizione|Wybierz stanowisko|اختر وظيفة|Pozisyon seç|Избери позиция|Alege un post|选择岗位
No upcoming reminders.|Keine anstehenden Erinnerungen.|Немає майбутніх нагадувань.|Δεν υπάρχουν προσεχείς υπενθυμίσεις.|Aucun rappel à venir.|No hay recordatorios próximos.|Nessun promemoria in programma.|Brak nadchodzących przypomnień.|لا توجد تذكيرات قادمة.|Yaklaşan hatırlatma yok.|Няма предстоящи напомняния.|Nu există mementouri viitoare.|暂无即将到期的提醒。
No placements this month.|Keine Praktika in diesem Monat.|Цього місяця немає стажувань.|Δεν υπάρχουν πρακτικές αυτόν τον μήνα.|Aucun stage ce mois-ci.|No hay prácticas este mes.|Nessun tirocinio questo mese.|Brak staży w tym miesiącu.|لا توجد تدريبات هذا الشهر.|Bu ay staj yok.|Няма стажове този месец.|Nu sunt stagii luna aceasta.|本月暂无实习。
Completed|Abgeschlossen|Завершено|Ολοκληρωμένη|Terminé|Completada|Completato|Zakończony|مكتمل|Tamamlandı|Завършен|Finalizat|已完成
Cancelled|Abgebrochen|Скасовано|Ακυρωμένη|Annulé|Cancelada|Annullato|Anulowany|ملغى|İptal edildi|Отменен|Anulat|已取消
Complete placement|Praktikum abschließen|Завершити стажування|Ολοκλήρωση πρακτικής|Terminer le stage|Completar las prácticas|Completa il tirocinio|Zakończ staż|إنهاء التدريب|Stajı tamamla|Завърши стажа|Finalizează stagiul|完成实习
Cancel placement|Praktikum abbrechen|Скасувати стажування|Ακύρωση πρακτικής|Annuler le stage|Cancelar las prácticas|Annulla il tirocinio|Anuluj staż|إلغاء التدريب|Stajı iptal et|Отмени стажа|Anulează stagiul|取消实习
Archive internship|Praktikum archivieren|Архівувати стажування|Αρχειοθέτηση πρακτικής|Archiver le stage|Archivar las prácticas|Archivia il tirocinio|Archiwizuj staż|أرشفة التدريب|Stajı arşivle|Архивирай стажа|Arhivează stagiul|归档实习
Work performed|Ausgeführte Tätigkeiten|Виконана робота|Εργασίες που εκτελέστηκαν|Travail effectué|Trabajo realizado|Attività svolte|Wykonana praca|العمل المنجز|Yapılan işler|Извършена работа|Activități desfășurate|完成的工作
Actual internship duration|Tatsächliche Praktikumsdauer|Фактична тривалість стажування|Πραγματική διάρκεια πρακτικής|Durée réelle du stage|Duración real de las prácticas|Durata effettiva del tirocinio|Rzeczywisty czas trwania stażu|مدة التدريب الفعلية|Fiilî staj süresi|Действителна продължителност на стажа|Durata reală a stagiului|实际实习时长
Move to archive|Ins Archiv verschieben|Перенести до архіву|Μεταφορά στο αρχείο|Déplacer dans les archives|Mover al archivo|Sposta in archivio|Przenieś do archiwum|نقل إلى الأرشيف|Arşive taşı|Премести в архива|Mută în arhivă|移至档案
Internship details|Praktikumsdetails|Відомості про стажування|Στοιχεία πρακτικής|Détails du stage|Detalles de las prácticas|Dettagli del tirocinio|Szczegóły stażu|تفاصيل التدريب|Staj ayrıntıları|Подробности за стажа|Detalii despre stagiu|实习详情
Internship dates|Praktikumstermine|Дати стажування|Ημερομηνίες πρακτικής|Dates du stage|Fechas de las prácticas|Date del tirocinio|Terminy stażu|تواريخ التدريب|Staj tarihleri|Дати на стажа|Datele stagiului|实习日期
Add rating and review|Bewertung und Kommentar hinzufügen|Додати оцінку й відгук|Προσθήκη βαθμολογίας και σχολίου|Ajouter une note et un avis|Añadir calificación y comentario|Aggiungi valutazione e commento|Dodaj ocenę i opinię|إضافة تقييم ورأي|Puan ve yorum ekle|Добави оценка и отзив|Adaugă o notă și o opinie|添加评分和评价
Personal review (optional)|Persönlicher Kommentar (optional)|Особистий відгук (необов’язково)|Προσωπικό σχόλιο (προαιρετικό)|Avis personnel (facultatif)|Comentario personal (opcional)|Commento personale (facoltativo)|Opinia osobista (opcjonalna)|رأي شخصي (اختياري)|Kişisel yorum (isteğe bağlı)|Личен отзив (по избор)|Opinie personală (opțional)|个人评价（选填）
Save rating and review|Bewertung und Kommentar speichern|Зберегти оцінку й відгук|Αποθήκευση βαθμολογίας και σχολίου|Enregistrer la note et l’avis|Guardar calificación y comentario|Salva valutazione e commento|Zapisz ocenę i opinię|حفظ التقييم والرأي|Puanı ve yorumu kaydet|Запази оценката и отзива|Salvează nota și opinia|保存评分和评价
Average rating|Durchschnittliche Bewertung|Середня оцінка|Μέση βαθμολογία|Note moyenne|Calificación media|Valutazione media|Średnia ocen|متوسط التقييم|Ortalama puan|Средна оценка|Nota medie|平均评分
Rating from 1 to 5|Bewertung von 1 bis 5|Оцінка від 1 до 5|Βαθμολογία από 1 έως 5|Note de 1 à 5|Calificación de 1 a 5|Valutazione da 1 a 5|Ocena od 1 do 5|تقييم من 1 إلى 5|1 ile 5 arasında puan|Оценка от 1 до 5|Notă de la 1 la 5|评分（1 至 5）
e.g. 4.5|z. B. 4,5|наприклад, 4,5|π.χ. 4,5|p. ex. 4,5|p. ej. 4,5|es. 4,5|np. 4,5|مثال: 4.5|ör. 4,5|напр. 4,5|de ex. 4,5|例如 4.5
No ratings yet.|Noch keine Bewertungen.|Оцінок поки немає.|Δεν υπάρχουν ακόμη βαθμολογίες.|Aucune note pour l’instant.|Aún no hay calificaciones.|Ancora nessuna valutazione.|Brak ocen.|لا توجد تقييمات بعد.|Henüz puan yok.|Все още няма оценки.|Nu există încă note.|暂无评分。
No archived interns yet.|Noch keine Praktikanten im Archiv.|В архіві поки немає стажерів.|Δεν υπάρχουν ακόμη ασκούμενοι στο αρχείο.|Aucun stagiaire archivé.|Aún no hay becarios archivados.|Nessun tirocinante archiviato.|Brak stażystów w archiwum.|لا يوجد متدربون في الأرشيف بعد.|Arşivde henüz stajyer yok.|Все още няма стажанти в архива.|Nu sunt încă stagiari în arhivă.|暂无已归档的实习生。
No changes yet.|Noch keine Änderungen.|Змін ще немає.|Δεν υπάρχουν ακόμη αλλαγές.|Aucune modification pour l’instant.|Aún no hay cambios.|Ancora nessuna modifica.|Brak zmian.|لا توجد تغييرات بعد.|Henüz değişiklik yok.|Все още няма промени.|Nu există încă modificări.|暂无变更。
Staff evaluations: {0}|Bewertungen: {0}|Оцінок працівників: {0}|Αξιολογήσεις προσωπικού: {0}|Évaluations du personnel : {0}|Evaluaciones del personal: {0}|Valutazioni del personale: {0}|Oceny pracowników: {0}|تقييمات الموظفين: {0}|Personel değerlendirmeleri: {0}|Оценки от персонала: {0}|Evaluări ale personalului: {0}|员工评价：{0}
Internship starts: {0} · {1}|Praktikumsbeginn: {0} · {1}|Початок стажування: {0} · {1}|Έναρξη πρακτικής: {0} · {1}|Début du stage : {0} · {1}|Inicio de prácticas: {0} · {1}|Inizio tirocinio: {0} · {1}|Początek stażu: {0} · {1}|بدء التدريب: {0} · {1}|Staj başlangıcı: {0} · {1}|Начало на стажа: {0} · {1}|Începutul stagiului: {0} · {1}|实习开始：{0} · {1}
Internship ends: {0} · {1}|Praktikumsende: {0} · {1}|Завершення стажування: {0} · {1}|Λήξη πρακτικής: {0} · {1}|Fin du stage : {0} · {1}|Fin de prácticas: {0} · {1}|Fine tirocinio: {0} · {1}|Koniec stażu: {0} · {1}|انتهاء التدريب: {0} · {1}|Staj bitişi: {0} · {1}|Край на стажа: {0} · {1}|Sfârșitul stagiului: {0} · {1}|实习结束：{0} · {1}
End date passed: {0} · {1}|Enddatum überschritten: {0} · {1}|Дата завершення минула: {0} · {1}|Η ημερομηνία λήξης πέρασε: {0} · {1}|Date de fin dépassée : {0} · {1}|Fecha de fin superada: {0} · {1}|Data di fine superata: {0} · {1}|Minęła data zakończenia: {0} · {1}|تجاوز تاريخ الانتهاء: {0} · {1}|Bitiş tarihi geçti: {0} · {1}|Крайната дата е минала: {0} · {1}|Data de încheiere a trecut: {0} · {1}|已超过结束日期：{0} · {1}
Internship reminders: {0}|Praktikumserinnerungen: {0}|Нагадування про стажування: {0}|Υπενθυμίσεις πρακτικής: {0}|Rappels de stage : {0}|Recordatorios de prácticas: {0}|Promemoria tirocinio: {0}|Przypomnienia o stażach: {0}|تذكيرات التدريب: {0}|Staj hatırlatmaları: {0}|Напомняния за стажове: {0}|Mementouri pentru stagii: {0}|实习提醒：{0}
Cancel|Abbrechen|Скасувати|Ακύρωση|Annuler|Cancelar|Annulla|Anuluj|إلغاء|İptal|Отказ|Anulează|取消
Placement created|Praktikum zugewiesen|Стажування призначено|Η πρακτική ανατέθηκε|Stage attribué|Prácticas asignadas|Tirocinio assegnato|Staż przydzielony|تم تعيين التدريب|Staj atandı|Стажът е назначен|Stagiu alocat|已分配实习
Placement completed|Praktikum abgeschlossen|Стажування завершено|Η πρακτική ολοκληρώθηκε|Stage terminé|Prácticas completadas|Tirocinio completato|Staż zakończony|اكتمل التدريب|Staj tamamlandı|Стажът е завършен|Stagiu finalizat|实习已完成
Placement cancelled|Praktikum abgebrochen|Стажування скасовано|Η πρακτική ακυρώθηκε|Stage annulé|Prácticas canceladas|Tirocinio annullato|Staż anulowany|أُلغي التدريب|Staj iptal edildi|Стажът е отменен|Stagiu anulat|实习已取消
Complete this placement?|Dieses Praktikum abschließen?|Завершити це стажування?|Να ολοκληρωθεί αυτή η πρακτική;|Terminer ce stage ?|¿Completar estas prácticas?|Completare questo tirocinio?|Zakończyć ten staż?|هل تريد إنهاء هذا التدريب؟|Bu staj tamamlansın mı?|Да се завърши ли този стаж?|Finalizezi acest stagiu?|完成这项实习？
Cancel this placement?|Dieses Praktikum abbrechen?|Скасувати це стажування?|Να ακυρωθεί αυτή η πρακτική;|Annuler ce stage ?|¿Cancelar estas prácticas?|Annullare questo tirocinio?|Anulować ten staż?|هل تريد إلغاء هذا التدريب؟|Bu staj iptal edilsin mi?|Да се отмени ли този стаж?|Anulezi acest stagiu?|取消这项实习？
Student archived|Studierender archiviert|Студента перенесено до архіву|Ο σπουδαστής αρχειοθετήθηκε|Étudiant archivé|Estudiante archivado|Studente archiviato|Student przeniesiony do archiwum|تمت أرشفة الطالب|Öğrenci arşivlendi|Студентът е архивиран|Student arhivat|学生已归档
Student deleted|Studierender gelöscht|Студента видалено|Ο σπουδαστής διαγράφηκε|Étudiant supprimé|Estudiante eliminado|Studente eliminato|Student usunięty|تم حذف الطالب|Öğrenci silindi|Студентът е изтрит|Student șters|学生已删除
Student rated|Studierender bewertet|Студента оцінено|Ο σπουδαστής αξιολογήθηκε|Étudiant évalué|Estudiante evaluado|Studente valutato|Student oceniony|تم تقييم الطالب|Öğrenci puanlandı|Студентът е оценен|Student evaluat|学生已获评价
Rating saved|Bewertung gespeichert|Оцінку збережено|Η βαθμολογία αποθηκεύτηκε|Note enregistrée|Calificación guardada|Valutazione salvata|Ocena zapisana|تم حفظ التقييم|Puan kaydedildi|Оценката е запазена|Notă salvată|评分已保存
Permanently delete {0}?|{0} dauerhaft löschen?|Видалити «{0}» назавжди?|Να διαγραφεί οριστικά η εγγραφή «{0}»;|Supprimer définitivement « {0} » ?|¿Eliminar «{0}» definitivamente?|Eliminare «{0}» definitivamente?|Trwale usunąć „{0}”?|هل تريد حذف «{0}» نهائيًا؟|«{0}» kalıcı olarak silinsin mi?|Да се изтрие ли „{0}“ окончателно?|Ștergi definitiv „{0}”?|永久删除“{0}”？
Student created|Studierender hinzugefügt|Студента додано|Ο σπουδαστής προστέθηκε|Étudiant ajouté|Estudiante añadido|Studente aggiunto|Student dodany|تمت إضافة الطالب|Öğrenci eklendi|Студентът е добавен|Student adăugat|已添加学生
Student updated|Studierendendaten aktualisiert|Дані студента оновлено|Τα στοιχεία σπουδαστή ενημερώθηκαν|Étudiant mis à jour|Estudiante actualizado|Studente aggiornato|Dane studenta zaktualizowane|تم تحديث بيانات الطالب|Öğrenci güncellendi|Студентът е обновен|Student actualizat|已更新学生
Partner created|Partner hinzugefügt|Партнера додано|Ο συνεργάτης προστέθηκε|Partenaire ajouté|Socio añadido|Partner aggiunto|Partner dodany|تمت إضافة الشريك|Ortak eklendi|Партньорът е добавен|Partener adăugat|已添加合作伙伴
Partner updated|Partner aktualisiert|Партнера оновлено|Ο συνεργάτης ενημερώθηκε|Partenaire mis à jour|Socio actualizado|Partner aggiornato|Partner zaktualizowany|تم تحديث الشريك|Ortak güncellendi|Партньорът е обновен|Partener actualizat|已更新合作伙伴
Partner deleted|Partner gelöscht|Партнера видалено|Ο συνεργάτης διαγράφηκε|Partenaire supprimé|Socio eliminado|Partner eliminato|Partner usunięty|تم حذف الشريك|Ortak silindi|Партньорът е изтрит|Partener șters|已删除合作伙伴
Position created|Stelle hinzugefügt|Вакансію додано|Η θέση προστέθηκε|Poste ajouté|Puesto añadido|Posizione aggiunta|Stanowisko dodane|تمت إضافة الوظيفة|Pozisyon eklendi|Позицията е добавена|Post adăugat|已添加岗位
Position updated|Stelle aktualisiert|Вакансію оновлено|Η θέση ενημερώθηκε|Poste mis à jour|Puesto actualizado|Posizione aggiornata|Stanowisko zaktualizowane|تم تحديث الوظيفة|Pozisyon güncellendi|Позицията е обновена|Post actualizat|已更新岗位
Position deleted|Stelle gelöscht|Вакансію видалено|Η θέση διαγράφηκε|Poste supprimé|Puesto eliminado|Posizione eliminata|Stanowisko usunięte|تم حذف الوظيفة|Pozisyon silindi|Позицията е изтрита|Post șters|已删除岗位
Excel import|Excel-Import|Імпорт з Excel|Εισαγωγή Excel|Import Excel|Importación de Excel|Importazione Excel|Import z Excela|استيراد Excel|Excel içe aktarma|Импорт от Excel|Import din Excel|Excel 导入
Browser data import|Import von Browserdaten|Імпорт даних браузера|Εισαγωγή δεδομένων περιηγητή|Import des données du navigateur|Importación de datos del navegador|Importazione dati del browser|Import danych przeglądarki|استيراد بيانات المتصفح|Tarayıcı verilerini içe aktarma|Импорт на данни от браузъра|Import de date din browser|浏览器数据导入
Initial setup|Ersteinrichtung|Початкове налаштування|Αρχική ρύθμιση|Configuration initiale|Configuración inicial|Configurazione iniziale|Konfiguracja początkowa|الإعداد الأولي|İlk kurulum|Първоначална настройка|Configurare inițială|初始设置
Password changed|Passwort geändert|Пароль змінено|Ο κωδικός άλλαξε|Mot de passe modifié|Contraseña cambiada|Password modificata|Hasło zmienione|تم تغيير كلمة المرور|Parola değiştirildi|Паролата е сменена|Parolă schimbată|密码已修改
Account created|Konto erstellt|Обліковий запис створено|Ο λογαριασμός δημιουργήθηκε|Compte créé|Cuenta creada|Account creato|Konto utworzone|تم إنشاء الحساب|Hesap oluşturuldu|Създаден профил|Cont creat|账户已创建
Account enabled|Konto aktiviert|Обліковий запис увімкнено|Ο λογαριασμός ενεργοποιήθηκε|Compte activé|Cuenta habilitada|Account attivato|Konto włączone|تم تفعيل الحساب|Hesap etkinleştirildi|Профилът е активиран|Cont activat|账户已启用
Account disabled|Konto deaktiviert|Обліковий запис вимкнено|Ο λογαριασμός απενεργοποιήθηκε|Compte désactivé|Cuenta deshabilitada|Account disattivato|Konto wyłączone|تم تعطيل الحساب|Hesap devre dışı bırakıldı|Профилът е деактивиран|Cont dezactivat|账户已停用
Enter valid start and end dates.|Gültige Start- und Enddaten eingeben.|Укажіть коректні дати початку й завершення.|Εισαγάγετε έγκυρες ημερομηνίες έναρξης και λήξης.|Saisissez des dates de début et de fin valides.|Introduce fechas de inicio y fin válidas.|Inserisci date di inizio e fine valide.|Podaj prawidłowe daty rozpoczęcia i zakończenia.|أدخل تاريخي بدء وانتهاء صالحين.|Geçerli başlangıç ve bitiş tarihleri girin.|Въведете валидни начална и крайна дата.|Introdu date valide de început și de încheiere.|请输入有效的开始和结束日期。
This student already has an active placement.|Dieser Studierende hat bereits ein aktives Praktikum.|У студента вже є активне стажування.|Ο σπουδαστής έχει ήδη ενεργή πρακτική.|Cet étudiant a déjà un stage en cours.|Este estudiante ya tiene prácticas activas.|Questo studente ha già un tirocinio attivo.|Ten student ma już aktywny staż.|لدى هذا الطالب تدريب نشط بالفعل.|Bu öğrencinin zaten etkin bir stajı var.|Студентът вече има активен стаж.|Studentul are deja un stagiu activ.|该学生已有正在进行的实习。
This position has no available places.|Für diese Stelle gibt es keine freien Plätze.|На цій вакансії немає вільних місць.|Δεν υπάρχουν διαθέσιμες θέσεις για αυτή την πρακτική.|Aucune place n’est disponible à ce poste.|Este puesto no tiene plazas disponibles.|Nessun posto disponibile per questa posizione.|Na tym stanowisku nie ma wolnych miejsc.|لا توجد أماكن شاغرة لهذه الوظيفة.|Bu pozisyonda boş kontenjan yok.|Няма свободни места за тази позиция.|Nu există locuri libere pentru acest post.|该岗位暂无可用名额。
We couldn’t complete the request. Check the details and try again.|Die Anfrage konnte nicht abgeschlossen werden. Prüfen Sie die Angaben und versuchen Sie es erneut.|Не вдалося виконати запит. Перевірте дані й повторіть спробу.|Δεν ήταν δυνατή η ολοκλήρωση του αιτήματος. Ελέγξτε τα στοιχεία και δοκιμάστε ξανά.|Impossible de terminer la demande. Vérifiez les informations et réessayez.|No se pudo completar la solicitud. Revisa los datos e inténtalo de nuevo.|Impossibile completare la richiesta. Controlla i dati e riprova.|Nie udało się wykonać żądania. Sprawdź dane i spróbuj ponownie.|تعذر إكمال الطلب. تحقق من البيانات وحاول مجددًا.|İstek tamamlanamadı. Bilgileri kontrol edip yeniden deneyin.|Заявката не бе изпълнена. Проверете данните и опитайте отново.|Cererea nu a putut fi finalizată. Verifică datele și încearcă din nou.|无法完成请求。请检查信息后重试。`);
addInterfaceRows(coreCodes, `+ New Partner|+ Nouveau partenaire|+ Nuevo socio|+ Nuovo partner|+ Dodaj partnera|+ شريك جديد|+ Yeni ortak|+ Нов партньор|+ Partener nou|+ 新合作伙伴
+ New Position|+ Nouveau poste|+ Nuevo puesto|+ Nuova posizione|+ Dodaj stanowisko|+ وظيفة جديدة|+ Yeni pozisyon|+ Нова позиция|+ Post nou|+ 新岗位
12+ characters required|12 caractères minimum|Mínimo de 12 caracteres|Almeno 12 caratteri|Co najmniej 12 znaków|يلزم 12 حرفًا على الأقل|En az 12 karakter gerekli|Поне 12 знака|Minimum 12 caractere|至少 12 个字符
A live overview of internship places across your partner network.|Consultez les places de stage chez vos partenaires en temps réel.|Consulta en tiempo real las plazas de prácticas de tus socios.|Consulta in tempo reale i posti di tirocinio dei partner.|Sprawdzaj na bieżąco miejsca stażowe u partnerów.|اطّلع على أماكن التدريب لدى شركائك لحظة بلحظة.|Ortaklarınızdaki staj kontenjanlarını anlık görün.|Преглед на местата за стаж при партньорите в реално време.|Vezi în timp real locurile de stagiu la parteneri.|实时查看合作伙伴提供的实习名额。
AT A GLANCE|EN BREF|RESUMEN|IN BREVE|W SKRÓCIE|لمحة عامة|GENEL BAKIŞ|НАКРАТКО|PE SCURT|概览
Active role records|Postes enregistrés|Puestos registrados|Posizioni registrate|Zarejestrowane stanowiska|الوظائف المسجلة|Kayıtlı pozisyonlar|Регистрирани позиции|Posturi înregistrate|已登记岗位
Add a new business to your network|Ajoutez une entreprise à votre réseau|Añade una empresa a tu red|Aggiungi un’azienda alla rete|Dodaj firmę do sieci|أضف شركة إلى شبكتك|Ağınıza bir şirket ekleyin|Добавете фирма към мрежата|Adaugă o companie în rețea|将新企业加入合作网络
Add a new partner|Ajouter un partenaire|Añadir un socio|Aggiungi un partner|Dodaj partnera|إضافة شريك|Yeni ortak ekle|Добави партньор|Adaugă un partener|添加合作伙伴
Add a new position|Ajouter un poste|Añadir un puesto|Aggiungi una posizione|Dodaj stanowisko|إضافة وظيفة|Yeni pozisyon ekle|Добави позиция|Adaugă un post|添加岗位
All Job Positions|Tous les postes|Todos los puestos|Tutte le posizioni|Wszystkie stanowiska|جميع الوظائف|Tüm pozisyonlar|Всички позиции|Toate posturile|所有岗位
All Partner Businesses|Toutes les entreprises partenaires|Todas las empresas asociadas|Tutte le aziende partner|Wszystkie firmy partnerskie|جميع الشركات الشريكة|Tüm ortak şirketler|Всички партньорски фирми|Toate companiile partenere|所有合作企业
Application sidebar|Barre latérale|Barra lateral|Barra laterale|Panel boczny|الشريط الجانبي|Kenar çubuğu|Странична лента|Bară laterală|侧边栏
Available places|Places disponibles|Plazas disponibles|Posti disponibili|Dostępne miejsca|الأماكن المتاحة|Boş kontenjan|Свободни места|Locuri disponibile|可用名额
Backup and export|Sauvegarde et export|Copia de seguridad y exportación|Backup ed esportazione|Kopia zapasowa i eksport|النسخ الاحتياطي والتصدير|Yedekleme ve dışa aktarma|Архивиране и експорт|Copie de siguranță și export|备份和导出
Browse all job positions|Consulter tous les postes|Ver todos los puestos|Visualizza tutte le posizioni|Przeglądaj wszystkie stanowiska|تصفح جميع الوظائف|Tüm pozisyonları görüntüle|Преглед на всички позиции|Vezi toate posturile|浏览所有岗位
Build your placement network and keep every opportunity up to date.|Développez votre réseau et tenez les offres à jour.|Amplía tu red y mantén las ofertas actualizadas.|Amplia la rete e mantieni aggiornate le opportunità.|Rozwijaj sieć i aktualizuj oferty.|وسّع شبكتك وحافظ على تحديث الفرص.|Ağınızı büyütün ve fırsatları güncel tutun.|Развивайте мрежата си и обновявайте предложенията.|Dezvoltă rețeaua și actualizează oportunitățile.|拓展实习合作网络并及时更新机会。
Businesses in your network|Entreprises de votre réseau|Empresas de tu red|Aziende della rete|Firmy w sieci|الشركات في شبكتك|Ağınızdaki şirketler|Фирми в мрежата|Companii din rețea|合作网络中的企业
COMPANY NETWORK|RÉSEAU D’ENTREPRISES|RED DE EMPRESAS|RETE AZIENDALE|SIEĆ FIRM|شبكة الشركات|ŞİRKET AĞI|МРЕЖА ОТ ФИРМИ|REȚEA DE COMPANII|企业网络
Change theme|Changer de thème|Cambiar tema|Cambia tema|Zmień motyw|تغيير المظهر|Temayı değiştir|Смени темата|Schimbă tema|切换主题
Close languages|Fermer le choix de langue|Cerrar selector de idioma|Chiudi selezione lingua|Zamknij wybór języka|إغلاق قائمة اللغات|Dil seçimini kapat|Затвори избора на език|Închide selecția limbii|关闭语言菜单
Connect a role to a partner|Associez un poste à un partenaire|Vincula un puesto a un socio|Collega una posizione a un partner|Powiąż stanowisko z partnerem|اربط وظيفة بشريك|Bir pozisyonu ortakla ilişkilendirin|Свържете позиция с партньор|Asociază un post unui partener|将岗位关联到合作伙伴
Connect available internship places to your partners.|Associez les places de stage aux partenaires.|Vincula las plazas de prácticas con tus socios.|Associa i posti di tirocinio ai partner.|Przypisuj miejsca stażowe partnerom.|اربط أماكن التدريب بشركائك.|Staj kontenjanlarını ortaklarla ilişkilendirin.|Свържете свободните места за стаж с партньорите.|Asociază locurile de stagiu cu partenerii.|将可用实习名额关联到合作伙伴。
Create a position|Créer un poste|Crear un puesto|Crea una posizione|Utwórz stanowisko|إنشاء وظيفة|Pozisyon oluştur|Създай позиция|Creează un post|创建岗位
Create staff accounts and disable access when needed. Temporary passwords must be changed on first login.|Créez et désactivez les comptes du personnel. Le mot de passe temporaire doit être changé à la première connexion.|Crea y desactiva cuentas del personal. La contraseña temporal debe cambiarse en el primer acceso.|Crea e disattiva gli account del personale. La password temporanea va cambiata al primo accesso.|Twórz i wyłączaj konta personelu. Hasło tymczasowe trzeba zmienić przy pierwszym logowaniu.|أنشئ حسابات الموظفين وعطّل الوصول عند الحاجة. يجب تغيير كلمة المرور المؤقتة عند أول تسجيل دخول.|Personel hesapları oluşturun ve gerektiğinde erişimi kapatın. Geçici parola ilk girişte değiştirilmelidir.|Създавайте и деактивирайте профили. Временната парола се сменя при първо влизане.|Creează și dezactivează conturi. Parola temporară trebuie schimbată la prima autentificare.|创建员工账户并按需停用。临时密码须在首次登录时修改。
Current password|Mot de passe actuel|Contraseña actual|Password attuale|Obecne hasło|كلمة المرور الحالية|Mevcut parola|Текуща парола|Parola curentă|当前密码
DATA MANAGEMENT|GESTION DES DONNÉES|GESTIÓN DE DATOS|GESTIONE DATI|ZARZĄDZANIE DANYMI|إدارة البيانات|VERİ YÖNETİMİ|УПРАВЛЕНИЕ НА ДАННИ|GESTIONAREA DATELOR|数据管理
Data is stored in the shared SQLite database on the server. Export backups regularly.|Les données sont stockées dans la base SQLite partagée du serveur. Exportez régulièrement une sauvegarde.|Los datos se guardan en la base SQLite compartida del servidor. Exporta copias periódicamente.|I dati sono nella base SQLite condivisa sul server. Esporta regolarmente un backup.|Dane są we wspólnej bazie SQLite na serwerze. Regularnie eksportuj kopie.|تُحفظ البيانات في قاعدة SQLite المشتركة على الخادم. صدّر نسخًا احتياطية بانتظام.|Veriler sunucudaki ortak SQLite veritabanında tutulur. Düzenli olarak yedek alın.|Данните са в общата SQLite база на сървъра. Експортирайте редовно резервни копия.|Datele sunt în baza SQLite comună de pe server. Exportă periodic copii de siguranță.|数据保存在服务器的共享 SQLite 数据库中。请定期导出备份。
Designed for focused work|Conçu pour un travail efficace|Diseñado para concentrarse|Progettato per lavorare con concentrazione|Z myślą o skupionej pracy|مصمم للعمل بتركيز|Odaklı çalışma için tasarlandı|Създаден за съсредоточена работа|Proiectat pentru lucru concentrat|为专注工作而设计
Excel file|Fichier Excel|Archivo de Excel|File Excel|Plik Excel|ملف Excel|Excel dosyası|Файл на Excel|Fișier Excel|Excel 文件
Excel import and export|Import et export Excel|Importación y exportación de Excel|Importazione ed esportazione Excel|Import i eksport Excel|استيراد وتصدير Excel|Excel içe ve dışa aktarma|Импорт и експорт на Excel|Import și export Excel|Excel 导入和导出
Check file|Vérifier le fichier|Comprobar archivo|Verifica file|Sprawdź plik|تحقق من الملف|Dosyayı denetle|Провери файла|Verifică fișierul|检查文件
Download blank template|Télécharger le modèle vierge|Descargar plantilla vacía|Scarica il modello vuoto|Pobierz pusty szablon|تنزيل قالب فارغ|Boş şablonu indir|Изтегли празен шаблон|Descarcă șablonul gol|下载空白模板
Export to Excel|Exporter vers Excel|Exportar a Excel|Esporta in Excel|Eksportuj do Excela|تصدير إلى Excel|Excel’e aktar|Експортирай в Excel|Exportă în Excel|导出到 Excel
Import into site|Importer dans l’application|Importar en la aplicación|Importa nell’applicazione|Importuj do aplikacji|استيراد إلى التطبيق|Uygulamaya aktar|Импортирай в приложението|Importă în aplicație|导入到应用
Record type|Type d’enregistrement|Tipo de registro|Tipo di record|Typ rekordu|نوع السجل|Kayıt türü|Вид запис|Tip de înregistrare|记录类型
Use the first worksheet. Keep the template headers and enter up to 200 rows per import.|Utilisez la première feuille. Conservez les en-têtes du modèle et importez jusqu’à 200 lignes à la fois.|Usa la primera hoja. Conserva los encabezados e importa hasta 200 filas por vez.|Usa il primo foglio. Mantieni le intestazioni e importa fino a 200 righe alla volta.|Użyj pierwszego arkusza. Zachowaj nagłówki i importuj do 200 wierszy naraz.|استخدم الورقة الأولى. احتفظ بعناوين القالب وأدخل حتى 200 صف لكل عملية استيراد.|İlk çalışma sayfasını kullanın. Şablon başlıklarını koruyun ve her içe aktarmada en çok 200 satır girin.|Използвайте първия лист. Запазете заглавията и импортирайте до 200 реда наведнъж.|Folosește prima foaie. Păstrează anteturile și importă cel mult 200 de rânduri odată.|请使用第一个工作表，保留模板表头，每次最多导入 200 行。
Explore Positions ↗|Voir les postes ↗|Ver puestos ↗|Esplora le posizioni ↗|Zobacz stanowiska ↗|استعرض الوظائف ↗|Pozisyonları incele ↗|Разгледай позициите ↗|Vezi posturile ↗|查看岗位 ↗
Explore partner directory|Consulter l’annuaire des partenaires|Consultar directorio de socios|Consulta l’elenco partner|Przeglądaj katalog partnerów|استعرض دليل الشركاء|Ortak rehberini incele|Разгледай указателя на партньорите|Vezi directorul de parteneri|浏览合作伙伴目录
Find partners quickly and open their records for editing.|Trouvez rapidement les partenaires et modifiez leur fiche.|Encuentra socios rápidamente y abre sus fichas para editarlas.|Trova i partner e apri le loro schede per modificarle.|Szybko wyszukuj partnerów i otwieraj ich dane do edycji.|اعثر على الشركاء بسرعة وافتح سجلاتهم للتعديل.|Ortakları bulup kayıtlarını düzenlemek için açın.|Намерете партньорите и редактирайте записите им.|Găsește rapid partenerii și deschide fișele pentru editare.|快速查找合作伙伴并打开记录进行编辑。
INSIGHTS & PERFORMANCE|ANALYSE ET PERFORMANCE|ANÁLISIS Y RENDIMIENTO|ANALISI E PRESTAZIONI|ANALIZA I WYNIKI|التحليلات والأداء|ANALİZ VE PERFORMANS|АНАЛИЗ И РЕЗУЛТАТИ|ANALIZĂ ȘI PERFORMANȚĂ|分析与表现
Job Position|Poste|Puesto|Posizione|Stanowisko|الوظيفة|Pozisyon|Позиция|Post|岗位
Job positions|Postes|Puestos|Posizioni|Stanowiska|الوظائف|Pozisyonlar|Позиции|Posturi|岗位
Keep things moving|Tâches à effectuer|Gestion de tareas|Gestione delle attività|Zarządzanie zadaniami|إدارة المهام|Görev yönetimi|Управление на задачи|Gestionarea sarcinilor|任务管理
Keep your contacts and organisations organised.|Gérez vos contacts et organisations.|Organiza tus contactos y organizaciones.|Organizza contatti ed enti.|Porządkuj kontakty i organizacje.|نظّم جهات اتصالك ومؤسساتك.|Kişi ve kuruluşları düzenleyin.|Организирайте контактите и организациите си.|Organizează contactele și organizațiile.|整理联系人和机构。
Live snapshot|Aperçu en direct|Vista en tiempo real|Panoramica in tempo reale|Podgląd na żywo|نظرة مباشرة|Anlık görünüm|Преглед в реално време|Imagine în timp real|实时概况
Main navigation|Navigation principale|Navegación principal|Navigazione principale|Nawigacja główna|التنقل الرئيسي|Ana gezinme|Основна навигация|Navigare principală|主导航
NETWORK COMPOSITION|COMPOSITION DU RÉSEAU|COMPOSICIÓN DE LA RED|COMPOSIZIONE DELLA RETE|STRUKTURA SIECI|تركيبة الشبكة|AĞ DAĞILIMI|СЪСТАВ НА МРЕЖАТА|STRUCTURA REȚELEI|网络构成
NETWORK HEALTH|ÉTAT DU RÉSEAU|ESTADO DE LA RED|STATO DELLA RETE|STAN SIECI|حالة الشبكة|AĞ DURUMU|СЪСТОЯНИЕ НА МРЕЖАТА|STAREA REȚELEI|网络状态
New password (12+ chars)|Nouveau mot de passe (12 caractères minimum)|Nueva contraseña (mín. 12 caracteres)|Nuova password (almeno 12 caratteri)|Nowe hasło (min. 12 znaków)|كلمة مرور جديدة (12 حرفًا على الأقل)|Yeni parola (en az 12 karakter)|Нова парола (поне 12 знака)|Parolă nouă (min. 12 caractere)|新密码（至少 12 个字符）
OPPORTUNITY MANAGEMENT|GESTION DES OFFRES|GESTIÓN DE OFERTAS|GESTIONE OPPORTUNITÀ|ZARZĄDZANIE OFERTAMI|إدارة الفرص|FIRSAT YÖNETİMİ|УПРАВЛЕНИЕ НА ПРЕДЛОЖЕНИЯ|GESTIONAREA OPORTUNITĂȚILOR|机会管理
PARTNER DETAILS|FICHE PARTENAIRE|DATOS DEL SOCIO|DETTAGLI PARTNER|DANE PARTNERA|بيانات الشريك|ORTAK BİLGİLERİ|ДАННИ ЗА ПАРТНЬОРА|DETALII PARTENER|合作伙伴详情
PARTNER DIRECTORY|ANNUAIRE DES PARTENAIRES|DIRECTORIO DE SOCIOS|ELENCO PARTNER|KATALOG PARTNERÓW|دليل الشركاء|ORTAK REHBERİ|УКАЗАТЕЛ НА ПАРТНЬОРИТЕ|DIRECTOR DE PARTENERI|合作伙伴目录
PLACEMENT AVAILABILITY|PLACES DE STAGE DISPONIBLES|DISPONIBILIDAD DE PRÁCTICAS|DISPONIBILITÀ TIROCINI|DOSTĘPNOŚĆ STAŻY|أماكن التدريب المتاحة|STAJ KONTENJANLARI|НАЛИЧНИ МЕСТА ЗА СТАЖ|LOCURI DE STAGIU DISPONIBILE|实习名额
PLACEMENT MANAGER|GESTION DES STAGES|GESTIÓN DE PRÁCTICAS|GESTIONE TIROCINI|ZARZĄDZANIE STAŻAMI|إدارة التدريب|STAJ YÖNETİMİ|УПРАВЛЕНИЕ НА СТАЖОВЕ|GESTIONAREA STAGIILOR|实习管理
POSITION DETAILS|FICHE DU POSTE|DATOS DEL PUESTO|DETTAGLI POSIZIONE|DANE STANOWISKA|بيانات الوظيفة|POZİSYON BİLGİLERİ|ДАННИ ЗА ПОЗИЦИЯТА|DETALII POST|岗位详情
Partners by sector|Partenaires par secteur|Socios por sector|Partner per settore|Partnerzy według branży|الشركاء حسب القطاع|Sektöre göre ortaklar|Партньори по сектори|Parteneri după sector|按行业划分的合作伙伴
Placement Manager|Gestion des stages|Gestión de prácticas|Gestione tirocini|Zarządzanie stażami|إدارة التدريب|Staj yönetimi|Управление на стажове|Gestionarea stagiilor|实习管理
QUICK ACTIONS|ACTIONS RAPIDES|ACCIONES RÁPIDAS|AZIONI RAPIDE|SZYBKIE DZIAŁANIA|إجراءات سريعة|HIZLI İŞLEMLER|БЪРЗИ ДЕЙСТВИЯ|ACȚIUNI RAPIDE|快捷操作
RECENT OPPORTUNITIES|OFFRES RÉCENTES|OFERTAS RECIENTES|OPPORTUNITÀ RECENTI|OSTATNIE OFERTY|أحدث الفرص|SON FIRSATLAR|СКОРОШНИ ПРЕДЛОЖЕНИЯ|OPORTUNITĂȚI RECENTE|近期机会
RECENTLY REGISTERED|AJOUTÉS RÉCEMMENT|REGISTRADOS RECIENTEMENTE|AGGIUNTI DI RECENTE|OSTATNIO DODANE|أضيفت مؤخرًا|SON EKLENENLER|НАСKОРО ДОБАВЕНИ|ADĂUGATE RECENT|最近添加
ROLE DIRECTORY|RÉPERTOIRE DES POSTES|DIRECTORIO DE PUESTOS|ELENCO POSIZIONI|KATALOG STANOWISK|دليل الوظائف|POZİSYON REHBERİ|УКАЗАТЕЛ НА ПОЗИЦИИТЕ|DIRECTOR DE POSTURI|岗位目录
Register a partner|Ajouter un partenaire|Registrar un socio|Registra un partner|Zarejestruj partnera|تسجيل شريك|Ortak kaydet|Регистрирай партньор|Înregistrează un partener|登记合作伙伴
Registered partners|Partenaires enregistrés|Socios registrados|Partner registrati|Zarejestrowani partnerzy|الشركاء المسجلون|Kayıtlı ortaklar|Регистрирани партньори|Parteneri înregistrați|已登记合作伙伴
Review every role and the partner who offers it.|Consultez chaque poste et le partenaire qui le propose.|Revisa cada puesto y qué socio lo ofrece.|Consulta tutte le posizioni e i partner che le offrono.|Sprawdzaj stanowiska i oferujących je partnerów.|استعرض كل وظيفة والشريك الذي يقدمها.|Pozisyonları ve bunları sunan ortakları inceleyin.|Вижте позициите и партньорите, които ги предлагат.|Vezi posturile și partenerii care le oferă.|查看各岗位及其提供方。
SHARED DATABASE|BASE DE DONNÉES PARTAGÉE|BASE DE DATOS COMPARTIDA|DATABASE CONDIVISO|WSPÓLNA BAZA DANYCH|قاعدة بيانات مشتركة|ORTAK VERİTABANI|ОБЩА БАЗА ДАННИ|BAZĂ DE DATE COMUNĂ|共享数据库
SQLite · Central server · Live records|SQLite · Serveur central · Données à jour|SQLite · Servidor central · Datos actualizados|SQLite · Server centrale · Dati aggiornati|SQLite · Serwer centralny · Aktualne dane|SQLite · خادم مركزي · سجلات محدثة|SQLite · Merkezi sunucu · Güncel kayıtlar|SQLite · Централен сървър · Актуални записи|SQLite · Server central · Date actualizate|SQLite · 中央服务器 · 实时数据
Save new password|Enregistrer le nouveau mot de passe|Guardar nueva contraseña|Salva la nuova password|Zapisz nowe hasło|حفظ كلمة المرور الجديدة|Yeni parolayı kaydet|Запази новата парола|Salvează noua parolă|保存新密码
Search by business, sector, city, contact...|Rechercher par entreprise, secteur, ville ou contact…|Buscar por empresa, sector, ciudad o contacto…|Cerca per azienda, settore, città o contatto…|Szukaj według firmy, branży, miasta lub kontaktu…|البحث بالشركة أو القطاع أو المدينة أو جهة الاتصال…|Şirket, sektör, şehir veya kişiye göre ara…|Търси по фирма, сектор, град или контакт…|Caută după companie, sector, oraș sau contact…|按企业、行业、城市或联系人搜索…
Search by title or business...|Rechercher par poste ou entreprise…|Buscar por puesto o empresa…|Cerca per titolo o azienda…|Szukaj według stanowiska lub firmy…|البحث بالمسمى أو الشركة…|Unvan veya şirkete göre ara…|Търси по длъжност или фирма…|Caută după titlu sau companie…|按岗位名称或企业搜索…
Search companies or job positions...|Rechercher une entreprise ou un poste…|Buscar empresas o puestos…|Cerca aziende o posizioni…|Szukaj firm lub stanowisk…|البحث عن شركات أو وظائف…|Şirket veya pozisyon ara…|Търси фирми или позиции…|Caută companii sau posturi…|搜索企业或岗位…
Search languages|Rechercher une langue|Buscar idiomas|Cerca lingue|Szukaj języków|البحث عن اللغات|Dil ara|Търси езици|Caută limbi|搜索语言
Search openings|Rechercher des places|Buscar plazas|Cerca posti|Szukaj wolnych miejsc|البحث عن أماكن شاغرة|Boş yer ara|Търси свободни места|Caută locuri disponibile|搜索空缺名额
Search partners|Rechercher des partenaires|Buscar socios|Cerca partner|Szukaj partnerów|البحث عن شركاء|Ortak ara|Търси партньори|Caută parteneri|搜索合作伙伴
Search positions|Rechercher des postes|Buscar puestos|Cerca posizioni|Szukaj stanowisk|البحث عن وظائف|Pozisyon ara|Търси позиции|Caută posturi|搜索岗位
See the distribution of your partner network and open roles.|Consultez la répartition des partenaires et des postes ouverts.|Consulta la distribución de socios y puestos abiertos.|Consulta la distribuzione di partner e posizioni aperte.|Sprawdź strukturę partnerów i otwartych stanowisk.|اطّلع على توزيع الشركاء والوظائف المفتوحة.|Ortak ağınızın ve açık pozisyonların dağılımını görün.|Вижте разпределението на партньорите и свободните позиции.|Vezi distribuția partenerilor și a posturilor deschise.|查看合作网络及空缺岗位的分布。
Select a card to view its full table ↗|Sélectionnez une carte pour ouvrir son tableau ↗|Selecciona una tarjeta para ver su tabla ↗|Seleziona una scheda per aprire la tabella ↗|Wybierz kartę, aby otworzyć tabelę ↗|اختر بطاقة لعرض جدولها ↗|Tablosunu görüntülemek için bir kart seçin ↗|Изберете карта, за да отворите таблицата ↗|Selectează un card pentru a deschide tabelul ↗|选择卡片查看完整表格 ↗
Staff sign in →|Connexion du personnel →|Acceso del personal →|Accesso del personale →|Logowanie personelu →|دخول الموظفين →|Personel girişi →|Вход за служители →|Autentificare personal →|员工登录 →
Temporary password (12+ chars)|Mot de passe temporaire (12 caractères minimum)|Contraseña temporal (mín. 12 caracteres)|Password temporanea (almeno 12 caratteri)|Hasło tymczasowe (min. 12 znaków)|كلمة مرور مؤقتة (12 حرفًا على الأقل)|Geçici parola (en az 12 karakter)|Временна парола (поне 12 знака)|Parolă temporară (min. 12 caractere)|临时密码（至少 12 个字符）
Unallocated internship places|Places de stage non attribuées|Plazas de prácticas sin asignar|Posti di tirocinio non assegnati|Nieprzydzielone miejsca stażowe|أماكن تدريب غير مخصصة|Atanmamış staj kontenjanları|Неразпределени места за стаж|Locuri de stagiu nealocate|未分配的实习名额
View available places|Voir les places disponibles|Ver plazas disponibles|Vedi posti disponibili|Zobacz dostępne miejsca|عرض الأماكن المتاحة|Boş kontenjanı görüntüle|Виж свободните места|Vezi locurile disponibile|查看可用名额
View directory ↗|Voir l’annuaire ↗|Ver directorio ↗|Mostra elenco ↗|Pokaż katalog ↗|عرض الدليل ↗|Rehberi görüntüle ↗|Виж указателя ↗|Vezi directorul ↗|查看目录 ↗
← Dashboard|← Tableau de bord|← Panel de control|← Pannello di controllo|← Panel główny|← لوحة التحكم|← Kontrol paneli|← Табло|← Panou de control|← 仪表板
↑ Import previous browser data|↑ Importer les anciennes données du navigateur|↑ Importar datos anteriores del navegador|↑ Importa i dati precedenti del browser|↑ Importuj poprzednie dane przeglądarki|↑ استيراد بيانات المتصفح السابقة|↑ Önceki tarayıcı verilerini içe aktar|↑ Импортирай предишни данни от браузъра|↑ Importă datele vechi din browser|↑ 导入之前的浏览器数据
↓ Export partners and positions JSON|↓ Exporter les partenaires et postes en JSON|↓ Exportar socios y puestos en JSON|↓ Esporta partner e posizioni in JSON|↓ Eksportuj partnerów i stanowiska do JSON|↓ تصدير الشركاء والوظائف بصيغة JSON|↓ Ortak ve pozisyonları JSON olarak aktar|↓ Експортирай партньори и позиции в JSON|↓ Exportă partenerii și posturile în JSON|↓ 将合作伙伴和岗位导出为 JSON
↓ Partners CSV|↓ Partenaires CSV|↓ Socios CSV|↓ Partner CSV|↓ Partnerzy CSV|↓ الشركاء CSV|↓ Ortaklar CSV|↓ Партньори CSV|↓ Parteneri CSV|↓ 合作伙伴 CSV
↓ Positions CSV|↓ Postes CSV|↓ Puestos CSV|↓ Posizioni CSV|↓ Stanowiska CSV|↓ الوظائف CSV|↓ Pozisyonlar CSV|↓ Позиции CSV|↓ Posturi CSV|↓ 岗位 CSV
✦ PLACEMENT CONTROL CENTER|✦ GESTION DES STAGES|✦ GESTIÓN DE PRÁCTICAS|✦ GESTIONE TIROCINI|✦ ZARZĄDZANIE STAŻAMI|✦ إدارة التدريب|✦ STAJ YÖNETİMİ|✦ УПРАВЛЕНИЕ НА СТАЖОВЕ|✦ GESTIONAREA STAGIILOR|✦ 实习管理中心
✦ Your figures update automatically when records change.|✦ Les chiffres sont actualisés automatiquement.|✦ Las cifras se actualizan automáticamente.|✦ I dati si aggiornano automaticamente.|✦ Dane aktualizują się automatycznie.|✦ تُحدّث الأرقام تلقائيًا.|✦ Sayılar otomatik güncellenir.|✦ Данните се обновяват автоматично.|✦ Cifrele se actualizează automat.|✦ 记录变更时数据会自动更新。
👁 Visitor mode — public information only · Read-only|👁 Mode visiteur · Données publiques en lecture seule|👁 Modo visitante · Datos públicos de solo lectura|👁 Modalità ospite · Dati pubblici in sola lettura|👁 Tryb gościa · Dane publiczne tylko do odczytu|👁 وضع الزائر · معلومات عامة للقراءة فقط|👁 Ziyaretçi modu · Açık bilgiler salt okunur|👁 Режим за гости · Публични данни само за четене|👁 Mod vizitator · Date publice doar pentru citire|👁 访客模式 · 仅可查看公开信息
🔐 Staff sign in|🔐 Connexion du personnel|🔐 Acceso del personal|🔐 Accesso del personale|🔐 Logowanie personelu|🔐 دخول الموظفين|🔐 Personel girişi|🔐 Вход за служители|🔐 Autentificare personal|🔐 员工登录
Organise partner companies, manage opportunities and see the big picture — all in one place.|Gérez vos partenaires et vos offres depuis un seul espace.|Gestiona socios y ofertas desde un solo lugar.|Gestisci partner e opportunità in un unico spazio.|Zarządzaj partnerami i ofertami w jednym miejscu.|أدر الشركاء والفرص من مكان واحد.|Ortakları ve fırsatları tek yerden yönetin.|Управлявайте партньорите и предложенията от едно място.|Gestionează partenerii și oportunitățile într-un singur loc.|在同一平台管理合作伙伴与实习机会。
Make every placement|Mettez chaque stage|Haz que cada práctica|Dai valore a ogni|Spraw, by każdy staż|اجعل كل تدريب|Her staj|Направете всеки стаж|Fă ca fiecare stagiu|让每次实习
count.|à profit.|cuente.|tirocinio.|miał znaczenie.|ذا قيمة.|değerli olsun.|значим.|să conteze.|都更有价值。
e.g. Acme Studios|p. ex. Acme Studios|p. ej. Acme Studios|es. Acme Studios|np. Acme Studios|مثال: Acme Studios|ör. Acme Studios|напр. Acme Studios|de ex. Acme Studios|例如 Acme Studios
e.g. Heraklion|p. ex. Héraklion|p. ej. Heraclión|es. Candia|np. Heraklion|مثال: هيراكليون|ör. Kandiye|напр. Ираклион|de ex. Heraklion|例如 伊拉克利翁
e.g. Maria Papadaki|p. ex. Maria Papadaki|p. ej. Maria Papadaki|es. Maria Papadaki|np. Maria Papadaki|مثال: ماريا باباداكي|ör. Maria Papadaki|напр. Мария Пападаки|de ex. Maria Papadaki|例如 Maria Papadaki
e.g. Technology|p. ex. Technologie|p. ej. Tecnología|es. Tecnologia|np. Technologia|مثال: التقنية|ör. Teknoloji|напр. Технологии|de ex. Tehnologie|例如 科技
e.g. Web Developer|p. ex. Développeur web|p. ej. Desarrollador web|es. Sviluppatore web|np. Programista stron WWW|مثال: مطور ويب|ör. Web geliştiricisi|напр. Уеб разработчик|de ex. Dezvoltator web|例如 网页开发人员
Total places|Nombre total de places|Total de plazas|Posti totali|Łączna liczba miejsc|إجمالي الأماكن|Toplam kontenjan|Общо места|Total locuri|总名额
No matching partner businesses.|Aucun partenaire correspondant.|No hay socios que coincidan.|Nessun partner corrispondente.|Brak pasujących partnerów.|لا يوجد شركاء مطابقون.|Eşleşen ortak yok.|Няма съвпадащи партньори.|Niciun partener corespunzător.|未找到匹配的合作伙伴。
No matching job positions.|Aucun poste correspondant.|No hay puestos que coincidan.|Nessuna posizione corrispondente.|Brak pasujących stanowisk.|لا توجد وظائف مطابقة.|Eşleşen pozisyon yok.|Няма съвпадащи позиции.|Niciun post corespunzător.|未找到匹配的岗位。
No placements match these filters.|Aucun stage ne correspond aux filtres.|Ningunas prácticas coinciden con los filtros.|Nessun tirocinio corrisponde ai filtri.|Brak staży zgodnych z filtrami.|لا توجد تدريبات تطابق عوامل التصفية.|Bu filtrelere uyan staj yok.|Няма стажове по тези филтри.|Niciun stagiu nu corespunde filtrelor.|没有符合筛选条件的实习。
No partners registered yet. Add your first partner above.|Aucun partenaire enregistré. Ajoutez le premier ci-dessus.|Aún no hay socios. Añade el primero arriba.|Nessun partner registrato. Aggiungi il primo qui sopra.|Brak partnerów. Dodaj pierwszego powyżej.|لم يُسجل أي شريك بعد. أضف أول شريك أعلاه.|Henüz ortak yok. İlk ortağı yukarıdan ekleyin.|Все още няма партньори. Добавете първия по-горе.|Nu sunt parteneri. Adaugă-l pe primul mai sus.|暂无合作伙伴。请在上方添加。
No positions yet. Register a partner, then add a position.|Aucun poste. Ajoutez un partenaire, puis un poste.|Aún no hay puestos. Registra un socio y añade un puesto.|Nessuna posizione. Registra un partner, poi aggiungi una posizione.|Brak stanowisk. Dodaj partnera, a potem stanowisko.|لا توجد وظائف بعد. سجّل شريكًا ثم أضف وظيفة.|Henüz pozisyon yok. Bir ortak kaydedip pozisyon ekleyin.|Все още няма позиции. Регистрирайте партньор и добавете позиция.|Nu există posturi. Înregistrează un partener, apoi adaugă un post.|暂无岗位。请先登记合作伙伴，再添加岗位。
Matching students|Étudiants correspondants|Estudiantes compatibles|Studenti compatibili|Pasujący studenci|الطلاب المطابقون|Uygun öğrenciler|Подходящи студенти|Studenți potriviți|匹配的学生
Matching students for: {0}|Étudiants correspondant à : {0}|Estudiantes compatibles con: {0}|Studenti compatibili con: {0}|Studenci pasujący do: {0}|الطلاب المناسبون لـ: {0}|{0} için uygun öğrenciler|Подходящи студенти за: {0}|Studenți potriviți pentru: {0}|适合“{0}”的学生`);

addInterfaceRows(placementCodes.filter(code => code !== "ru"), `Select a student and a position.|Studierenden und Stelle auswählen.|Виберіть студента й вакансію.|Επιλέξτε σπουδαστή και θέση.|Sélectionnez un étudiant et un poste.|Selecciona un estudiante y un puesto.|Seleziona uno studente e una posizione.|Wybierz studenta i stanowisko.|اختر طالبًا ووظيفة.|Öğrenci ve pozisyon seçin.|Изберете студент и позиция.|Alege un student și un post.|请选择学生和岗位。
Student or position not found.|Studierender oder Stelle nicht gefunden.|Студента або вакансію не знайдено.|Δεν βρέθηκε ο σπουδαστής ή η θέση.|Étudiant ou poste introuvable.|No se encontró al estudiante o el puesto.|Studente o posizione non trovati.|Nie znaleziono studenta lub stanowiska.|لم يُعثر على الطالب أو الوظيفة.|Öğrenci veya pozisyon bulunamadı.|Студентът или позицията не е намерена.|Studentul sau postul nu a fost găsit.|未找到学生或岗位。
Close the active placement before archiving this student.|Schließen Sie das aktive Praktikum vor der Archivierung ab.|Закрийте активне стажування перед архівуванням студента.|Κλείστε την ενεργή πρακτική πριν από την αρχειοθέτηση.|Clôturez le stage en cours avant d’archiver l’étudiant.|Cierra las prácticas activas antes de archivar al estudiante.|Chiudi il tirocinio attivo prima di archiviare lo studente.|Zamknij aktywny staż przed archiwizacją studenta.|أغلق التدريب النشط قبل أرشفة الطالب.|Öğrenciyi arşivlemeden önce etkin stajı kapatın.|Приключете активния стаж преди архивиране на студента.|Închide stagiul activ înainte de arhivarea studentului.|归档学生前，请先结束当前实习。
Enter a rating from 1 to 5 with up to two decimal places.|Geben Sie eine Bewertung von 1 bis 5 mit bis zu zwei Dezimalstellen ein.|Введіть оцінку від 1 до 5 щонайбільше з двома десятковими знаками.|Εισαγάγετε βαθμολογία από 1 έως 5 με έως δύο δεκαδικά ψηφία.|Saisissez une note de 1 à 5 avec deux décimales au maximum.|Introduce una calificación de 1 a 5 con hasta dos decimales.|Inserisci un voto da 1 a 5 con al massimo due decimali.|Podaj ocenę od 1 do 5 z maksymalnie dwoma miejscami po przecinku.|أدخل تقييمًا من 1 إلى 5 بمنزلتين عشريتين كحد أقصى.|1 ile 5 arasında en fazla iki ondalık basamaklı puan girin.|Въведете оценка от 1 до 5 с до два знака след запетаята.|Introdu o notă de la 1 la 5 cu cel mult două zecimale.|请输入 1 到 5 的评分，最多两位小数。
Enter the work performed and the actual internship duration.|Geben Sie die Tätigkeiten und die tatsächliche Praktikumsdauer an.|Укажіть виконану роботу та фактичну тривалість стажування.|Συμπληρώστε τις εργασίες και την πραγματική διάρκεια της πρακτικής.|Indiquez le travail effectué et la durée réelle du stage.|Indica el trabajo realizado y la duración real de las prácticas.|Indica le attività svolte e la durata effettiva del tirocinio.|Podaj wykonaną pracę i rzeczywisty czas trwania stażu.|أدخل العمل المنجز ومدة التدريب الفعلية.|Yapılan işleri ve fiilî staj süresini girin.|Въведете извършената работа и действителната продължителност на стажа.|Introdu activitățile și durata reală a stagiului.|请输入完成的工作和实际实习时长。
The review must be text of up to 2000 characters.|Der Kommentar darf höchstens 2000 Zeichen enthalten.|Відгук має містити до 2000 символів.|Το σχόλιο μπορεί να έχει έως 2000 χαρακτήρες.|L’avis doit contenir au maximum 2000 caractères.|El comentario debe tener un máximo de 2000 caracteres.|Il commento può contenere fino a 2000 caratteri.|Opinia może mieć maksymalnie 2000 znaków.|يجب ألا يتجاوز الرأي 2000 حرف.|Yorum en fazla 2000 karakter olabilir.|Отзивът трябва да е до 2000 знака.|Opinia poate avea cel mult 2000 de caractere.|评价最多可包含 2000 个字符。
This student is already archived.|Dieser Studierende ist bereits archiviert.|Цього студента вже архівовано.|Ο σπουδαστής έχει ήδη αρχειοθετηθεί.|Cet étudiant est déjà archivé.|Este estudiante ya está archivado.|Questo studente è già archiviato.|Ten student jest już zarchiwizowany.|هذا الطالب مؤرشف بالفعل.|Bu öğrenci zaten arşivlenmiş.|Студентът вече е архивиран.|Acest student a fost deja arhivat.|该学生已归档。
This placement is already closed.|Dieses Praktikum ist bereits geschlossen.|Це стажування вже закрито.|Η πρακτική έχει ήδη κλείσει.|Ce stage est déjà clôturé.|Estas prácticas ya están cerradas.|Questo tirocinio è già chiuso.|Ten staż jest już zamknięty.|هذا التدريب مغلق بالفعل.|Bu staj zaten kapatılmış.|Стажът вече е приключен.|Acest stagiu este deja închis.|该实习已关闭。
Restart the server with the current project files and try again.|Starten Sie den Server mit den aktuellen Projektdateien neu und versuchen Sie es erneut.|Перезапустіть сервер з актуальними файлами проєкту й повторіть спробу.|Επανεκκινήστε τον διακομιστή με τα τρέχοντα αρχεία και δοκιμάστε ξανά.|Redémarrez le serveur avec les fichiers actuels du projet et réessayez.|Reinicia el servidor con los archivos actuales e inténtalo de nuevo.|Riavvia il server con i file aggiornati e riprova.|Uruchom ponownie serwer z aktualnymi plikami i spróbuj ponownie.|أعد تشغيل الخادم بملفات المشروع الحالية وحاول مجددًا.|Sunucuyu güncel proje dosyalarıyla yeniden başlatıp tekrar deneyin.|Рестартирайте сървъра с актуалните файлове и опитайте отново.|Repornește serverul cu fișierele actuale și încearcă din nou.|请使用最新项目文件重启服务器后再试。`);

addInterfaceRows(coreCodes, `Session expired. Sign in again.|Session expirée. Reconnectez-vous.|La sesión caducó. Vuelve a iniciar sesión.|Sessione scaduta. Accedi di nuovo.|Sesja wygasła. Zaloguj się ponownie.|انتهت الجلسة. سجّل الدخول مجددًا.|Oturum sona erdi. Yeniden giriş yapın.|Сесията изтече. Влезте отново.|Sesiunea a expirat. Autentifică-te din nou.|会话已过期，请重新登录。
Correct the listed rows and check the file again.|Corrigez les lignes indiquées et vérifiez à nouveau le fichier.|Corrige las filas indicadas y vuelve a comprobar el archivo.|Correggi le righe indicate e verifica di nuovo il file.|Popraw wskazane wiersze i ponownie sprawdź plik.|صحّح الصفوف المذكورة وافحص الملف مجددًا.|Belirtilen satırları düzeltip dosyayı tekrar denetleyin.|Поправете посочените редове и проверете файла отново.|Corectează rândurile indicate și verifică din nou fișierul.|请更正列出的行后重新检查文件。
The Excel file contains errors. Click Check file for details.|Le fichier Excel contient des erreurs. Cliquez sur « Vérifier le fichier » pour en savoir plus.|El archivo Excel contiene errores. Haz clic en «Comprobar archivo» para ver los detalles.|Il file Excel contiene errori. Fai clic su «Verifica file» per i dettagli.|Plik Excel zawiera błędy. Kliknij „Sprawdź plik”, aby zobaczyć szczegóły.|يحتوي ملف Excel على أخطاء. انقر على «تحقق من الملف» للاطلاع على التفاصيل.|Excel dosyasında hatalar var. Ayrıntılar için «Dosyayı denetle» düğmesine tıklayın.|Файлът на Excel съдържа грешки. Натиснете „Провери файла“ за подробности.|Fișierul Excel conține erori. Apasă pe „Verifică fișierul” pentru detalii.|Excel 文件有错误。点击“检查文件”查看详情。
Choose an Excel file first.|Choisissez d’abord un fichier Excel.|Selecciona primero un archivo de Excel.|Scegli prima un file Excel.|Najpierw wybierz plik Excel.|اختر ملف Excel أولًا.|Önce bir Excel dosyası seçin.|Първо изберете Excel файл.|Alege mai întâi un fișier Excel.|请先选择 Excel 文件。
The Excel worksheet has no data rows.|La feuille Excel ne contient aucune ligne de données.|La hoja de Excel no contiene filas de datos.|Il foglio Excel non contiene righe di dati.|Arkusz Excel nie ma żadnych wierszy danych.|لا تحتوي ورقة Excel على صفوف بيانات.|Excel çalışma sayfasında veri satırı yok.|Листът на Excel няма редове с данни.|Foaia Excel nu conține rânduri de date.|Excel 工作表中没有数据行。
Ready to import: {0} · Duplicates skipped: {1}|Prêts à importer : {0} · Doublons ignorés : {1}|Listos para importar: {0} · Duplicados omitidos: {1}|Pronti da importare: {0} · Duplicati ignorati: {1}|Do importu: {0} · Pominięte duplikaty: {1}|جاهز للاستيراد: {0} · التكرارات المتجاوزة: {1}|İçe aktarmaya hazır: {0} · Atlanan yinelenen kayıt: {1}|Готови за импорт: {0} · Пропуснати дубликати: {1}|Gata de import: {0} · Duplicate omise: {1}|可导入：{0} · 已跳过重复项：{1}
Imported: {0} · Duplicates skipped: {1}|Importés : {0} · Doublons ignorés : {1}|Importados: {0} · Duplicados omitidos: {1}|Importati: {0} · Duplicati ignorati: {1}|Zaimportowano: {0} · Pominięte duplikaty: {1}|تم الاستيراد: {0} · التكرارات المتجاوزة: {1}|İçe aktarılan: {0} · Atlanan yinelenen kayıt: {1}|Импортирани: {0} · Пропуснати дубликати: {1}|Importate: {0} · Duplicate omise: {1}|已导入：{0} · 已跳过重复项：{1}
Excel row {0}: {1}|Ligne Excel {0} : {1}|Fila de Excel {0}: {1}|Riga Excel {0}: {1}|Wiersz Excel {0}: {1}|صف Excel رقم {0}: {1}|Excel satırı {0}: {1}|Ред {0} в Excel: {1}|Rândul Excel {0}: {1}|Excel 第 {0} 行：{1}
Excel operation failed: {0}|Échec de l’opération Excel : {0}|Falló la operación de Excel: {0}|Operazione Excel non riuscita: {0}|Operacja Excel nie powiodła się: {0}|فشلت عملية Excel: {0}|Excel işlemi başarısız: {0}|Неуспешна операция с Excel: {0}|Operațiunea Excel a eșuat: {0}|Excel 操作失败：{0}
Exported {0}|Fichier exporté : {0}|Archivo exportado: {0}|File esportato: {0}|Wyeksportowano {0}|تم تصدير {0}|{0} dışa aktarıldı|Експортиран файл: {0}|Fișier exportat: {0}|已导出 {0}
Import failed: {0}|Échec de l’import : {0}|Error de importación: {0}|Importazione non riuscita: {0}|Import nie powiódł się: {0}|فشل الاستيراد: {0}|İçe aktarma başarısız: {0}|Неуспешен импорт: {0}|Import nereușit: {0}|导入失败：{0}
Edit partner|Modifier le partenaire|Editar socio|Modifica partner|Edytuj partnera|تعديل الشريك|Ortağı düzenle|Редактирай партньора|Editează partenerul|编辑合作伙伴
Edit position|Modifier le poste|Editar puesto|Modifica posizione|Edytuj stanowisko|تعديل الوظيفة|Pozisyonu düzenle|Редактирай позицията|Editează postul|编辑岗位
Add partners to display sector analytics.|Ajoutez des partenaires pour afficher l’analyse par secteur.|Añade socios para ver el análisis por sector.|Aggiungi partner per mostrare l’analisi per settore.|Dodaj partnerów, by wyświetlić analizę według branży.|أضف شركاء لعرض تحليلات القطاعات.|Sektör analizini görmek için ortak ekleyin.|Добавете партньори за анализ по сектори.|Adaugă parteneri pentru a afișa analiza pe sectoare.|添加合作伙伴后即可查看行业分析。
No available places with these filters.|Aucune place disponible avec ces filtres.|No hay plazas disponibles con estos filtros.|Nessun posto disponibile con questi filtri.|Brak wolnych miejsc dla tych filtrów.|لا توجد أماكن متاحة وفق هذه المرشحات.|Bu filtrelerle boş kontenjan yok.|Няма свободни места с тези филтри.|Nu sunt locuri disponibile pentru aceste filtre.|没有符合筛选条件的可用名额。
Delete {0}?|Supprimer « {0} » ?|¿Eliminar «{0}»?|Eliminare «{0}»?|Usunąć „{0}”?|حذف «{0}»؟|«{0}» silinsin mi?|Да се изтрие ли „{0}“?|Ștergi „{0}”?|删除“{0}”？
This will also delete {0} positions.|Cette action supprimera aussi {0} postes.|También se eliminarán {0} puestos.|Verranno eliminate anche {0} posizioni.|Spowoduje to też usunięcie stanowisk: {0}.|سيؤدي ذلك أيضًا إلى حذف {0} وظيفة.|Bu işlem {0} pozisyonu da siler.|Това ще изтрие и {0} позиции.|Această acțiune va șterge și {0} posturi.|同时将删除 {0} 个岗位。
Delete position “{0}”?|Supprimer le poste « {0} » ?|¿Eliminar el puesto «{0}»?|Eliminare la posizione «{0}»?|Usunąć stanowisko „{0}”?|حذف الوظيفة «{0}»؟|«{0}» pozisyonu silinsin mi?|Да се изтрие ли позицията „{0}“?|Ștergi postul „{0}”?|删除岗位“{0}”？`);

addInterfaceRows(coreCodes, `Account created. Share the temporary password securely with the staff member.|Compte créé. Transmettez le mot de passe temporaire de manière sécurisée.|Cuenta creada. Comparte la contraseña temporal de forma segura.|Account creato. Condividi la password temporanea in modo sicuro.|Konto utworzono. Przekaż bezpiecznie hasło tymczasowe.|تم إنشاء الحساب. شارك كلمة المرور المؤقتة بطريقة آمنة.|Hesap oluşturuldu. Geçici parolayı güvenli şekilde paylaşın.|Профилът е създаден. Споделете временната парола по сигурен начин.|Cont creat. Comunică parola temporară în siguranță.|账户已创建。请安全地分享临时密码。
Choose a new password to access the workspace.|Choisissez un nouveau mot de passe pour accéder à l’espace de travail.|Elige una nueva contraseña para acceder al espacio de trabajo.|Scegli una nuova password per accedere all’area di lavoro.|Wybierz nowe hasło, aby uzyskać dostęp do obszaru roboczego.|اختر كلمة مرور جديدة للوصول إلى مساحة العمل.|Çalışma alanına erişmek için yeni bir parola seçin.|Изберете нова парола за достъп до работното пространство.|Alege o parolă nouă pentru a accesa spațiul de lucru.|请选择新密码以进入工作区。
Choose a partner, title and 0–100000 openings.|Indiquez le partenaire, le poste et de 0 à 100000 places.|Indica socio, título y de 0 a 100000 plazas.|Indica partner, titolo e da 0 a 100000 posti.|Podaj partnera, nazwę i od 0 do 100000 miejsc.|اختر الشريك والمسمى وأدخل من 0 إلى 100000 مكان.|Ortak, unvan ve 0–100000 kontenjan girin.|Посочете партньор, длъжност и от 0 до 100000 места.|Alege partenerul, titlul și între 0 și 100000 de locuri.|请选择合作伙伴和岗位名称，并输入 0 至 100000 个名额。
Could not connect to shared SQLite database: {0}. Run node server.js and open http://localhost:3000.|Connexion à SQLite impossible : {0}. Lancez node server.js et ouvrez http://localhost:3000.|No se pudo conectar a SQLite: {0}. Ejecuta node server.js y abre http://localhost:3000.|Impossibile connettersi a SQLite: {0}. Esegui node server.js e apri http://localhost:3000.|Nie udało się połączyć z SQLite: {0}. Uruchom node server.js i otwórz http://localhost:3000.|تعذر الاتصال بقاعدة SQLite: {0}. شغّل node server.js وافتح http://localhost:3000.|SQLite bağlantısı kurulamadı: {0}. node server.js komutunu çalıştırın ve http://localhost:3000 adresini açın.|Няма връзка с SQLite: {0}. Стартирайте node server.js и отворете http://localhost:3000.|Conexiune SQLite eșuată: {0}. Rulează node server.js și deschide http://localhost:3000.|无法连接 SQLite：{0}。请运行 node server.js，然后打开 http://localhost:3000。
Editing an existing partner.|Modification du partenaire en cours.|Editando socio existente.|Modifica del partner in corso.|Edycja istniejącego partnera.|جارٍ تعديل شريك موجود.|Mevcut ortak düzenleniyor.|Редактиране на съществуващ партньор.|Se editează un partener existent.|正在编辑现有合作伙伴。
Editing an existing position.|Modification du poste en cours.|Editando puesto existente.|Modifica della posizione in corso.|Edycja istniejącego stanowiska.|جارٍ تعديل وظيفة موجودة.|Mevcut pozisyon düzenleniyor.|Редактиране на съществуваща позиция.|Se editează un post existent.|正在编辑现有岗位。
Editing cancelled.|Modification annulée.|Edición cancelada.|Modifica annullata.|Anulowano edycję.|أُلغي التعديل.|Düzenleme iptal edildi.|Редакцията е отменена.|Editare anulată.|已取消编辑。
Import {0} partners and {1} positions from this browser? Existing SQLite records will not be overwritten.|Importer {0} partenaires et {1} postes de ce navigateur ? Les données SQLite existantes seront conservées.|¿Importar {0} socios y {1} puestos de este navegador? Se conservarán los datos actuales de SQLite.|Importare {0} partner e {1} posizioni dal browser? I dati SQLite esistenti saranno conservati.|Zaimportować z przeglądarki partnerów: {0}, stanowiska: {1}? Obecne dane SQLite zostaną zachowane.|هل تريد استيراد {0} شريك و{1} وظيفة من المتصفح؟ ستبقى بيانات SQLite الحالية محفوظة.|Tarayıcıdan {0} ortak ve {1} pozisyon aktarılsın mı? Mevcut SQLite kayıtları korunur.|Да се импортират ли {0} партньори и {1} позиции? Текущите записи в SQLite се запазват.|Imporți {0} parteneri și {1} posturi din browser? Datele SQLite existente se păstrează.|从浏览器导入 {0} 个合作伙伴和 {1} 个岗位？现有 SQLite 记录将保留。
Imported {0} partners and {1} positions|Importés : {0} partenaires, {1} postes|Importados: {0} socios y {1} puestos|Importati: {0} partner e {1} posizioni|Zaimportowano partnerów: {0}, stanowiska: {1}|تم استيراد {0} شريك و{1} وظيفة|{0} ortak ve {1} pozisyon aktarıldı|Импортирани: {0} партньори и {1} позиции|Importate: {0} parteneri și {1} posturi|已导入 {0} 个合作伙伴和 {1} 个岗位
No old browser records found|Aucune ancienne donnée trouvée dans le navigateur|No se encontraron datos anteriores en el navegador|Nessun dato precedente trovato nel browser|Nie znaleziono poprzednich danych w przeglądarce|لم يتم العثور على سجلات سابقة في المتصفح|Tarayıcıda eski kayıt bulunamadı|Няма стари записи в браузъра|Nu s-au găsit date vechi în browser|浏览器中未找到旧记录
Old records have an invalid format|Les anciens enregistrements ont un format invalide|Los registros anteriores tienen un formato inválido|I dati precedenti hanno un formato non valido|Poprzednie dane mają nieprawidłowy format|تنسيق السجلات السابقة غير صالح|Eski kayıtların biçimi geçersiz|Старите записи са в невалиден формат|Înregistrările vechi au un format nevalid|旧记录格式无效
Partner saved in SQLite.|Partenaire enregistré dans SQLite.|Socio guardado en SQLite.|Partner salvato in SQLite.|Partner zapisany w SQLite.|تم حفظ الشريك في SQLite.|Ortak SQLite’a kaydedildi.|Партньорът е записан в SQLite.|Partener salvat în SQLite.|合作伙伴已保存到 SQLite。
Position saved in SQLite.|Poste enregistré dans SQLite.|Puesto guardado en SQLite.|Posizione salvata in SQLite.|Stanowisko zapisane w SQLite.|تم حفظ الوظيفة في SQLite.|Pozisyon SQLite’a kaydedildi.|Позицията е записана в SQLite.|Post salvat în SQLite.|岗位已保存到 SQLite。
Visitor · View only|Visiteur · Lecture seule|Visitante · Solo lectura|Ospite · Sola lettura|Gość · Tylko odczyt|زائر · للقراءة فقط|Ziyaretçi · Salt okunur|Гост · Само преглед|Vizitator · Doar citire|访客 · 只读
Create first Developer account|Créer le premier compte développeur|Crear la primera cuenta de desarrollador|Crea il primo account sviluppatore|Utwórz pierwsze konto dewelopera|إنشاء أول حساب مطور|İlk geliştirici hesabını oluştur|Създай първия профил на разработчик|Creează primul cont de dezvoltator|创建首个开发者账户
Create Developer account|Créer le compte développeur|Crear cuenta de desarrollador|Crea account sviluppatore|Utwórz konto dewelopera|إنشاء حساب مطور|Geliştirici hesabı oluştur|Създай профил на разработчик|Creează contul de dezvoltator|创建开发者账户
Server setup key|Clé de configuration du serveur|Clave de configuración del servidor|Chiave di configurazione del server|Klucz konfiguracji serwera|مفتاح إعداد الخادم|Sunucu kurulum anahtarı|Ключ за настройка на сървъра|Cheia de configurare a serverului|服务器设置密钥
Placement Manager · Secure workspace|Gestion des stages · Espace sécurisé|Gestión de prácticas · Espacio seguro|Gestione tirocini · Area sicura|Zarządzanie stażami · Bezpieczny obszar|إدارة التدريب · مساحة عمل آمنة|Staj yönetimi · Güvenli çalışma alanı|Управление на стажове · Защитено пространство|Gestionarea stagiilor · Spațiu securizat|实习管理 · 安全工作区`);

addInterfaceRows(placementCodes, `e.g. 3|z. B. 3|например, 3|наприклад, 3|π.χ. 3|p. ex. 3|p. ej. 3|es. 3|np. 3|مثال: ٣|ör. 3|напр. 3|de ex. 3|例如 3
Open this app from the Node server to sign in.|Öffnen Sie die App über den Node-Server, um sich anzumelden.|Откройте приложение через сервер Node.js, чтобы войти.|Відкрийте застосунок через сервер Node.js, щоб увійти.|Ανοίξτε την εφαρμογή μέσω του διακομιστή Node για να συνδεθείτε.|Ouvrez l’application via le serveur Node pour vous connecter.|Abre la aplicación desde el servidor Node para iniciar sesión.|Apri l’app dal server Node per accedere.|Otwórz aplikację przez serwer Node, aby się zalogować.|افتح التطبيق من خادم Node لتسجيل الدخول.|Giriş yapmak için uygulamayı Node sunucusundan açın.|Отворете приложението през Node сървъра, за да влезете.|Deschide aplicația prin serverul Node pentru a te autentifica.|请通过 Node 服务器打开应用后登录。
Visitor mode is read-only. Please sign in.|Der Gastmodus ist schreibgeschützt. Bitte melden Sie sich an.|Гостевой режим доступен только для просмотра. Войдите в аккаунт.|Гостьовий режим доступний лише для перегляду. Увійдіть в обліковий запис.|Η λειτουργία επισκέπτη είναι μόνο για προβολή. Συνδεθείτε.|Le mode visiteur est en lecture seule. Connectez-vous.|El modo visitante es de solo lectura. Inicia sesión.|La modalità ospite è in sola lettura. Accedi.|Tryb gościa jest tylko do odczytu. Zaloguj się.|وضع الزائر للقراءة فقط. سجّل الدخول.|Ziyaretçi modu salt okunur. Giriş yapın.|Режимът за гости е само за преглед. Влезте в профила си.|Modul vizitator este doar pentru citire. Autentifică-te.|访客模式为只读。请登录。
Invalid email or password|Ungültige E-Mail-Adresse oder falsches Passwort|Неверный адрес электронной почты или пароль|Неправильна адреса електронної пошти або пароль|Μη έγκυρο email ή κωδικός πρόσβασης|Adresse e-mail ou mot de passe incorrect|Correo o contraseña incorrectos|Email o password non validi|Nieprawidłowy adres e-mail lub hasło|البريد الإلكتروني أو كلمة المرور غير صحيحة|E-posta adresi veya parola hatalı|Невалиден имейл или парола|Adresă de e-mail sau parolă incorectă|电子邮箱或密码不正确
Incorrect setup key|Falscher Einrichtungsschlüssel|Неверный ключ настройки|Неправильний ключ налаштування|Λανθασμένο κλειδί ρύθμισης|Clé de configuration incorrecte|Clave de configuración incorrecta|Chiave di configurazione errata|Nieprawidłowy klucz konfiguracji|مفتاح الإعداد غير صحيح|Kurulum anahtarı yanlış|Неправилен ключ за настройка|Cheie de configurare incorectă|设置密钥不正确
Current password incorrect|Aktuelles Passwort falsch|Неверный текущий пароль|Неправильний поточний пароль|Λανθασμένος τρέχων κωδικός|Mot de passe actuel incorrect|Contraseña actual incorrecta|Password attuale errata|Nieprawidłowe obecne hasło|كلمة المرور الحالية غير صحيحة|Mevcut parola yanlış|Текущата парола е неправилна|Parola curentă este incorectă|当前密码不正确`);

for (const code of placementCodes) {
  const dict = UI_TRANSLATIONS[code];
  dict["Partner saved successfully"] ??= dict["Partner saved in SQLite."];
  dict["Position saved successfully"] ??= dict["Position saved in SQLite."];
  dict["Password changed successfully."] ??= dict["Password changed"];
  dict["Assign an intern"] = dict["Assign intern"];
  dict["0 records"] = dict["{0} records"].replace("{0}", "0");
  dict["🔐 Staff sign in"] ??= "🔐 " + dict["Staff sign in →"].replace(/ →$/, "");
  dict["MD HELLAS | Placement Manager"] = "MD HELLAS | " + dict["Placement Manager"];
}
UI_TRANSLATIONS.ru.Cancel = "Отмена";
UI_TRANSLATIONS.ru["We couldn’t complete the request. Check the details and try again."] =
  "Не удалось выполнить запрос. Проверьте данные и попробуйте ещё раз.";

const LOCAL_LANGUAGES = new Set(['en','de','ru','uk','el',...coreCodes]);

const uiOriginals = new WeakMap();
const uiRendered = new WeakMap();
const uiMessages = new WeakMap();

function formatUiMessage(source, ...args) {
  return translateText(source).replace(/\{(\d+)\}/g, (_, index) => args[index] == null ? _ : String(typeof args[index] === "function" ? args[index]() : args[index]));
}

function uiMessage(element, source, ...args) {
  const node = document.createTextNode(formatUiMessage(source, ...args));
  uiMessages.set(node, { source, args });
  element.replaceChildren(node);
  return element;
}
const cloudCache = new Map();
let appLanguage = localStorage.getItem('md-hellas-language') || 'en';
let cloudEnabled = false;
let languageObserver;

function langName(code) {
  try {
    return new Intl.DisplayNames([code], {type:'language'}).of(code) || LANGUAGE_NAMES[code] || code;
  } catch { return LANGUAGE_NAMES[code] || code; }
}
function countryFlag(code) {
  return [...code].map(c => String.fromCodePoint(127397 + c.charCodeAt(0))).join('');
}
function translateText(text) {
  if(appLanguage==='en') return text;
  const dict=UI_TRANSLATIONS[appLanguage];
  const trim=text.trim();
  if(!trim) return text;
  const translated=dict && Object.hasOwn(dict, trim) && dict[trim];
  if(translated) return text.replace(trim,translated);
  const count=/^(\d+) records$/.exec(trim);
  if(count) {
    const word={de:'Einträge',ru:'записей',uk:'записів',el:'εγγραφές'}[appLanguage];
    if(word) return `${count[1]} ${word}`;
  }
  // Don't send the user's business/company data for remote translation.
  if(cloudEnabled && !LOCAL_LANGUAGES.has(appLanguage) && cloudCache.has(appLanguage+'\0'+trim)) {
    return text.replace(trim, cloudCache.get(appLanguage+'\0'+trim));
  }
  return text;
}
function translateUiError(message) {
  const result = translateText(message);
  if (appLanguage === "en" || Object.hasOwn(UI_TRANSLATIONS[appLanguage] ?? {}, message.trim())) return result;
  return translateText("We couldn’t complete the request. Check the details and try again.");
}

function uiDate(element, date, options) {
  return uiMessage(element, "{0}", () => new Intl.DateTimeFormat(appLanguage, options).format(date));
}

function uiNodeAllowed(node) {
  if(uiMessages.has(node)) return true;
  if(!node.parentElement) return false;
  const parent=node.parentElement;
  if(parent.closest('[data-no-translate], #auth-person, #users-table td:nth-child(1), #users-table td:nth-child(2), script, style, textarea, .language-menu, .record-details, .record-avatar, .capacity-chip, .sector-heading, .date-label')) return false;
  if(parent.closest('#students-table-body')) return true;
  if(parent.closest('tbody') && !parent.closest('button, .status-pill, .empty-row')) return false;
  if(parent.closest('#position-partner') && parent.tagName==='OPTION' && parent.value) return false;
  if(parent.closest('#filter-city, #filter-sector') && parent.tagName==='OPTION' && parent.value) return false;
  return true;
}
const translatableAttributes = ["placeholder", "aria-label", "title"];
const translatedAttributeSelector = "[placeholder],[aria-label],[title]";

function renderTextNode(node) {
  if (!node.nodeValue.trim() || !uiNodeAllowed(node)) return;
  const current = node.nodeValue;
  if (!uiOriginals.has(node) || (uiRendered.has(node) && current !== uiRendered.get(node))) {
    uiOriginals.set(node, current);
  }
  const message = uiMessages.get(node);
  const result = message ? formatUiMessage(message.source, ...message.args) : translateText(uiOriginals.get(node));
  if (current !== result) node.nodeValue = result;
  uiRendered.set(node, result);
}

function renderAttributes(element) {
  if (element.id === "password-visibility") return;
  for (const attr of translatableAttributes) {
    if (!element.hasAttribute(attr) || element.id === "language-search" && attr === "placeholder") continue;
    const key = "i18nSource" + attr.replace("-", "");
    element.dataset[key] ??= element.getAttribute(attr);
    const value = translateText(element.dataset[key]);
    if (element.getAttribute(attr) !== value) element.setAttribute(attr, value);
  }
}

function renderSubtree(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    renderTextNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) renderTextNode(walker.currentNode);
  if (root.matches(translatedAttributeSelector)) renderAttributes(root);
  root.querySelectorAll(translatedAttributeSelector).forEach(renderAttributes);
}

function renderMutations(records) {
  const roots = new Set();
  for (const record of records) {
    if (record.type === "characterData") roots.add(record.target);
    else for (const node of record.addedNodes) roots.add(node);
  }
  for (const root of roots) {
    if (!root.isConnected) continue;
    let parent = root.parentNode;
    while (parent && !roots.has(parent)) parent = parent.parentNode;
    if (!parent) renderSubtree(root);
  }
  // Intercept records generated by our own text updates before the next callback.
  languageObserver.takeRecords();
}

function renderLanguage() {
  renderSubtree(document.body);
  const dateLabel=document.getElementById('today-label');
  const date=new Intl.DateTimeFormat(appLanguage === 'en' ? 'en-GB' : appLanguage, {
    day:'numeric', month:'short', year:'numeric'
  }).format(new Date());
  if(dateLabel && dateLabel.textContent!==date) dateLabel.textContent=date;
  document.title = translateText("MD HELLAS | Placement Manager");
  document.documentElement.lang=appLanguage;
  document.documentElement.dir=/^(ar|he|fa|ur|ps|sd|ug|yi)$/.test(appLanguage) ? 'rtl' : 'ltr';
  refreshCustomControls();
  if(document.getElementById('public-language')) { document.title=translateText('Apply for an Internship'); languageObserver?.takeRecords(); return; }
  const header=document.querySelector('.language-menu-head strong');
  const subtitle=document.querySelector('.language-menu-head p');
  const search=document.getElementById('language-search');
  const note=document.getElementById('language-note');
  if(!header.dataset.english) header.dataset.english=header.textContent;
  if(!subtitle.dataset.english) subtitle.dataset.english=subtitle.textContent;
  if(!search.dataset.english) search.dataset.english=search.placeholder;
  if(!note.dataset.english) note.dataset.english=note.textContent;
  if(header.textContent!==translateText(header.dataset.english))header.textContent=translateText(header.dataset.english);
  if(subtitle.textContent!==translateText(subtitle.dataset.english))subtitle.textContent=translateText(subtitle.dataset.english);
  if(search.placeholder!==translateText(search.dataset.english))search.placeholder=translateText(search.dataset.english);
  if(note.textContent===note.dataset.english || Object.values(UI_TRANSLATIONS).some(d=>d[note.dataset.english]===note.textContent)) {const val=translateText(note.dataset.english);if(note.textContent!==val)note.textContent=val;}
  for(const id of ['language-current','auth-language-current']){const el=document.getElementById(id);const value=nativeNames[appLanguage]||langName(appLanguage);if(el.textContent!==value)el.textContent=value;}
  const visibility=document.getElementById('password-visibility'); if(visibility){const label=translateText(visibility.getAttribute('aria-pressed')==='true'?'Hide password':'Show password');if(visibility.getAttribute('aria-label')!==label)visibility.setAttribute('aria-label',label);}
  languageObserver?.takeRecords();
}
let countryFilter='';
const preferredLanguages=['en','el','de','ru','uk','fr','es','it','pl','ar','tr','bg','ro','zh'];
const nativeNames={en:'English',el:'Ελληνικά',de:'Deutsch',ru:'Русский',uk:'Українська',fr:'Français',es:'Español',it:'Italiano',pl:'Polski',ar:'العربية',tr:'Türkçe',bg:'Български',ro:'Română',zh:'中文'};
const searchAliases={en:'английский англійська',el:'греческий грецька',de:'немецкий німецька',ru:'русский російська',uk:'украинский українська',fr:'французский французька',es:'испанский іспанська',it:'итальянский італійська',pl:'польский польська',ar:'арабский арабська',tr:'турецкий турецька',bg:'болгарский болгарська',ro:'румынский румунська',zh:'китайский китайська'};
function showCountries() {
  const list=document.getElementById('language-results'); list.replaceChildren();
  const q=countryFilter.toLocaleLowerCase().trim().normalize('NFD').replace(/\p{Diacritic}/gu,'');
  let count=0;
  const displayNames=new Intl.DisplayNames([appLanguage],{type:"language"});
  for(const code of preferredLanguages){
    const native=nativeNames[code], english=LANGUAGE_NAMES[code]||code;
    const localized=displayNames.of(code) || english;
    if(![native,english,localized,code,searchAliases[code]].join(' ').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').includes(q))continue;
    count++;
    const b=document.createElement('button'); b.type='button';b.className='language-choice language-tile'+(code===appLanguage?' selected':'');b.setAttribute('aria-pressed',String(code===appLanguage));
    const label=document.createElement('strong');label.textContent=native; const sub=document.createElement('small');sub.textContent=localized; b.append(label,sub);
    if(code===appLanguage){const check=document.createElement('span');check.className='lang-check';check.textContent='✓';b.append(check)}
    b.addEventListener('click',()=>selectLanguage(code));list.append(b);
  }
  if(!count){const p=document.createElement('p');p.textContent=translateText('No matching languages.');list.append(p)}
  document.getElementById('country-count').textContent=count+' / '+preferredLanguages.length;
}
async function cloudTranslate(target, texts) {
  const response=await fetch('/api/translate',{
    method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',
    body:JSON.stringify({target,texts})
  });
  const body=await response.json().catch(()=>({}));
  if(!response.ok) throw Error(body.error||'Translation service unavailable');
  return body.translations;
}
async function selectLanguage(code) {
  if(!LOCAL_LANGUAGES.has(code))return;
  appLanguage=code;localStorage.setItem('md-hellas-language',code);
  renderLanguage();showCountries();closeLanguage();
  if(typeof notify==='function')notify('🌐 '+nativeNames[code]);
}
let languageTrigger;
function closeLanguage(){const popup=document.getElementById('language-popover');popup.hidden=true;for(const id of ['language-button','auth-language-button'])document.getElementById(id).setAttribute('aria-expanded','false');}
function initializeLanguages(){
  installCustomControls();
  const publicSelect=document.getElementById('public-language');
  if(publicSelect){ if(!LOCAL_LANGUAGES.has(appLanguage))appLanguage='en'; for(const code of preferredLanguages)publicSelect.add(new Option(nativeNames[code],code)); publicSelect.value=appLanguage; publicSelect.onchange=()=>{appLanguage=publicSelect.value;localStorage.setItem('md-hellas-language',appLanguage);renderLanguage();}; renderLanguage();languageObserver=new MutationObserver(renderMutations);languageObserver.observe(document.body,{subtree:true,characterData:true,childList:true});return;}
  const popup=document.getElementById('language-popover'); document.body.append(popup);
  const search=document.getElementById('language-search');
  for(const id of ['language-button','auth-language-button']){const toggle=document.getElementById(id);toggle.addEventListener('click',()=>{
    if(!popup.hidden&&languageTrigger===toggle){closeLanguage();return;}closeLanguage();languageTrigger=toggle;popup.hidden=false;toggle.setAttribute('aria-expanded','true');
    countryFilter='';search.value='';showCountries();search.focus();
  });}
  document.getElementById('language-close').addEventListener('click',()=>{closeLanguage();languageTrigger?.focus()});
  search.addEventListener('input',e=>{countryFilter=e.target.value;showCountries()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!popup.hidden){closeLanguage();languageTrigger?.focus()}});
  document.addEventListener('click',e=>{if(!popup.hidden&&!e.target.closest('#language-popover,#language-button,#auth-language-button'))closeLanguage()});
  if(!localStorage.getItem('md-hellas-language'))appLanguage=navigator.language.split('-')[0];
  if(!LOCAL_LANGUAGES.has(appLanguage))appLanguage='en';
  renderLanguage();showCountries();
  languageObserver=new MutationObserver(renderMutations);
  languageObserver.observe(document.body,{subtree:true,characterData:true,childList:true});
}


addInterfaceRows(placementCodes, `Enable maintenance mode|Wartungsmodus aktivieren|Включить режим обновления|Увімкнути режим оновлення|Ενεργοποίηση λειτουργίας συντήρησης|Activer le mode maintenance|Activar el modo de mantenimiento|Attiva la modalità manutenzione|Włącz tryb konserwacji|تفعيل وضع الصيانة|Bakım modunu aç|Включване на режим на поддръжка|Activează modul de mentenanță|开启维护模式
Disable maintenance mode|Wartungsmodus deaktivieren|Выключить режим обновления|Вимкнути режим оновлення|Απενεργοποίηση λειτουργίας συντήρησης|Désactiver le mode maintenance|Desactivar el modo de mantenimiento|Disattiva la modalità manutenzione|Wyłącz tryb konserwacji|إيقاف وضع الصيانة|Bakım modunu kapat|Изключване на режим на поддръжка|Dezactivează modul de mentenanță|关闭维护模式
The site is temporarily unavailable while maintenance or an update is in progress.|Die Website ist wegen Wartungsarbeiten oder einer Aktualisierung vorübergehend nicht verfügbar.|Доступ к сайту временно ограничен. Идёт доработка или обновление.|Доступ до сайту тимчасово обмежено. Триває обслуговування або оновлення.|Ο ιστότοπος είναι προσωρινά μη διαθέσιμος λόγω συντήρησης ή ενημέρωσης.|Le site est temporairement indisponible pendant la maintenance ou une mise à jour.|El sitio no está disponible temporalmente por mantenimiento o actualización.|Il sito è temporaneamente indisponibile per manutenzione o aggiornamento.|Witryna jest tymczasowo niedostępna z powodu konserwacji lub aktualizacji.|الموقع غير متاح مؤقتًا بسبب الصيانة أو التحديث.|Bakım veya güncelleme nedeniyle site geçici olarak kullanılamıyor.|Сайтът е временно недостъпен поради поддръжка или актуализация.|Site-ul este temporar indisponibil din cauza lucrărilor de mentenanță sau a unei actualizări.|网站正在维护或更新，暂时无法访问。`);

addInterfaceRows(placementCodes, `Intern assignments by sector|Praktikumszuweisungen nach Branche|Назначения стажёров по секторам|Призначення стажерів за галузями|Τοποθετήσεις ασκουμένων ανά κλάδο|Affectations des stagiaires par secteur|Asignaciones de prácticas por sector|Assegnazioni dei tirocinanti per settore|Przydziały stażystów według branży|تعيينات المتدربين حسب القطاع|Sektöre göre stajyer yerleştirmeleri|Разпределения на стажанти по сектори|Repartizări ale stagiarilor pe sectoare|按行业统计实习安排
Active and completed assignments by internship start date.|Aktive und abgeschlossene Zuweisungen nach Praktikumsbeginn.|Активные и завершённые назначения по дате начала стажировки.|Активні та завершені призначення за датою початку стажування.|Ενεργές και ολοκληρωμένες τοποθετήσεις κατά ημερομηνία έναρξης.|Affectations actives et terminées par date de début de stage.|Asignaciones activas y completadas según la fecha de inicio de las prácticas.|Assegnazioni attive e concluse per data di inizio del tirocinio.|Aktywne i zakończone przydziały według daty rozpoczęcia stażu.|التعيينات النشطة والمكتملة حسب تاريخ بدء التدريب.|Staj başlangıç tarihine göre etkin ve tamamlanmış yerleştirmeler.|Активни и приключени разпределения по начална дата на стажа.|Repartizări active și finalizate după data de începere a stagiului.|按实习开始日期统计进行中和已完成的安排。
Year|Jahr|Год|Рік|Έτος|Année|Año|Anno|Rok|السنة|Yıl|Година|An|年份
Month|Monat|Месяц|Місяць|Μήνας|Mois|Mes|Mese|Miesiąc|الشهر|Ay|Месец|Lună|月份
All months|Alle Monate|Все месяцы|Усі місяці|Όλοι οι μήνες|Tous les mois|Todos los meses|Tutti i mesi|Wszystkie miesiące|كل الأشهر|Tüm aylar|Всички месеци|Toate lunile|所有月份
Capacity of open positions|Plätze in offenen Stellen|Места в открытых вакансиях|Місця у відкритих вакансіях|Θέσεις σε ανοιχτές αγγελίες|Places dans les postes ouverts|Plazas en puestos abiertos|Posti nelle posizioni aperte|Miejsca na otwartych stanowiskach|سعة الوظائف المفتوحة|Açık pozisyonların kapasitesi|Места в отворените позиции|Locuri în pozițiile deschise|开放岗位名额
Current places occupied by active interns and places still available.|Aktuell belegte und noch freie Praktikumsplätze.|Места, занятые активными стажёрами, и места, которые ещё свободны.|Місця, зайняті активними стажерами, і місця, які ще вільні.|Θέσεις που καλύπτονται από ενεργούς ασκούμενους και διαθέσιμες θέσεις.|Places actuellement occupées par des stagiaires et places encore disponibles.|Plazas ocupadas por becarios activos y plazas aún disponibles.|Posti occupati da tirocinanti attivi e posti ancora disponibili.|Miejsca zajęte przez aktywnych stażystów i miejsca nadal wolne.|الأماكن المشغولة بالمتدربين الحاليين والأماكن التي لا تزال متاحة.|Aktif stajyerlerle dolu ve hâlâ boş olan kontenjanlar.|Места с активни стажанти и все още свободни места.|Locuri ocupate de stagiari activi și locuri încă disponibile.|当前实习生已占用的名额和尚可使用的名额。
Occupied places|Belegte Plätze|Занятые места|Зайняті місця|Κατειλημμένες θέσεις|Places occupées|Plazas ocupadas|Posti occupati|Zajęte miejsca|الأماكن المشغولة|Dolu kontenjan|Заети места|Locuri ocupate|已占用名额
Available places|Freie Plätze|Свободные места|Вільні місця|Διαθέσιμες θέσεις|Places disponibles|Plazas disponibles|Posti disponibili|Dostępne miejsca|الأماكن المتاحة|Boş kontenjan|Свободни места|Locuri disponibile|可用名额
Unspecified sector|Branche nicht angegeben|Сектор не указан|Галузь не вказано|Άγνωστος κλάδος|Secteur non précisé|Sector sin especificar|Settore non specificato|Branża nieokreślona|قطاع غير محدد|Sektör belirtilmemiş|Неуточнен сектор|Sector nespecificat|行业未注明
No intern assignments in this period.|Keine Praktikumszuweisungen in diesem Zeitraum.|За этот период назначений нет.|За цей період призначень немає.|Δεν υπάρχουν τοποθετήσεις σε αυτή την περίοδο.|Aucune affectation pendant cette période.|No hay asignaciones en este período.|Nessuna assegnazione in questo periodo.|Brak przydziałów w tym okresie.|لا توجد تعيينات في هذه الفترة.|Bu dönemde stajyer yerleştirmesi yok.|Няма разпределения през този период.|Nu există repartizări în această perioadă.|此时段没有实习安排。
No capacity in open positions.|Keine Plätze in offenen Stellen.|В открытых вакансиях нет мест.|У відкритих вакансіях немає місць.|Δεν υπάρχουν θέσεις σε ανοιχτές αγγελίες.|Aucune place dans les postes ouverts.|No hay plazas en puestos abiertos.|Nessun posto nelle posizioni aperte.|Brak miejsc na otwartych stanowiskach.|لا توجد أماكن في الوظائف المفتوحة.|Açık pozisyonlarda kontenjan yok.|Няма места в отворените позиции.|Nu există locuri în pozițiile deschise.|开放岗位暂无名额。
Could not load placement charts. {0}|Die Praktikumsdiagramme konnten nicht geladen werden. {0}|Не удалось загрузить графики стажировок. {0}|Не вдалося завантажити графіки стажувань. {0}|Δεν φορτώθηκαν τα γραφήματα τοποθετήσεων. {0}|Impossible de charger les graphiques des stages. {0}|No se pudieron cargar los gráficos de prácticas. {0}|Impossibile caricare i grafici dei tirocini. {0}|Nie udało się załadować wykresów staży. {0}|تعذر تحميل مخططات التدريب. {0}|Staj grafikleri yüklenemedi. {0}|Графиките за стажове не можаха да се заредят. {0}|Graficele stagiilor nu au putut fi încărcate. {0}|无法加载实习图表。{0}`);

addInterfaceRows(placementCodes, `Apply for an Internship|Für ein Praktikum bewerben|Подать заявку на практику|Подати заявку на практику|Αίτηση για πρακτική άσκηση|Postuler à un stage|Solicitar prácticas|Candidarsi per un tirocinio|Złóż wniosek o staż|التقدم للتدريب|Staj başvurusu yap|Кандидатствайте за стаж|Aplică pentru un stagiu|申请实习
Applications|Bewerbungen|Заявки|Заявки|Αιτήσεις|Candidatures|Solicitudes|Candidature|Wnioski|الطلبات|Başvurular|Кандидатури|Cereri|申请
Student Applications|Studierendenbewerbungen|Заявки студентов|Заявки студентів|Αιτήσεις σπουδαστών|Candidatures étudiantes|Solicitudes de estudiantes|Candidature degli studenti|Wnioski studentów|طلبات الطلاب|Öğrenci başvuruları|Кандидатури на студенти|Cereri ale studenților|学生申请
Search applications|Bewerbungen suchen|Поиск заявок|Пошук заявок|Αναζήτηση αιτήσεων|Rechercher des candidatures|Buscar solicitudes|Cerca candidature|Szukaj wniosków|بحث الطلبات|Başvuruları ara|Търсене на кандидатури|Caută cereri|搜索申请
Comments & Notes|Kommentare und Notizen|Комментарии и заметки|Коментарі та нотатки|Σχόλια και σημειώσεις|Commentaires et notes|Comentarios y notas|Commenti e note|Komentarze i notatki|التعليقات والملاحظات|Yorumlar ve notlar|Коментари и бележки|Comentarii și note|评论和备注
Upload Documents|Dokumente hochladen|Загрузить документы|Завантажити документи|Μεταφόρτωση εγγράφων|Téléverser des documents|Subir documentos|Carica documenti|Prześlij dokumenty|رفع المستندات|Belgeleri yükle|Качване на документи|Încarcă documente|上传文件
Delete document|Dokument löschen|Удалить документ|Видалити документ|Διαγραφή εγγράφου|Supprimer le document|Eliminar documento|Elimina documento|Usuń dokument|حذف المستند|Belgeyi sil|Изтриване на документ|Șterge documentul|删除文件
New|Neu|Новая|Нова|Νέα|Nouvelle|Nueva|Nuova|Nowy|جديد|Yeni|Нова|Nouă|新建
Under Review|In Prüfung|На рассмотрении|На розгляді|Υπό εξέταση|En cours d’examen|En revisión|In esame|W trakcie rozpatrywania|قيد المراجعة|İnceleniyor|В процес на разглеждане|În evaluare|审核中
Interview|Vorstellungsgespräch|Собеседование|Співбесіда|Συνέντευξη|Entretien|Entrevista|Colloquio|Rozmowa kwalifikacyjna|مقابلة|Mülakat|Интервю|Interviu|面试
Accepted|Angenommen|Принята|Прийнята|Εγκρίθηκε|Acceptée|Aceptada|Accettata|Zaakceptowany|مقبول|Kabul edildi|Приета|Acceptată|已接受
Rejected|Abgelehnt|Отклонена|Відхилена|Απορρίφθηκε|Refusée|Rechazada|Rifiutata|Odrzucony|مرفوض|Reddedildi|Отхвърлена|Respinsă|已拒绝
Archived|Archiviert|В архиве|В архіві|Αρχειοθετήθηκε|Archivée|Archivada|Archiviata|Zarchiwizowany|مؤرشف|Arşivlendi|Архивирана|Arhivată|已归档
Save status|Status speichern|Сохранить статус|Зберегти статус|Αποθήκευση κατάστασης|Enregistrer le statut|Guardar estado|Salva stato|Zapisz status|حفظ الحالة|Durumu kaydet|Запазване на статус|Salvează starea|保存状态
Submit Application|Bewerbung absenden|Отправить заявку|Надіслати заявку|Υποβολή αίτησης|Envoyer la candidature|Enviar solicitud|Invia candidatura|Wyślij wniosek|إرسال الطلب|Başvuruyu gönder|Изпращане на кандидатура|Trimite cererea|提交申请
Why should we choose you?|Warum sollten wir Sie auswählen?|Почему мы должны выбрать вас?|Чому ми маємо обрати вас?|Γιατί να σας επιλέξουμε;|Pourquoi devrions-nous vous choisir ?|¿Por qué deberíamos elegirte?|Perché dovremmo sceglierti?|Dlaczego mamy Cię wybrać?|لماذا ينبغي أن نختارك؟|Neden sizi seçmeliyiz?|Защо да изберем вас?|De ce să te alegem?|我们为什么应该选择你？
Why do you want to intern with MD Hellas?|Warum möchten Sie ein Praktikum bei MD Hellas machen?|Почему вы хотите пройти практику в MD Hellas?|Чому ви хочете пройти практику в MD Hellas?|Γιατί θέλετε να κάνετε πρακτική στη MD Hellas;|Pourquoi souhaitez-vous faire un stage chez MD Hellas ?|¿Por qué quieres hacer prácticas en MD Hellas?|Perché vuoi fare un tirocinio presso MD Hellas?|Dlaczego chcesz odbyć staż w MD Hellas?|لماذا تريد التدريب لدى MD Hellas؟|Neden MD Hellas'ta staj yapmak istiyorsunuz?|Защо искате да стажувате в MD Hellas?|De ce vrei să faci un stagiu la MD Hellas?|为什么想在 MD Hellas 实习？`);

addInterfaceRows(placementCodes, `Back to sign in|Zurück zur Anmeldung|Назад ко входу|Назад до входу|Επιστροφή στη σύνδεση|Retour à la connexion|Volver al inicio de sesión|Torna all'accesso|Wróć do logowania|العودة إلى تسجيل الدخول|Girişe dön|Назад към входа|Înapoi la autentificare|返回登录
Tell us about yourself and upload your CV.|Erzählen Sie uns von sich und laden Sie Ihren Lebenslauf hoch.|Расскажите о себе и загрузите резюме.|Розкажіть про себе та завантажте резюме.|Πείτε μας για εσάς και ανεβάστε το βιογραφικό σας.|Présentez-vous et joignez votre CV.|Cuéntanos sobre ti y sube tu CV.|Parlaci di te e carica il CV.|Opowiedz o sobie i prześlij CV.|حدثنا عن نفسك وارفع سيرتك الذاتية.|Kendinizi tanıtın ve özgeçmişinizi yükleyin.|Разкажете за себе си и качете CV.|Prezintă-te și încarcă CV-ul.|介绍自己并上传简历。
Group (or N/A)|Gruppe (oder nicht zutreffend)|Группа (или нет)|Група (або немає)|Ομάδα (ή δεν ισχύει)|Groupe (ou sans objet)|Grupo (o no aplica)|Gruppo (o non applicabile)|Grupa (lub nie dotyczy)|المجموعة (أو لا ينطبق)|Grup (veya yok)|Група (или неприложимо)|Grupă (sau nu se aplică)|小组（或不适用）
Internship dates / duration|Praktikumszeitraum / Dauer|Даты / длительность практики|Дати / тривалість практики|Ημερομηνίες / διάρκεια πρακτικής|Dates / durée du stage|Fechas / duración de prácticas|Date / durata del tirocinio|Daty / czas trwania stażu|تواريخ / مدة التدريب|Staj tarihleri / süresi|Дати / продължителност на стажа|Date / durata stagiului|实习日期 / 时长
CV (PDF or Word, max 5 MB)|Lebenslauf (PDF oder Word, max. 5 MB)|Резюме (PDF или Word, до 5 МБ)|Резюме (PDF або Word, до 5 МБ)|Βιογραφικό (PDF ή Word, έως 5 MB)|CV (PDF ou Word, 5 Mo max.)|CV (PDF o Word, máx. 5 MB)|CV (PDF o Word, max 5 MB)|CV (PDF lub Word, maks. 5 MB)|السيرة الذاتية (PDF أو Word، حتى 5 MB)|Özgeçmiş (PDF veya Word, en fazla 5 MB)|CV (PDF или Word, до 5 MB)|CV (PDF sau Word, max. 5 MB)|简历（PDF 或 Word，最多 5 MB）
Application received. Reference: {0}|Bewerbung erhalten. Referenz: {0}|Заявка получена. Номер: {0}|Заявку отримано. Номер: {0}|Η αίτηση ελήφθη. Κωδικός: {0}|Candidature reçue. Référence : {0}|Solicitud recibida. Referencia: {0}|Candidatura ricevuta. Riferimento: {0}|Wniosek otrzymany. Numer: {0}|تم استلام الطلب. الرقم: {0}|Başvuru alındı. Referans: {0}|Кандидатурата е получена. Номер: {0}|Cerere primită. Referință: {0}|申请已收到。编号：{0}
Matching open positions|Passende offene Stellen|Подходящие открытые вакансии|Відповідні відкриті вакансії|Αντίστοιχες ανοικτές θέσεις|Postes ouverts correspondants|Vacantes compatibles|Posizioni aperte compatibili|Pasujące wolne stanowiska|الوظائف الشاغرة المطابقة|Uygun açık pozisyonlar|Подходящи свободни позиции|Posturi vacante potrivite|匹配的开放岗位
None|Keine|Нет|Немає|Καμία|Aucun|Ninguna|Nessuna|Brak|لا يوجد|Yok|Няма|Niciunul|无
Applications by status|Bewerbungen nach Status|Заявки по статусам|Заявки за статусами|Αιτήσεις ανά κατάσταση|Candidatures par statut|Solicitudes por estado|Candidature per stato|Wnioski według statusu|الطلبات حسب الحالة|Duruma göre başvurular|Кандидатури по статус|Cereri după stare|按状态统计申请
No applications yet.|Noch keine Bewerbungen.|Пока нет заявок.|Поки немає заявок.|Δεν υπάρχουν αιτήσεις ακόμη.|Aucune candidature pour le moment.|Aún no hay solicitudes.|Nessuna candidatura al momento.|Brak wniosków.|لا توجد طلبات بعد.|Henüz başvuru yok.|Все още няма кандидатури.|Nu există încă cereri.|暂无申请
I agree to submit my information for internship assessment.|Ich stimme der Übermittlung meiner Daten zur Prüfung meiner Bewerbung zu.|Я согласен отправить данные для рассмотрения заявки.|Я погоджуюся на подання даних для розгляду заявки.|Συμφωνώ να υποβάλω τα στοιχεία μου για αξιολόγηση της αίτησης.|J’accepte de transmettre mes données pour l’évaluation de ma candidature.|Acepto enviar mis datos para evaluar mi solicitud.|Acconsento a inviare i miei dati per valutare la candidatura.|Zgadzam się przekazać dane do oceny wniosku.|أوافق على إرسال بياناتي لتقييم طلب التدريب.|Staj başvurumun değerlendirilmesi için bilgilerimi göndermeyi kabul ediyorum.|Съгласявам се да изпратя данните си за оценка на кандидатурата.|Sunt de acord să trimit datele pentru evaluarea cererii.|我同意提交个人信息以评估实习申请。
MD Hellas staff will use your application and CV to assess your internship request. Do not include unnecessary sensitive information.|MD Hellas nutzt Ihre Bewerbung und Ihren Lebenslauf zur Prüfung Ihrer Anfrage. Geben Sie keine unnötigen sensiblen Daten an.|Сотрудники MD Hellas используют заявку и резюме для её оценки. Не указывайте лишние конфиденциальные данные.|Працівники MD Hellas використовують заявку та резюме для оцінки. Не вказуйте зайві конфіденційні дані.|Το προσωπικό της MD Hellas θα αξιολογήσει την αίτηση και το βιογραφικό σας. Μην συμπεριλάβετε περιττά ευαίσθητα στοιχεία.|MD Hellas utilisera votre candidature et votre CV pour évaluer votre demande. N’incluez pas de données sensibles inutiles.|MD Hellas utilizará tu solicitud y CV para evaluarla. No incluyas datos sensibles innecesarios.|MD Hellas userà la candidatura e il CV per valutare la richiesta. Non includere dati sensibili superflui.|MD Hellas wykorzysta wniosek i CV do oceny zgłoszenia. Nie podawaj zbędnych danych wrażliwych.|سيستخدم موظفو MD Hellas طلبك وسيرتك الذاتية لتقييمه. لا تدرج معلومات حساسة غير ضرورية.|MD Hellas başvurunuzu ve özgeçmişinizi değerlendirme için kullanacaktır. Gereksiz hassas bilgiler eklemeyin.|MD Hellas ще използва кандидатурата и CV за оценка. Не включвайте ненужни чувствителни данни.|MD Hellas va folosi cererea și CV-ul pentru evaluare. Nu include date sensibile inutile.|MD Hellas 将使用申请和简历评估实习请求。请勿提供不必要的敏感信息。`);

addInterfaceRows(placementCodes, `Phone|Telefon|Телефон|Телефон|Τηλέφωνο|Téléphone|Teléfono|Telefono|Telefon|الهاتف|Telefon|Телефон|Telefon|电话
Maximum file size: 5 MB|Maximale Dateigröße: 5 MB|Максимальный размер файла: 5 МБ|Максимальний розмір файлу: 5 МБ|Μέγιστο μέγεθος αρχείου: 5 MB|Taille maximale : 5 Mo|Tamaño máximo: 5 MB|Dimensione massima: 5 MB|Maksymalny rozmiar: 5 MB|الحد الأقصى لحجم الملف: 5 MB|Maksimum dosya boyutu: 5 MB|Максимален размер: 5 MB|Dimensiune maximă: 5 MB|文件最大为 5 MB`);



addInterfaceRows(placementCodes, `Choose file|Datei auswählen|Выбрать файл|Вибрати файл|Επιλογή αρχείου|Choisir un fichier|Elegir archivo|Scegli file|Wybierz plik|اختر ملفًا|Dosya seç|Избери файл|Alege fișierul|选择文件
Choose files|Dateien auswählen|Выбрать файлы|Вибрати файли|Επιλογή αρχείων|Choisir des fichiers|Elegir archivos|Scegli file|Wybierz pliki|اختر ملفات|Dosyaları seç|Избери файлове|Alege fișierele|选择多个文件
No file chosen|Keine Datei ausgewählt|Файл не выбран|Файл не вибрано|Δεν επιλέχθηκε αρχείο|Aucun fichier sélectionné|Ningún archivo seleccionado|Nessun file selezionato|Nie wybrano pliku|لم يتم اختيار ملف|Dosya seçilmedi|Няма избран файл|Niciun fișier selectat|未选择文件`);
const customFiles=[];
function installCustomControls(){
 for(const input of document.querySelectorAll('input[type=file]')){
  const wrap=document.createElement('span');wrap.className='localized-file';
  const caption=document.createElement('span');caption.className='file-caption';caption.dataset.noTranslate='';
  const names=document.createElement('span');names.className='file-names';names.dataset.noTranslate='';
  input.before(wrap);wrap.append(input,caption,names);customFiles.push({input,caption,names});
  input.addEventListener('change',refreshCustomControls);input.form?.addEventListener('reset',()=>setTimeout(refreshCustomControls,0));
 }
 const month=document.getElementById('placement-month');if(month){
  const display=document.createElement('span');display.className='localized-month';display.dataset.noTranslate='';month.before(display);display.append(month);const label=document.createElement('span');label.className='month-caption';display.append(label);
  const update=()=>{const v=month.value;label.textContent=v?new Intl.DateTimeFormat(appLanguage,{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(v+'-01T00:00:00Z')):translateText('Calendar month');};
  month.addEventListener('change',update);month.addEventListener('input',update);setInterval(()=>{if(!display.hidden&&display.getClientRects().length)update();},500);display.updateMonth=update;
 }
}
function refreshCustomControls(){for(const {input,caption,names} of customFiles){caption.textContent=translateText(input.multiple?'Choose files':'Choose file');names.textContent=input.files.length?Array.from(input.files,f=>f.name).join(', '):translateText('No file chosen');}document.querySelector('.localized-month')?.updateMonth?.();}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initializeLanguages);
else initializeLanguages();
