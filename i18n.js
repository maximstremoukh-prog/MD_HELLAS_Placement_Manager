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

// Offline translations for the most-used interface controls.
UI_TRANSLATIONS["fr"] = {"Dashboard": "Tableau de bord", "Partners": "Partenaires", "Job Positions": "Postes", "Analytics": "Analyses", "Language": "Langue", "Countries & languages": "Pays et langues", "Search countries or languages...": "Rechercher un pays ou une langue...", "Choose a country and its main language": "Choisissez un pays et sa langue principale", "WORKSPACE": "ESPACE DE TRAVAIL", "SHARED DATABASE": "BASE DE DONNÉES PARTAGÉE", "Connected to SQLite": "Connecté à SQLite", "PLACEMENT CONTROL CENTER": "GESTION DES STAGES", "Make every placement": "Valorisez chaque stage", "count.": ".", "+ Add Partner": "+ Ajouter un partenaire", "Explore Positions ↗": "Voir les postes ↗", "AT A GLANCE": "EN UN COUP D’ŒIL", "Workspace overview": "Vue d’ensemble", "Partner Businesses": "Entreprises partenaires", "Open Positions": "Postes ouverts", "Available Openings": "Places disponibles", "QUICK ACTIONS": "ACTIONS RAPIDES", "Keep things moving": "Poursuivre les activités", "Register a partner": "Inscrire un partenaire", "Create a position": "Créer un poste", "NETWORK HEALTH": "ÉTAT DU RÉSEAU", "Live snapshot": "Résumé en direct", "Positions": "Postes", "Total places": "Total des places", "COMPANY NETWORK": "RÉSEAU D’ENTREPRISES", "View directory ↗": "Voir le répertoire ↗", "PARTNER DETAILS": "DÉTAILS DU PARTENAIRE", "Add a new partner": "Ajouter un partenaire", "Business Name": "Nom de l’entreprise", "Business Sector": "Secteur d’activité", "City": "Ville", "Contact Person": "Personne à contacter", "Email Address": "Adresse e-mail", "Cancel editing": "Annuler la modification", "RECENTLY REGISTERED": "INSCRIPTIONS RÉCENTES", "OPPORTUNITY MANAGEMENT": "GESTION DES OPPORTUNITÉS", "POSITION DETAILS": "DÉTAILS DU POSTE", "Add a new position": "Ajouter un poste", "Partner Business": "Entreprise partenaire", "Select Partner": "Sélectionner un partenaire", "Job Title": "Intitulé du poste", "Position Status": "Statut du poste", "Open": "Ouvert", "Filled": "Pourvu", "+ Add Position": "+ Ajouter un poste", "RECENT OPPORTUNITIES": "OFFRES RÉCENTES", "INSIGHTS & PERFORMANCE": "ANALYSES ET RÉSULTATS", "Registered partners": "Partenaires inscrits", "Job positions": "Postes", "Available places": "Places disponibles", "NETWORK COMPOSITION": "STRUCTURE DU RÉSEAU", "Partners by sector": "Partenaires par secteur", "DATA MANAGEMENT": "GESTION DES DONNÉES", "Backup and export": "Sauvegarde et export", "PARTNER DIRECTORY": "RÉPERTOIRE DES PARTENAIRES", "All Partner Businesses": "Toutes les entreprises partenaires", "← Dashboard": "← Tableau de bord", "+ New Partner": "+ Nouveau partenaire", "Business": "Entreprise", "Sector": "Secteur", "Contact": "Contact", "Email": "E-mail", "Actions": "Actions", "ROLE DIRECTORY": "RÉPERTOIRE DES POSTES", "All Job Positions": "Tous les postes", "+ New Position": "+ Nouveau poste", "Status": "Statut", "Available Places": "Places disponibles", "PLACEMENT AVAILABILITY": "DISPONIBILITÉ DES STAGES", "All statuses": "Tous les statuts", "All cities": "Toutes les villes", "All sectors": "Tous les secteurs", "Reset filters": "Réinitialiser les filtres", "Edit": "Modifier", "Delete": "Supprimer", "Save Changes": "Enregistrer", "Edit partner": "Modifier le partenaire", "Edit position": "Modifier le poste", "Search by business, sector, city, contact...": "Rechercher entreprise, secteur, ville, contact...", "Search by title or business...": "Rechercher poste ou entreprise...", "Search companies or job positions...": "Rechercher entreprises ou postes...", "Designed for focused work": "Conçu pour un travail efficace", "Language selection is saved on this computer.": "Langue enregistrée sur cet appareil.", "Job Position": "Intitulé du poste", "Placement Manager": "Gestion des stages"};
UI_TRANSLATIONS["pl"] = {"Dashboard": "Panel główny", "Partners": "Partnerzy", "Job Positions": "Stanowiska", "Analytics": "Analityka", "Language": "Język", "Countries & languages": "Kraje i języki", "Search countries or languages...": "Szukaj kraju lub języka...", "Choose a country and its main language": "Wybierz kraj i jego główny język", "WORKSPACE": "PRZESTRZEŃ ROBOCZA", "SHARED DATABASE": "WSPÓLNA BAZA DANYCH", "Connected to SQLite": "Połączono z SQLite", "PLACEMENT CONTROL CENTER": "CENTRUM ZARZĄDZANIA PRAKTYKAMI", "Make every placement": "Niech każda praktyka", "count.": "ma znaczenie.", "+ Add Partner": "+ Dodaj partnera", "Explore Positions ↗": "Zobacz stanowiska ↗", "AT A GLANCE": "W SKRÓCIE", "Workspace overview": "Przegląd systemu", "Partner Businesses": "Firmy partnerskie", "Open Positions": "Otwarte stanowiska", "Available Openings": "Dostępne miejsca", "QUICK ACTIONS": "SZYBKIE AKCJE", "Keep things moving": "Kontynuuj pracę", "Register a partner": "Zarejestruj partnera", "Create a position": "Utwórz stanowisko", "NETWORK HEALTH": "STAN SIECI", "Live snapshot": "Aktualny podgląd", "Positions": "Stanowiska", "Total places": "Łączna liczba miejsc", "COMPANY NETWORK": "SIEĆ FIRM", "View directory ↗": "Otwórz katalog ↗", "PARTNER DETAILS": "DANE PARTNERA", "Add a new partner": "Dodaj partnera", "Business Name": "Nazwa firmy", "Business Sector": "Branża", "City": "Miasto", "Contact Person": "Osoba kontaktowa", "Email Address": "Adres e-mail", "Cancel editing": "Anuluj edycję", "RECENTLY REGISTERED": "OSTATNIO DODANE", "OPPORTUNITY MANAGEMENT": "ZARZĄDZANIE OFERTAMI", "POSITION DETAILS": "DANE STANOWISKA", "Add a new position": "Dodaj stanowisko", "Partner Business": "Firma partnerska", "Select Partner": "Wybierz partnera", "Job Title": "Nazwa stanowiska", "Position Status": "Status stanowiska", "Open": "Otwarte", "Filled": "Obsadzone", "+ Add Position": "+ Dodaj stanowisko", "RECENT OPPORTUNITIES": "OSTATNIE OFERTY", "INSIGHTS & PERFORMANCE": "ANALIZY I WYNIKI", "Registered partners": "Zarejestrowani partnerzy", "Job positions": "Stanowiska pracy", "Available places": "Dostępne miejsca", "NETWORK COMPOSITION": "STRUKTURA SIECI", "Partners by sector": "Partnerzy według branży", "DATA MANAGEMENT": "ZARZĄDZANIE DANYMI", "Backup and export": "Kopia zapasowa i eksport", "PARTNER DIRECTORY": "KATALOG PARTNERÓW", "All Partner Businesses": "Wszystkie firmy partnerskie", "← Dashboard": "← Panel główny", "+ New Partner": "+ Nowy partner", "Business": "Firma", "Sector": "Branża", "Contact": "Kontakt", "Email": "E-mail", "Actions": "Akcje", "ROLE DIRECTORY": "KATALOG STANOWISK", "All Job Positions": "Wszystkie stanowiska", "+ New Position": "+ Nowe stanowisko", "Status": "Status", "Available Places": "Dostępne miejsca", "PLACEMENT AVAILABILITY": "DOSTĘPNOŚĆ PRAKTYK", "All statuses": "Wszystkie statusy", "All cities": "Wszystkie miasta", "All sectors": "Wszystkie branże", "Reset filters": "Wyczyść filtry", "Edit": "Edytuj", "Delete": "Usuń", "Save Changes": "Zapisz zmiany", "Edit partner": "Edytuj partnera", "Edit position": "Edytuj stanowisko", "Search by business, sector, city, contact...": "Szukaj firmy, branży, miasta, kontaktu...", "Search by title or business...": "Szukaj stanowiska lub firmy...", "Search companies or job positions...": "Szukaj firm lub stanowisk...", "Designed for focused work": "Zaprojektowano do wydajnej pracy", "Language selection is saved on this computer.": "Wybór języka zapisano na tym urządzeniu.", "Job Position": "Nazwa stanowiska", "Placement Manager": "Zarządzanie praktykami"};
UI_TRANSLATIONS["bg"] = {"Dashboard": "Табло", "Partners": "Партньори", "Job Positions": "Работни позиции", "Analytics": "Анализи", "Language": "Език", "Countries & languages": "Държави и езици", "Search countries or languages...": "Търсене на държава или език...", "Choose a country and its main language": "Изберете държава и основния ѝ език", "WORKSPACE": "РАБОТНО ПРОСТРАНСТВО", "SHARED DATABASE": "ОБЩА БАЗА ДАННИ", "Connected to SQLite": "Свързано със SQLite", "PLACEMENT CONTROL CENTER": "ЦЕНТЪР ЗА УПРАВЛЕНИЕ НА СТАЖОВЕ", "Make every placement": "Нека всеки стаж", "count.": "има значение.", "+ Add Partner": "+ Добави партньор", "Explore Positions ↗": "Виж позициите ↗", "AT A GLANCE": "НАКРАТКО", "Workspace overview": "Общ преглед", "Partner Businesses": "Партньорски компании", "Open Positions": "Отворени позиции", "Available Openings": "Свободни места", "QUICK ACTIONS": "БЪРЗИ ДЕЙСТВИЯ", "Keep things moving": "Продължете работата", "Register a partner": "Регистрирай партньор", "Create a position": "Създай позиция", "NETWORK HEALTH": "СЪСТОЯНИЕ НА МРЕЖАТА", "Live snapshot": "Текущ преглед", "Positions": "Позиции", "Total places": "Общо места", "COMPANY NETWORK": "МРЕЖА ОТ КОМПАНИИ", "View directory ↗": "Виж директорията ↗", "PARTNER DETAILS": "ДАННИ ЗА ПАРТНЬОР", "Add a new partner": "Добави нов партньор", "Business Name": "Име на компанията", "Business Sector": "Сектор", "City": "Град", "Contact Person": "Лице за контакт", "Email Address": "Имейл адрес", "Cancel editing": "Отмени редактирането", "RECENTLY REGISTERED": "ПОСЛЕДНО РЕГИСТРИРАНИ", "OPPORTUNITY MANAGEMENT": "УПРАВЛЕНИЕ НА ВЪЗМОЖНОСТИ", "POSITION DETAILS": "ДАННИ ЗА ПОЗИЦИЯ", "Add a new position": "Добави нова позиция", "Partner Business": "Партньорска компания", "Select Partner": "Избери партньор", "Job Title": "Длъжност", "Position Status": "Статус на позицията", "Open": "Отворена", "Filled": "Заета", "+ Add Position": "+ Добави позиция", "RECENT OPPORTUNITIES": "НОВИ ВЪЗМОЖНОСТИ", "INSIGHTS & PERFORMANCE": "АНАЛИЗИ И РЕЗУЛТАТИ", "Registered partners": "Регистрирани партньори", "Job positions": "Работни позиции", "Available places": "Свободни места", "NETWORK COMPOSITION": "СТРУКТУРА НА МРЕЖАТА", "Partners by sector": "Партньори по сектори", "DATA MANAGEMENT": "УПРАВЛЕНИЕ НА ДАННИ", "Backup and export": "Архивиране и експорт", "PARTNER DIRECTORY": "ДИРЕКТОРИЯ НА ПАРТНЬОРИТЕ", "All Partner Businesses": "Всички партньорски компании", "← Dashboard": "← Табло", "+ New Partner": "+ Нов партньор", "Business": "Компания", "Sector": "Сектор", "Contact": "Контакт", "Email": "Имейл", "Actions": "Действия", "ROLE DIRECTORY": "ДИРЕКТОРИЯ НА ПОЗИЦИИТЕ", "All Job Positions": "Всички работни позиции", "+ New Position": "+ Нова позиция", "Status": "Статус", "Available Places": "Свободни места", "PLACEMENT AVAILABILITY": "НАЛИЧНИ СТАЖОВЕ", "All statuses": "Всички статуси", "All cities": "Всички градове", "All sectors": "Всички сектори", "Reset filters": "Нулирай филтрите", "Edit": "Редактирай", "Delete": "Изтрий", "Save Changes": "Запази промените", "Edit partner": "Редактирай партньор", "Edit position": "Редактирай позиция", "Search by business, sector, city, contact...": "Търси по фирма, сектор, град, контакт...", "Search by title or business...": "Търси позиция или фирма...", "Search companies or job positions...": "Търси фирми или позиции...", "Designed for focused work": "Създадено за ефективна работа", "Language selection is saved on this computer.": "Езикът е запазен на това устройство.", "Job Position": "Длъжност", "Placement Manager": "Управление на стажове"};
UI_TRANSLATIONS["zh"] = {"Dashboard": "控制面板", "Partners": "合作伙伴", "Job Positions": "职位", "Analytics": "数据分析", "Language": "语言", "Countries & languages": "国家和语言", "Search countries or languages...": "搜索国家或语言...", "Choose a country and its main language": "选择国家及其主要语言", "WORKSPACE": "工作区", "SHARED DATABASE": "共享数据库", "Connected to SQLite": "已连接 SQLite", "PLACEMENT CONTROL CENTER": "实习管理中心", "Make every placement": "让每一次实习", "count.": "都有价值。", "+ Add Partner": "+ 添加合作伙伴", "Explore Positions ↗": "查看职位 ↗", "AT A GLANCE": "概览", "Workspace overview": "工作区概览", "Partner Businesses": "合作企业", "Open Positions": "开放职位", "Available Openings": "可用名额", "QUICK ACTIONS": "快捷操作", "Keep things moving": "继续管理", "Register a partner": "注册合作伙伴", "Create a position": "创建职位", "NETWORK HEALTH": "网络状态", "Live snapshot": "实时概览", "Positions": "职位", "Total places": "总名额", "COMPANY NETWORK": "企业网络", "View directory ↗": "查看目录 ↗", "PARTNER DETAILS": "合作伙伴详情", "Add a new partner": "添加新合作伙伴", "Business Name": "企业名称", "Business Sector": "行业", "City": "城市", "Contact Person": "联系人", "Email Address": "电子邮箱", "Cancel editing": "取消编辑", "RECENTLY REGISTERED": "最近注册", "OPPORTUNITY MANAGEMENT": "机会管理", "POSITION DETAILS": "职位详情", "Add a new position": "添加新职位", "Partner Business": "合作企业", "Select Partner": "选择合作伙伴", "Job Title": "职位名称", "Position Status": "职位状态", "Open": "开放", "Filled": "已满", "+ Add Position": "+ 添加职位", "RECENT OPPORTUNITIES": "最新机会", "INSIGHTS & PERFORMANCE": "分析与绩效", "Registered partners": "已注册合作伙伴", "Job positions": "职位", "Available places": "可用名额", "NETWORK COMPOSITION": "网络构成", "Partners by sector": "按行业划分的合作伙伴", "DATA MANAGEMENT": "数据管理", "Backup and export": "备份与导出", "PARTNER DIRECTORY": "合作伙伴目录", "All Partner Businesses": "所有合作企业", "← Dashboard": "← 控制面板", "+ New Partner": "+ 新合作伙伴", "Business": "企业", "Sector": "行业", "Contact": "联系人", "Email": "电子邮箱", "Actions": "操作", "ROLE DIRECTORY": "职位目录", "All Job Positions": "所有职位", "+ New Position": "+ 新职位", "Status": "状态", "Available Places": "可用名额", "PLACEMENT AVAILABILITY": "实习名额", "All statuses": "所有状态", "All cities": "所有城市", "All sectors": "所有行业", "Reset filters": "重置筛选", "Edit": "编辑", "Delete": "删除", "Save Changes": "保存更改", "Edit partner": "编辑合作伙伴", "Edit position": "编辑职位", "Search by business, sector, city, contact...": "按企业、行业、城市、联系人搜索...", "Search by title or business...": "搜索职位或企业...", "Search companies or job positions...": "搜索企业或职位...", "Designed for focused work": "专为高效工作而设计", "Language selection is saved on this computer.": "语言设置已保存在此设备上。", "Job Position": "职位名称", "Placement Manager": "实习管理"};

