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
const LOCAL_LANGUAGES = new Set(['en','de','ru','uk','el',...coreCodes]);

const uiOriginals = new WeakMap();
const uiRendered = new WeakMap();
const cloudCache = new Map();
let appLanguage = localStorage.getItem('md-hellas-language') || 'en';
let cloudEnabled = false;
let changingLanguage = false;
let translateTimer;
let translateRevision = 0;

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
  const translated=dict && dict[trim];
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
function uiNodeAllowed(node) {
  if(!node.parentElement) return false;
  const parent=node.parentElement;
  if(parent.closest('[data-no-translate], #auth-person, #users-table td:nth-child(1), #users-table td:nth-child(2), #auth-message, #team-feedback, #password-feedback, script, style, textarea, .language-menu, .record-details, .record-avatar, .capacity-chip, .sector-heading, .table-footer, .toast, .feedback, .server-banner, .date-label')) return false;
  if(parent.closest('tbody') && !parent.closest('button, .status-pill, .empty-row')) return false;
  if(parent.closest('#position-partner') && parent.tagName==='OPTION' && parent.value) return false;
  if(parent.closest('#filter-city, #filter-sector') && parent.tagName==='OPTION' && parent.value) return false;
  return true;
}
function collectUiTexts() {
  const walker=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes=[];
  while(walker.nextNode()) {
    const node=walker.currentNode;
    if(!uiNodeAllowed(node) || !node.nodeValue.trim()) continue;
    nodes.push(node);
  }
  return nodes;
}
function renderLanguage() {
  changingLanguage=true;
  for(const node of collectUiTexts()) {
    const current=node.nodeValue;
    if(!uiOriginals.has(node) || (uiRendered.get(node) !== undefined && current !== uiRendered.get(node))) uiOriginals.set(node,current);
    const source=uiOriginals.get(node);
    const result=translateText(source);
    if(current !== result) node.nodeValue=result;
    uiRendered.set(node,result);
  }
  for(const el of document.querySelectorAll('[placeholder],[aria-label]')) {
    if(el.closest('.language-menu')||el.id==='password-visibility') continue;
    for(const attr of ['placeholder','aria-label']) {
      if(!el.hasAttribute(attr)) continue;
      const key='i18nSource'+attr.replace('-','');
      if(!el.dataset[key]) el.dataset[key]=el.getAttribute(attr);
      const val=translateText(el.dataset[key]); if(el.getAttribute(attr)!==val)el.setAttribute(attr,val);
    }
  }
  document.documentElement.lang=appLanguage;
  document.documentElement.dir=/^(ar|he|fa|ur|ps|sd|ug|yi)$/.test(appLanguage) ? 'rtl' : 'ltr';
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
  changingLanguage=false;
}
function queueLanguageRender() {
  if(changingLanguage) return;
  clearTimeout(translateTimer);
  translateTimer=setTimeout(renderLanguage,40);
}
let countryFilter='';
const preferredLanguages=['en','el','de','ru','uk','fr','es','it','pl','ar','tr','bg','ro','zh'];
const nativeNames={en:'English',el:'Ελληνικά',de:'Deutsch',ru:'Русский',uk:'Українська',fr:'Français',es:'Español',it:'Italiano',pl:'Polski',ar:'العربية',tr:'Türkçe',bg:'Български',ro:'Română',zh:'中文'};
const searchAliases={en:'английский англійська',el:'греческий грецька',de:'немецкий німецька',ru:'русский російська',uk:'украинский українська',fr:'французский французька',es:'испанский іспанська',it:'итальянский італійська',pl:'польский польська',ar:'арабский арабська',tr:'турецкий турецька',bg:'болгарский болгарська',ro:'румынский румунська',zh:'китайский китайська'};
function showCountries() {
  const list=document.getElementById('language-results'); list.replaceChildren();
  const q=countryFilter.toLocaleLowerCase().trim().normalize('NFD').replace(/\p{Diacritic}/gu,'');
  let count=0;
  for(const code of preferredLanguages){
    const native=nativeNames[code], english=LANGUAGE_NAMES[code]||code;
    let localized=english;try{localized=new Intl.DisplayNames([appLanguage],{type:'language'}).of(code)}catch{}
    if(![native,english,localized,code,searchAliases[code]].join(' ').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').includes(q))continue;
    count++;
    const b=document.createElement('button'); b.type='button';b.className='language-choice language-tile'+(code===appLanguage?' selected':'');b.setAttribute('aria-pressed',String(code===appLanguage));
    const label=document.createElement('strong');label.textContent=native; const sub=document.createElement('small');sub.textContent=english+' · '+code.toUpperCase()+(coreCodes.includes(code)?' · '+translateText('Core UI'):''); b.append(label,sub);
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
  const obs=new MutationObserver(queueLanguageRender);obs.observe(document.body,{subtree:true,characterData:true,childList:true});
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initializeLanguages);
else initializeLanguages();