UI_TRANSLATIONS["ar"] = {"Dashboard": "لوحة التحكم", "Partners": "الشركاء", "Job Positions": "الوظائف", "Analytics": "التحليلات", "Language": "اللغة", "Countries & languages": "البلدان واللغات", "Search countries or languages...": "ابحث عن بلد أو لغة...", "Choose a country and its main language": "اختر بلداً ولغته الرئيسية", "WORKSPACE": "مساحة العمل", "SHARED DATABASE": "قاعدة بيانات مشتركة", "Connected to SQLite": "متصل بـ SQLite", "PLACEMENT CONTROL CENTER": "مركز إدارة التدريب", "Make every placement": "اجعل كل تدريب", "count.": "ذا قيمة.", "+ Add Partner": "+ إضافة شريك", "Explore Positions ↗": "استعراض الوظائف ↗", "AT A GLANCE": "نظرة عامة", "Workspace overview": "نظرة عامة على العمل", "Partner Businesses": "الشركات الشريكة", "Open Positions": "الوظائف المفتوحة", "Available Openings": "الأماكن المتاحة", "QUICK ACTIONS": "إجراءات سريعة", "Keep things moving": "متابعة العمل", "Register a partner": "تسجيل شريك", "Create a position": "إنشاء وظيفة", "NETWORK HEALTH": "حالة الشبكة", "Live snapshot": "ملخص مباشر", "Positions": "الوظائف", "Total places": "إجمالي الأماكن", "COMPANY NETWORK": "شبكة الشركات", "View directory ↗": "عرض الدليل ↗", "PARTNER DETAILS": "تفاصيل الشريك", "Add a new partner": "إضافة شريك جديد", "Business Name": "اسم الشركة", "Business Sector": "قطاع الشركة", "City": "المدينة", "Contact Person": "جهة الاتصال", "Email Address": "البريد الإلكتروني", "Cancel editing": "إلغاء التعديل", "RECENTLY REGISTERED": "المسجلون مؤخراً", "OPPORTUNITY MANAGEMENT": "إدارة الفرص", "POSITION DETAILS": "تفاصيل الوظيفة", "Add a new position": "إضافة وظيفة جديدة", "Partner Business": "الشركة الشريكة", "Select Partner": "اختر شريكاً", "Job Title": "المسمى الوظيفي", "Position Status": "حالة الوظيفة", "Open": "مفتوحة", "Filled": "ممتلئة", "+ Add Position": "+ إضافة وظيفة", "RECENT OPPORTUNITIES": "الفرص الأخيرة", "INSIGHTS & PERFORMANCE": "الإحصاءات والأداء", "Registered partners": "الشركاء المسجلون", "Job positions": "الوظائف", "Available places": "الأماكن المتاحة", "NETWORK COMPOSITION": "تكوين الشبكة", "Partners by sector": "الشركاء حسب القطاع", "DATA MANAGEMENT": "إدارة البيانات", "Backup and export": "النسخ الاحتياطي والتصدير", "PARTNER DIRECTORY": "دليل الشركاء", "All Partner Businesses": "جميع الشركات الشريكة", "← Dashboard": "← لوحة التحكم", "+ New Partner": "+ شريك جديد", "Business": "الشركة", "Sector": "القطاع", "Contact": "جهة الاتصال", "Email": "البريد الإلكتروني", "Actions": "الإجراءات", "ROLE DIRECTORY": "دليل الوظائف", "All Job Positions": "جميع الوظائف", "+ New Position": "+ وظيفة جديدة", "Status": "الحالة", "Available Places": "الأماكن المتاحة", "PLACEMENT AVAILABILITY": "توفر التدريب", "All statuses": "كل الحالات", "All cities": "كل المدن", "All sectors": "كل القطاعات", "Reset filters": "إعادة ضبط الفلاتر", "Edit": "تعديل", "Delete": "حذف", "Save Changes": "حفظ التغييرات", "Edit partner": "تعديل الشريك", "Edit position": "تعديل الوظيفة", "Search by business, sector, city, contact...": "ابحث بالشركة أو القطاع أو المدينة أو جهة الاتصال...", "Search by title or business...": "ابحث بالوظيفة أو الشركة...", "Search companies or job positions...": "ابحث عن الشركات أو الوظائف...", "Designed for focused work": "مصمم للعمل الفعال", "Language selection is saved on this computer.": "تم حفظ اختيار اللغة على هذا الجهاز.", "Job Position": "وظيفة", "Placement Manager": "إدارة التدريب", "9 languages work offline. Other languages require a configured translation service.": "تعمل 14 لغة دون خدمة ترجمة. اللغات الأخرى تحتاج إلى خدمة ترجمة مهيأة.", "POPULAR LANGUAGES": "اللغات الشائعة"};
UI_TRANSLATIONS["es"] = {"Dashboard": "Panel de control", "Partners": "Socios", "Job Positions": "Puestos de trabajo", "Analytics": "Análisis", "Language": "Idioma", "Countries & languages": "Países e idiomas", "Search countries or languages...": "Buscar países o idiomas...", "Choose a country and its main language": "Elige un país y su idioma principal", "WORKSPACE": "ESPACIO DE TRABAJO", "SHARED DATABASE": "BASE DE DATOS COMPARTIDA", "Connected to SQLite": "Conectado a SQLite", "PLACEMENT CONTROL CENTER": "CENTRO DE GESTIÓN DE PRÁCTICAS", "Make every placement": "Haz que cada práctica", "count.": "cuente.", "+ Add Partner": "+ Añadir socio", "Explore Positions ↗": "Explorar puestos ↗", "AT A GLANCE": "DE UN VISTAZO", "Workspace overview": "Resumen del espacio de trabajo", "Partner Businesses": "Empresas colaboradoras", "Open Positions": "Puestos abiertos", "Available Openings": "Plazas disponibles", "QUICK ACTIONS": "ACCIONES RÁPIDAS", "Keep things moving": "Continuar trabajando", "Register a partner": "Registrar socio", "Create a position": "Crear puesto", "NETWORK HEALTH": "ESTADO DE LA RED", "Live snapshot": "Resumen en directo", "Positions": "Puestos", "Total places": "Total de plazas", "COMPANY NETWORK": "RED DE EMPRESAS", "View directory ↗": "Ver directorio ↗", "PARTNER DETAILS": "DATOS DEL SOCIO", "Add a new partner": "Añadir nuevo socio", "Business Name": "Nombre de empresa", "Business Sector": "Sector empresarial", "City": "Ciudad", "Contact Person": "Persona de contacto", "Email Address": "Correo electrónico", "Cancel editing": "Cancelar edición", "RECENTLY REGISTERED": "REGISTRADOS RECIENTEMENTE", "OPPORTUNITY MANAGEMENT": "GESTIÓN DE OPORTUNIDADES", "POSITION DETAILS": "DATOS DEL PUESTO", "Add a new position": "Añadir nuevo puesto", "Partner Business": "Empresa colaboradora", "Select Partner": "Seleccionar socio", "Job Title": "Nombre del puesto", "Position Status": "Estado del puesto", "Open": "Abierto", "Filled": "Cubierto", "+ Add Position": "+ Añadir puesto", "RECENT OPPORTUNITIES": "OPORTUNIDADES RECIENTES", "INSIGHTS & PERFORMANCE": "ANÁLISIS Y RENDIMIENTO", "Registered partners": "Socios registrados", "Job positions": "Puestos de trabajo", "Available places": "Plazas disponibles", "NETWORK COMPOSITION": "COMPOSICIÓN DE LA RED", "Partners by sector": "Socios por sector", "DATA MANAGEMENT": "GESTIÓN DE DATOS", "Backup and export": "Copia de seguridad y exportación", "PARTNER DIRECTORY": "DIRECTORIO DE SOCIOS", "All Partner Businesses": "Todas las empresas colaboradoras", "← Dashboard": "← Panel de control", "+ New Partner": "+ Nuevo socio", "Business": "Empresa", "Sector": "Sector", "Contact": "Contacto", "Email": "Correo", "Actions": "Acciones", "ROLE DIRECTORY": "DIRECTORIO DE PUESTOS", "All Job Positions": "Todos los puestos", "+ New Position": "+ Nuevo puesto", "Status": "Estado", "Available Places": "Plazas disponibles", "PLACEMENT AVAILABILITY": "DISPONIBILIDAD DE PRÁCTICAS", "All statuses": "Todos los estados", "All cities": "Todas las ciudades", "All sectors": "Todos los sectores", "Reset filters": "Restablecer filtros", "Edit": "Editar", "Delete": "Eliminar", "Save Changes": "Guardar cambios", "Edit partner": "Editar socio", "Edit position": "Editar puesto", "Search by business, sector, city, contact...": "Buscar por empresa, sector, ciudad o contacto...", "Search by title or business...": "Buscar por puesto o empresa...", "Search companies or job positions...": "Buscar empresas o puestos...", "Designed for focused work": "Diseñado para trabajar mejor", "Language selection is saved on this computer.": "El idioma se ha guardado en este dispositivo.", "Job Position": "Puesto de trabajo", "Placement Manager": "Gestión de prácticas", "9 languages work offline. Other languages require a configured translation service.": "14 idiomas disponibles sin servicio de traducción. Los demás requieren configurar un traductor.", "POPULAR LANGUAGES": "IDIOMAS POPULARES"};
UI_TRANSLATIONS["it"] = {"Dashboard": "Pannello di controllo", "Partners": "Partner", "Job Positions": "Posizioni lavorative", "Analytics": "Analisi", "Language": "Lingua", "Countries & languages": "Paesi e lingue", "Search countries or languages...": "Cerca paesi o lingue...", "Choose a country and its main language": "Scegli un paese e la sua lingua principale", "WORKSPACE": "AREA DI LAVORO", "SHARED DATABASE": "DATABASE CONDIVISO", "Connected to SQLite": "Connesso a SQLite", "PLACEMENT CONTROL CENTER": "CENTRO GESTIONE TIROCINI", "Make every placement": "Rendi ogni tirocinio", "count.": "importante.", "+ Add Partner": "+ Aggiungi partner", "Explore Positions ↗": "Esplora posizioni ↗", "AT A GLANCE": "A COLPO D’OCCHIO", "Workspace overview": "Panoramica generale", "Partner Businesses": "Aziende partner", "Open Positions": "Posizioni aperte", "Available Openings": "Posti disponibili", "QUICK ACTIONS": "AZIONI RAPIDE", "Keep things moving": "Continua il lavoro", "Register a partner": "Registra partner", "Create a position": "Crea posizione", "NETWORK HEALTH": "STATO DELLA RETE", "Live snapshot": "Panoramica in tempo reale", "Positions": "Posizioni", "Total places": "Posti totali", "COMPANY NETWORK": "RETE AZIENDALE", "View directory ↗": "Apri elenco ↗", "PARTNER DETAILS": "DETTAGLI PARTNER", "Add a new partner": "Aggiungi nuovo partner", "Business Name": "Nome azienda", "Business Sector": "Settore aziendale", "City": "Città", "Contact Person": "Persona di contatto", "Email Address": "Indirizzo email", "Cancel editing": "Annulla modifica", "RECENTLY REGISTERED": "REGISTRATI DI RECENTE", "OPPORTUNITY MANAGEMENT": "GESTIONE OPPORTUNITÀ", "POSITION DETAILS": "DETTAGLI POSIZIONE", "Add a new position": "Aggiungi nuova posizione", "Partner Business": "Azienda partner", "Select Partner": "Seleziona partner", "Job Title": "Titolo posizione", "Position Status": "Stato posizione", "Open": "Aperta", "Filled": "Occupata", "+ Add Position": "+ Aggiungi posizione", "RECENT OPPORTUNITIES": "OPPORTUNITÀ RECENTI", "INSIGHTS & PERFORMANCE": "ANALISI E RISULTATI", "Registered partners": "Partner registrati", "Job positions": "Posizioni lavorative", "Available places": "Posti disponibili", "NETWORK COMPOSITION": "COMPOSIZIONE DELLA RETE", "Partners by sector": "Partner per settore", "DATA MANAGEMENT": "GESTIONE DATI", "Backup and export": "Backup ed esportazione", "PARTNER DIRECTORY": "ELENCO PARTNER", "All Partner Businesses": "Tutte le aziende partner", "← Dashboard": "← Pannello di controllo", "+ New Partner": "+ Nuovo partner", "Business": "Azienda", "Sector": "Settore", "Contact": "Contatto", "Email": "Email", "Actions": "Azioni", "ROLE DIRECTORY": "ELENCO POSIZIONI", "All Job Positions": "Tutte le posizioni", "+ New Position": "+ Nuova posizione", "Status": "Stato", "Available Places": "Posti disponibili", "PLACEMENT AVAILABILITY": "DISPONIBILITÀ TIROCINI", "All statuses": "Tutti gli stati", "All cities": "Tutte le città", "All sectors": "Tutti i settori", "Reset filters": "Reimposta filtri", "Edit": "Modifica", "Delete": "Elimina", "Save Changes": "Salva modifiche", "Edit partner": "Modifica partner", "Edit position": "Modifica posizione", "Search by business, sector, city, contact...": "Cerca per azienda, settore, città o contatto...", "Search by title or business...": "Cerca per posizione o azienda...", "Search companies or job positions...": "Cerca aziende o posizioni...", "Designed for focused work": "Progettato per lavorare meglio", "Language selection is saved on this computer.": "Lingua salvata su questo dispositivo.", "Job Position": "Posizione lavorativa", "Placement Manager": "Gestione tirocini", "9 languages work offline. Other languages require a configured translation service.": "14 lingue disponibili senza servizio di traduzione. Le altre richiedono un traduttore configurato.", "POPULAR LANGUAGES": "LINGUE POPOLARI"};
UI_TRANSLATIONS["tr"] = {"Dashboard": "Kontrol Paneli", "Partners": "İş Ortakları", "Job Positions": "İş Pozisyonları", "Analytics": "Analizler", "Language": "Dil", "Countries & languages": "Ülkeler ve diller", "Search countries or languages...": "Ülke veya dil ara...", "Choose a country and its main language": "Bir ülke ve ana dilini seçin", "WORKSPACE": "ÇALIŞMA ALANI", "SHARED DATABASE": "ORTAK VERİTABANI", "Connected to SQLite": "SQLite bağlantısı kuruldu", "PLACEMENT CONTROL CENTER": "STAJ YÖNETİM MERKEZİ", "Make every placement": "Her stajı", "count.": "değerli kılın.", "+ Add Partner": "+ İş Ortağı Ekle", "Explore Positions ↗": "Pozisyonları İncele ↗", "AT A GLANCE": "GENEL BAKIŞ", "Workspace overview": "Çalışma alanı özeti", "Partner Businesses": "İş Ortağı Şirketler", "Open Positions": "Açık Pozisyonlar", "Available Openings": "Boş Kontenjanlar", "QUICK ACTIONS": "HIZLI İŞLEMLER", "Keep things moving": "Çalışmaya devam et", "Register a partner": "İş ortağı kaydet", "Create a position": "Pozisyon oluştur", "NETWORK HEALTH": "AĞ DURUMU", "Live snapshot": "Canlı özet", "Positions": "Pozisyonlar", "Total places": "Toplam kontenjan", "COMPANY NETWORK": "ŞİRKET AĞI", "View directory ↗": "Dizini görüntüle ↗", "PARTNER DETAILS": "ORTAK BİLGİLERİ", "Add a new partner": "Yeni iş ortağı ekle", "Business Name": "Şirket Adı", "Business Sector": "İş Sektörü", "City": "Şehir", "Contact Person": "İlgili Kişi", "Email Address": "E-posta Adresi", "Cancel editing": "Düzenlemeyi iptal et", "RECENTLY REGISTERED": "SON EKLENENLER", "OPPORTUNITY MANAGEMENT": "FIRSAT YÖNETİMİ", "POSITION DETAILS": "POZİSYON BİLGİLERİ", "Add a new position": "Yeni pozisyon ekle", "Partner Business": "İş Ortağı Şirket", "Select Partner": "İş ortağı seç", "Job Title": "Pozisyon Adı", "Position Status": "Pozisyon Durumu", "Open": "Açık", "Filled": "Dolu", "+ Add Position": "+ Pozisyon Ekle", "RECENT OPPORTUNITIES": "SON FIRSATLAR", "INSIGHTS & PERFORMANCE": "ANALİZ VE PERFORMANS", "Registered partners": "Kayıtlı iş ortakları", "Job positions": "İş pozisyonları", "Available places": "Boş kontenjanlar", "NETWORK COMPOSITION": "AĞ YAPISI", "Partners by sector": "Sektöre göre ortaklar", "DATA MANAGEMENT": "VERİ YÖNETİMİ", "Backup and export": "Yedekleme ve dışa aktarma", "PARTNER DIRECTORY": "İŞ ORTAĞI DİZİNİ", "All Partner Businesses": "Tüm İş Ortağı Şirketler", "← Dashboard": "← Kontrol Paneli", "+ New Partner": "+ Yeni İş Ortağı", "Business": "Şirket", "Sector": "Sektör", "Contact": "İletişim", "Email": "E-posta", "Actions": "İşlemler", "ROLE DIRECTORY": "POZİSYON DİZİNİ", "All Job Positions": "Tüm İş Pozisyonları", "+ New Position": "+ Yeni Pozisyon", "Status": "Durum", "Available Places": "Boş Kontenjanlar", "PLACEMENT AVAILABILITY": "STAJ KONTENJANLARI", "All statuses": "Tüm durumlar", "All cities": "Tüm şehirler", "All sectors": "Tüm sektörler", "Reset filters": "Filtreleri sıfırla", "Edit": "Düzenle", "Delete": "Sil", "Save Changes": "Değişiklikleri kaydet", "Edit partner": "İş ortağını düzenle", "Edit position": "Pozisyonu düzenle", "Search by business, sector, city, contact...": "Şirket, sektör, şehir veya kişi ara...", "Search by title or business...": "Pozisyon veya şirket ara...", "Search companies or job positions...": "Şirket veya pozisyon ara...", "Designed for focused work": "Verimli çalışma için tasarlandı", "Language selection is saved on this computer.": "Dil seçimi bu cihaza kaydedildi.", "Job Position": "İş Pozisyonu", "Placement Manager": "Staj Yönetimi", "9 languages work offline. Other languages require a configured translation service.": "14 dil çeviri servisi olmadan çalışır. Diğerleri için çeviri servisi gerekir.", "POPULAR LANGUAGES": "POPÜLER DİLLER"};
UI_TRANSLATIONS["ro"] = {"Dashboard": "Panou de control", "Partners": "Parteneri", "Job Positions": "Posturi", "Analytics": "Analiză", "Language": "Limbă", "Countries & languages": "Țări și limbi", "Search countries or languages...": "Caută țări sau limbi...", "Choose a country and its main language": "Alege o țară și limba principală", "WORKSPACE": "SPAȚIU DE LUCRU", "SHARED DATABASE": "BAZĂ DE DATE COMUNĂ", "Connected to SQLite": "Conectat la SQLite", "PLACEMENT CONTROL CENTER": "CENTRU DE GESTIONARE A STAGIILOR", "Make every placement": "Fă fiecare stagiu", "count.": "să conteze.", "+ Add Partner": "+ Adaugă partener", "Explore Positions ↗": "Vezi posturile ↗", "AT A GLANCE": "PE SCURT", "Workspace overview": "Prezentare generală", "Partner Businesses": "Companii partenere", "Open Positions": "Posturi deschise", "Available Openings": "Locuri disponibile", "QUICK ACTIONS": "ACȚIUNI RAPIDE", "Keep things moving": "Continuă activitatea", "Register a partner": "Înregistrează partener", "Create a position": "Creează post", "NETWORK HEALTH": "STAREA REȚELEI", "Live snapshot": "Rezumat în timp real", "Positions": "Posturi", "Total places": "Total locuri", "COMPANY NETWORK": "REȚEA DE COMPANII", "View directory ↗": "Vezi directorul ↗", "PARTNER DETAILS": "DETALII PARTENER", "Add a new partner": "Adaugă partener nou", "Business Name": "Numele companiei", "Business Sector": "Domeniul companiei", "City": "Oraș", "Contact Person": "Persoană de contact", "Email Address": "Adresă de e-mail", "Cancel editing": "Anulează editarea", "RECENTLY REGISTERED": "ÎNREGISTRATE RECENT", "OPPORTUNITY MANAGEMENT": "GESTIONAREA OPORTUNITĂȚILOR", "POSITION DETAILS": "DETALII POST", "Add a new position": "Adaugă post nou", "Partner Business": "Companie parteneră", "Select Partner": "Selectează partener", "Job Title": "Denumirea postului", "Position Status": "Starea postului", "Open": "Deschis", "Filled": "Ocupat", "+ Add Position": "+ Adaugă post", "RECENT OPPORTUNITIES": "OPORTUNITĂȚI RECENTE", "INSIGHTS & PERFORMANCE": "ANALIZĂ ȘI PERFORMANȚĂ", "Registered partners": "Parteneri înregistrați", "Job positions": "Posturi", "Available places": "Locuri disponibile", "NETWORK COMPOSITION": "STRUCTURA REȚELEI", "Partners by sector": "Parteneri după domeniu", "DATA MANAGEMENT": "GESTIONAREA DATELOR", "Backup and export": "Copii de rezervă și export", "PARTNER DIRECTORY": "DIRECTORUL PARTENERILOR", "All Partner Businesses": "Toate companiile partenere", "← Dashboard": "← Panou de control", "+ New Partner": "+ Partener nou", "Business": "Companie", "Sector": "Domeniu", "Contact": "Contact", "Email": "E-mail", "Actions": "Acțiuni", "ROLE DIRECTORY": "DIRECTORUL POSTURILOR", "All Job Positions": "Toate posturile", "+ New Position": "+ Post nou", "Status": "Stare", "Available Places": "Locuri disponibile", "PLACEMENT AVAILABILITY": "LOCURI DE STAGIU", "All statuses": "Toate stările", "All cities": "Toate orașele", "All sectors": "Toate domeniile", "Reset filters": "Resetează filtrele", "Edit": "Editează", "Delete": "Șterge", "Save Changes": "Salvează modificările", "Edit partner": "Editează partener", "Edit position": "Editează postul", "Search by business, sector, city, contact...": "Caută după companie, domeniu, oraș sau contact...", "Search by title or business...": "Caută după post sau companie...", "Search companies or job positions...": "Caută companii sau posturi...", "Designed for focused work": "Creat pentru lucru eficient", "Language selection is saved on this computer.": "Limba a fost salvată pe acest dispozitiv.", "Job Position": "Post", "Placement Manager": "Gestionarea stagiilor", "9 languages work offline. Other languages require a configured translation service.": "14 limbi funcționează fără serviciu de traducere. Celelalte necesită configurarea serviciului.", "POPULAR LANGUAGES": "LIMBI POPULARE"};
const LOCAL_LANGUAGES = new Set(['en','de','ru','uk','el','fr','pl','bg','zh','ar','es','it','tr','ro']);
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
    const word={de:'Einträge',ru:'записей',uk:'записів',el:'εγγραφές',fr:'enregistrements',pl:'rekordów',bg:'записа',zh:'条记录',ar:'سجل',es:'registros',it:'record',tr:'kayıt',ro:'înregistrări'}[appLanguage];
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
  if(parent.closest('[data-no-translate], script, style, textarea, .language-menu, .record-details, .record-avatar, .capacity-chip, .sector-heading, .table-footer, .toast, .feedback, .server-banner, .date-label')) return false;
  if(parent.closest('tbody') && !parent.closest('button, .status-pill')) return false;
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
    if(el.closest('.language-menu')) continue;
    for(const attr of ['placeholder','aria-label']) {
      if(!el.hasAttribute(attr)) continue;
      const key='i18nSource'+attr.replace('-','');
      if(!el.dataset[key]) el.dataset[key]=el.getAttribute(attr);
      el.setAttribute(attr,translateText(el.dataset[key]));
    }
  }
  document.documentElement.lang=appLanguage;
  document.documentElement.dir=/^(ar|he|fa|ur|ps|sd|ug|yi)$/.test(appLanguage) ? 'rtl' : 'ltr';
  const header=document.querySelector('.language-menu-head strong');
  const subtitle=document.querySelector('.language-menu-head p');
  const search=document.getElementById('language-search');
  const note=document.getElementById('language-note');
  const quickTitle=document.querySelector('.quick-languages-title');
  if(quickTitle && !quickTitle.dataset.english) quickTitle.dataset.english=quickTitle.textContent;
  if(quickTitle) quickTitle.textContent=translateText(quickTitle.dataset.english);
  if(!header.dataset.english) header.dataset.english=header.textContent;
  if(!subtitle.dataset.english) subtitle.dataset.english=subtitle.textContent;
  if(!search.dataset.english) search.dataset.english=search.placeholder;
  if(!note.dataset.english) note.dataset.english=note.textContent;
  header.textContent=translateText(header.dataset.english);
  subtitle.textContent=translateText(subtitle.dataset.english);
  search.placeholder=translateText(search.dataset.english);
  if(note.textContent===note.dataset.english || Object.values(UI_TRANSLATIONS).some(d=>d[note.dataset.english]===note.textContent)) note.textContent=translateText(note.dataset.english);
  document.getElementById('language-current').textContent=langName(appLanguage);
  document.querySelectorAll('[data-quick-lang]').forEach(button=>{button.classList.toggle('selected',button.dataset.quickLang===appLanguage);button.setAttribute('aria-pressed',String(button.dataset.quickLang===appLanguage));});
  changingLanguage=false;
}
function queueLanguageRender() {
  if(changingLanguage) return;
  clearTimeout(translateTimer);
  translateTimer=setTimeout(renderLanguage,40);
}
let countryFilter='';
function showCountries() {
  const list=document.getElementById('language-results');
  list.replaceChildren();
  const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
  const q=normalize(countryFilter.trim());
  let count=0;
  for(const country of COUNTRY_LANGUAGES) {
    const matches=normalize(country.name).includes(q) || normalize(country.code)===q || country.languages.some(code=>normalize(langName(code)).includes(q)||normalize(code)===q||normalize(LANGUAGE_NAMES[code]||'').includes(q));
    if(!matches) continue;
    count++;
    const row=document.createElement('div'); row.className='language-country';
    const title=document.createElement('strong'); title.textContent=`${countryFlag(country.code)} ${country.name}`; row.append(title);
    const langs=document.createElement('div'); langs.className='language-country-buttons';
    for(const code of country.languages) {
      const button=document.createElement('button'); button.type='button';button.textContent=langName(code);
      button.className='language-choice'+(code===appLanguage?' selected':'');
      const supported=LOCAL_LANGUAGES.has(code)||cloudEnabled;
      if(!supported) {
        button.title='Cloud translation service must be configured on the server';
        button.classList.add('unavailable');
      }
      button.addEventListener('click',()=>selectLanguage(code));
      langs.append(button);
    }
    row.append(langs);list.append(row);
  }
  if(!count) { const empty=document.createElement('p');empty.className='muted';empty.textContent='No matching countries or languages.';list.append(empty); }
  document.getElementById('country-count').textContent=`${count} countries / territories`;
}
async function cloudTranslate(target, texts) {
  const response=await fetch('/api/translate',{
    method:'POST',headers:{'Content-Type':'application/json','X-App-Token':accessToken},
    body:JSON.stringify({target,texts})
  });
  const body=await response.json().catch(()=>({}));
  if(!response.ok) throw Error(body.error||'Translation service unavailable');
  return body.translations;
}
async function selectLanguage(code) {
  if(!LOCAL_LANGUAGES.has(code) && !cloudEnabled) {
    document.getElementById('language-note').textContent='This language requires a translation provider. Configure AZURE_TRANSLATOR_KEY and AZURE_TRANSLATOR_REGION on the server.';
    return;
  }
  const revision=++translateRevision;
  if(!LOCAL_LANGUAGES.has(code)) {
    document.getElementById('language-note').textContent='Translating interface...';
    const texts=[...new Set(collectUiTexts().map(n=>uiOriginals.get(n)||n.nodeValue).map(s=>s.trim()).filter(s=>s && s.length<=250 && /[a-zA-Z]/.test(s)))];
    const missing=texts.filter(t=>!cloudCache.has(code+'\0'+t));
    try {
      for(let i=0;i<missing.length;i+=60) {
        const batch=missing.slice(i,i+60);
        const translated=await cloudTranslate(code,batch);
        if(revision!==translateRevision) return;
        batch.forEach((src,j)=>cloudCache.set(code+'\0'+src,translated[j]||src));
      }
    } catch(error) {
      document.getElementById('language-note').textContent='Translation failed: '+error.message;
      return;
    }
  }
  appLanguage=code;
  localStorage.setItem('md-hellas-language',code);
  renderLanguage();
  document.getElementById('language-popover').hidden=true;
  document.getElementById('language-button').setAttribute('aria-expanded','false');
  document.getElementById('language-note').textContent=translateText('Language selection is saved on this computer.');
  document.getElementById('language-search').value=''; countryFilter='';
  showCountries();
  if(typeof notify==='function') notify('🌐 '+langName(code));
}
function initializeLanguages() {
  const toggle=document.getElementById('language-button');
  const popup=document.getElementById('language-popover');
  toggle.addEventListener('click',()=>{
    popup.hidden=!popup.hidden;
    toggle.setAttribute('aria-expanded',String(!popup.hidden));
    if(!popup.hidden) document.getElementById('language-search').focus();
  });
  document.getElementById('language-close').addEventListener('click',()=>{popup.hidden=true;toggle.setAttribute('aria-expanded','false');});
  document.getElementById('language-search').addEventListener('input',event=>{countryFilter=event.target.value;showCountries();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!popup.hidden){popup.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();}});
  document.addEventListener('click',event=>{if(!popup.hidden&&!event.target.closest('#language-selector')){popup.hidden=true;toggle.setAttribute('aria-expanded','false');}});
  if(!LOCAL_LANGUAGES.has(appLanguage)) appLanguage='en';
  document.querySelectorAll('[data-quick-lang]').forEach(button=>button.addEventListener('click',()=>selectLanguage(button.dataset.quickLang))); 
  renderLanguage();showCountries();
  const obs=new MutationObserver(queueLanguageRender);
  obs.observe(document.body,{subtree:true,characterData:true,childList:true});
  fetch('/api/i18n-config').then(r=>r.json()).then(data=>{
    cloudEnabled=Boolean(data.cloudEnabled);
    showCountries();
    const saved=localStorage.getItem('md-hellas-language');
    if(saved && saved!==appLanguage && (LOCAL_LANGUAGES.has(saved)||cloudEnabled)) selectLanguage(saved);
  }).catch(()=>{});
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initializeLanguages);
else initializeLanguages();
