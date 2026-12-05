'use strict';
// Русский и английский варианты демо-материалов. Совпадение — по узбекскому оригиналу (ключевое поле).
const P = (s) => s.trim();
module.exports = {
  pages: { key: 'title', fields: ['title', 'body'], rows: {
    'Maktab haqida': { ru: ['О школе', P(`
Общеобразовательная школа №1 — одна из старейших и самых уважаемых школ города Гагарин. Сегодня здесь учатся более 900 учеников под руководством 60 квалифицированных педагогов.

История. Школа открыта 1 сентября 1967 года как первая общеобразовательная школа города. Её основателем и первым директором был отличник народного образования Абдурахим Кадыров: в первые годы он начинал работу с 320 учениками и 18 учителями. Школа, начавшая жизнь в небольшом одноэтажном здании, быстро завоевала внимание горожан.

В 1985 году было сдано новое двухэтажное здание, открылись библиотека и спортивный зал. В 1998 году в школе первой в городе организовали компьютерный класс. В 2012 году здание полностью отремонтировали и оснастили современными лабораториями физики и химии.

В последние годы школа известна как опытная площадка по углублённому изучению точных наук и иностранных языков. Наши ученики показывают высокие результаты на республиканских олимпиадах и международных экзаменах, таких как IELTS и SAT.

Наши ценности. Уважение, ответственность, трудолюбие и стремление к знаниям — основа жизни нашей школы. Мы стремимся раскрыть способности каждого ученика и воспитать его полезным членом общества.

(Примечание: этот текст написан в качестве образца. Настоящую историю отредактируйте в панели управления, в разделе «О школе».)`)],
      en: ['About the school', P(`
School No. 1 is one of the oldest and most respected schools in the city of Gagarin. Today more than 900 students study here under the guidance of 60 qualified teachers.

History. The school opened on 1 September 1967 as the city's first general secondary school. Its founder and first director, Abdurahim Qodirov, an Excellence in Public Education awardee, started work with 320 students and 18 teachers. Beginning in a small one-storey building, the school quickly won the attention of the townspeople.

In 1985 a new two-storey building was commissioned, and a library and a sports hall opened. In 1998 the school became the first in the city to set up a computer room. In 2012 the building was fully renovated and equipped with modern physics and chemistry laboratories.

In recent years the school has become known as a pilot school for in-depth teaching of exact sciences and foreign languages. Our students achieve high results at national olympiads and international exams such as IELTS and SAT.

Our values. Respect, responsibility, hard work and a drive for knowledge are the foundation of our school life. We strive to bring out every student's talent and raise them as a useful member of society.

(Note: this text is a sample. Edit the real history in the admin panel under “About the school”.)`)] },
    "Ta'lim dasturlari": { ru: ['Образовательные программы', P(`
В школе преподаётся общеобразовательная программа для 1–11 классов: родной язык и литература, математика, информатика, физика, химия, биология, история, география, английский и русский языки, физическая культура.

Углублённые направления: математика и информатика, английский язык (подготовка к IELTS).

Кружки: программирование и робототехника, шахматы, футбол, национальный танец, рисование, клуб любителей чтения.`)],
      en: ['Educational programmes', P(`
The school teaches the general education programme for grades 1–11: native language and literature, mathematics, informatics, physics, chemistry, biology, history, geography, English and Russian, and physical education.

In-depth tracks: mathematics and informatics, English (IELTS preparation).

Clubs: programming and robotics, chess, football, national dance, drawing, a reading club.`)] },
    'Kontakt': { ru: ['Контакты', P(`
Адрес: город Гагарин, общеобразовательная школа №1.

Телефон: +998 00 000-00-00.

Часы приёма: понедельник–суббота, 09:00–17:00. Приём директора: по четвергам, 15:00–17:00.`)],
      en: ['Contact', P(`
Address: Gagarin city, general secondary school No. 1.

Phone: +998 00 000-00-00.

Opening hours: Monday–Saturday, 09:00–17:00. Director's reception: Thursdays, 15:00–17:00.`)] },
    'Dars jadvali': { ru: ['Расписание уроков', 'Расписание уроков публикуется здесь.'], en: ['Lesson timetable', 'The lesson timetable is published here.'] },
    "To'garaklar": { ru: ['Кружки', 'Список школьных кружков.'], en: ['Clubs', 'The list of school clubs.'] },
    'Olimpiadalar': { ru: ['Олимпиады', 'Информация об олимпиадах и конкурсах.'], en: ['Olympiads', 'Information about olympiads and competitions.'] },
    'Foydali resurslar': { ru: ['Полезные ресурсы', 'Полезные ссылки и учебные ресурсы.'], en: ['Useful resources', 'Useful links and learning resources.'] },
  } },
  news: { key: 'title', fields: ['title', 'summary', 'body'], rows: {
    'Maktablararo futbol turnirida jamoamiz finalga chiqdi': { ru: ['Наша команда вышла в финал межшкольного турнира по футболу', 'Сборная школы выиграла полуфинал городского турнира.', 'В городском турнире среди школ наша команда из учеников 8–9 классов выиграла полуфинал со счётом 3:1.\n\nФинальный матч состоится на следующей неделе на городском стадионе. Учителя физкультуры приглашают всех учеников и родителей поддержать команду.'],
      en: ['Our team reached the final of the inter-school football tournament', 'The school team won the semi-final of the city tournament.', 'In the city tournament among schools, our team of 8th–9th graders won the semi-final 3–1.\n\nThe final will take place next week at the city stadium. The physical education teachers invite all students and parents to support the team.'] },
    'Kitobxonlik haftaligi: eng faol o\'quvchilar taqdirlandi': { ru: ['Неделя чтения: наградили самых активных учеников', 'В течение недели в библиотеке прошли встречи и конкурсы.', 'Во время недели чтения в школьной библиотеке ученики представили презентации о своих любимых произведениях.\n\nПо итогам недели учеников, прочитавших больше всех книг, наградили дипломами и подарками. В библиотеку также привезли новые книги.'],
      en: ['Reading Week: the most active students were awarded', 'Meetings and contests were held in the library during the week.', 'During Reading Week at the school library, students gave presentations about their favourite works.\n\nAt the end of the week, the students who read the most books received diplomas and gifts. New books were also brought to the library.'] },
    "O'quvchilarimiz viloyat olimpiadasida g'olib bo'lishdi": { ru: ['Наши ученики победили на областной олимпиаде', 'Ученики школы показали высокие результаты на предметной олимпиаде.', 'На областной предметной олимпиаде ученики нашей школы завоевали золотые, серебряные и бронзовые медали.\n\nПобедителей наградили дипломами и памятными подарками на торжественном собрании. Учителям выразили благодарность за труд при подготовке.'],
      en: ['Our students won the regional olympiad', 'Our students achieved high results at the subject olympiad.', 'At the regional subject olympiad, our students won gold, silver and bronze medals.\n\nThe winners received diplomas and commemorative gifts at a festive assembly. Teachers were thanked for their work in preparing the students.'] },
    'Maktabda “IT haftaligi” o‘tkazildi': { ru: ['В школе прошла «Неделя IT»', 'Прошли открытые уроки по программированию и робототехнике.', 'Во время Недели IT учителя информатики организовали для учеников 5–9 классов открытые уроки и практические занятия.\n\nУченики представили свои проекты, а лучшие из них будут опубликованы на сайте школы.'],
      en: ['“IT Week” was held at school', 'Open lessons on programming and robotics took place.', 'During IT Week, informatics teachers organised open lessons and practical sessions for students in grades 5–9.\n\nStudents presented their projects, and the best ones will be published on the school website.'] },
    'Yangi kompyuter sinfi foydalanishga topshirildi': { ru: ['Открыт новый компьютерный класс', 'Класс с современными компьютерами в распоряжении учеников.', 'В нашей школе открылся новый кабинет информатики, оснащённый современными компьютерами. Теперь в классе одновременно могут заниматься 25 учеников.\n\nКабинет также будет использоваться для вечерних кружков.'],
      en: ['A new computer room has opened', 'A room with modern computers is now available to students.', 'A new informatics room equipped with modern computers has opened at our school. Now 25 students can work in the room at the same time.\n\nThe room will also be used for evening clubs.'] },
    '“Ustoz va murabbiylar kuni” tadbiridan lavhalar': { ru: ['Кадры с праздника «День учителей и наставников»', 'Наших педагогов поздравили с праздником.', '1 октября, в День учителей и наставников, в школе прошло праздничное мероприятие. Ученики подарили учителям цветы и поздравления.\n\nНа мероприятии наградили активных педагогов.'],
      en: ['Scenes from “Teachers and Mentors Day”', 'Our teachers were congratulated on their holiday.', 'On 1 October, Teachers and Mentors Day, a festive event was held at school. Students gave flowers and greetings to their teachers.\n\nActive teachers were awarded at the event.'] },
    "Yangi o'quv yili: maktabimiz eshiklari ochildi": { ru: ['Новый учебный год: двери нашей школы открылись', 'Обновлённый двор и классы встретили учеников.', 'Накануне нового учебного года школьный двор благоустроили, обновили клумбы, отремонтировали классы.\n\nЖелаем всем ученикам удачи в новом учебном году!'],
      en: ['New school year: our school doors are open', 'A refreshed yard and renovated classrooms welcomed students.', 'Ahead of the new school year the schoolyard was landscaped, flower beds were renewed and classrooms were renovated.\n\nWe wish all students success in the new school year!'] },
    '1-sentabr — Bilim kuni tantanali nishonlandi': { ru: ['1 сентября — торжественно отметили День знаний', 'Первоклассники сделали первый шаг в школу.', 'В честь Дня знаний во дворе школы прошла торжественная линейка. Первоклассников встретили цветами.\n\nВ завершение мероприятия старшеклассники дали малышам первый звонок.'],
      en: ['1 September — Knowledge Day was celebrated', 'First-graders stepped into school.', 'A festive assembly was held in the schoolyard for Knowledge Day. First-graders were welcomed with flowers.\n\nAt the end, older students rang the first bell for the little ones.'] },
    "Mustaqillik bayramiga bag'ishlangan konsert": { ru: ['Концерт, посвящённый Дню независимости', 'Ученики выступили с национальными танцами и песнями.', 'Накануне Дня независимости на школьной сцене показали концертную программу. Ученики в национальных костюмах исполнили танцы и песни.\n\nЗрители встретили выступления аплодисментами.'],
      en: ['Concert dedicated to Independence Day', 'Students performed national dances and songs.', 'On the eve of Independence Day a concert programme was shown on the school stage. Students in national costumes performed dances and songs.\n\nThe audience greeted the performances with applause.'] },
    'Ochiq eshiklar kuni': { ru: ['День открытых дверей', '', 'Приглашаем родителей и будущих учеников познакомиться со школой.\n\nАдрес: город Гагарин, школа №1. Начало: 10:00.'],
      en: ['Open Day', '', 'We invite parents and future students to get to know the school.\n\nAddress: Gagarin city, School No. 1. Start: 10:00.'] },
    "Ota-onalar yig'ilishi": { ru: ['Родительское собрание', '', 'Состоится родительское собрание по итогам четверти.\n\nНачало: 17:00, в кабинетах классных руководителей.'],
      en: ['Parents’ meeting', '', 'A parents’ meeting on the quarter results will be held.\n\nStart: 17:00, in the class teachers’ rooms.'] },
  } },
  achievements: { key: 'title', fields: ['title', 'description'], rows: {
    'Informatika olimpiadasi – 1-o\'rin': { ru: ['Олимпиада по информатике — 1 место', 'На областном этапе занял первое место среди 120 участников и получил путёвку на республиканский этап.'], en: ['Informatics Olympiad — 1st place', 'Took first place among 120 participants at the regional stage and qualified for the national stage.'] },
    'Matematika olimpiadasi – 2-o\'rin': { ru: ['Олимпиада по математике — 2 место', 'Жюри особо отметило оригинальный способ решения сложных задач.'], en: ['Mathematics Olympiad — 2nd place', 'The jury especially noted the original way of solving difficult problems.'] },
    'IELTS 7.5 sertifikati': { ru: ['Сертификат IELTS 7.5', 'Общий балл 7.5. Подготовка прошла в школьном кружке английского языка.'], en: ['IELTS 7.5 certificate', 'Overall score 7.5. Preparation took place in the school English club.'] },
    'SAT — 1480 ball': { ru: ['SAT — 1480 баллов', 'На международном экзамене набрал 1480 из 1600 баллов. Подаёт документы в зарубежные университеты.'], en: ['SAT — 1480 points', 'Scored 1480 out of 1600 on the international exam. Applying to universities abroad.'] },
    'Ingliz tili olimpiadasi – 3-o\'rin': { ru: ['Олимпиада по английскому языку — 3 место', 'Стал обладателем бронзовой медали районного этапа.'], en: ['English Olympiad — 3rd place', 'Won a bronze medal at the district stage.'] },
    'Respublika ilmiy loyihalar tanlovi – diplom': { ru: ['Республиканский конкурс научных проектов — диплом', 'Награждён специальным дипломом за проект «Школьный сад на солнечной энергии».'], en: ['National science projects contest — diploma', 'Awarded a special diploma for the project “A solar-powered school garden”.'] },
    'Fizika olimpiadasi – 2-o\'rin': { ru: ['Олимпиада по физике — 2 место', 'Получил наивысший балл на экспериментальном этапе.'], en: ['Physics Olympiad — 2nd place', 'Received the highest score in the experimental round.'] },
    '«Yilning eng yaxshi ustozi» tanlovi g\'olibi': { ru: ['Победитель конкурса «Лучший учитель года»', 'Первое место среди учителей математики на республиканском этапе.'], en: ['Winner of the “Teacher of the Year” contest', 'First place among mathematics teachers at the national stage.'] },
    'IELTS 8.5 sertifikati': { ru: ['Сертификат IELTS 8.5', 'Сдал международный языковой экзамен на 8.5 балла; теперь готовит учеников 11 классов к экзамену.'], en: ['IELTS 8.5 certificate', 'Passed the international language exam with 8.5; now prepares 11th-grade students for the exam.'] },
    'Google Certified Educator – Level 2': { ru: ['Google Certified Educator — уровень 2', 'Получил международный сертификат по цифровым образовательным инструментам.'], en: ['Google Certified Educator — Level 2', 'Earned an international certificate in digital education tools.'] },
    'Malaka oshirish kursi sertifikati': { ru: ['Сертификат курсов повышения квалификации', 'Успешно завершил курс «Преподавание физики через лабораторные работы».'], en: ['Professional development course certificate', 'Successfully completed the course “Teaching physics through laboratory work”.'] },
    'Metodik ishlanmalar ko\'rik-tanlovi – 1-o\'rin': { ru: ['Конкурс методических разработок — 1 место', 'Создала интерактивное методическое пособие для уроков родного языка.'], en: ['Teaching materials contest — 1st place', 'Created an interactive teaching guide for native-language lessons.'] },
    'Faxriy yorliq': { ru: ['Почётная грамота', 'Награждена областным управлением народного образования за подготовку одарённых учеников к олимпиадам.'], en: ['Certificate of honour', 'Awarded by the regional public education department for preparing gifted students for olympiads.'] },
  } },
  media: { key: 'title', fields: ['title', 'caption', 'tour'], rows: {
    'Maktab binosi': { ru: ['Здание школы', 'В новом учебном году', 'Внешний вид'], en: ['School building', 'In the new school year', 'Exterior'] },
    'Bilim kuni': { ru: ['День знаний', '1 сентября', 'Актовый зал'], en: ['Knowledge Day', '1 September', 'Assembly hall'] },
    'Konsert': { ru: ['Концерт', 'День независимости', 'Актовый зал'], en: ['Concert', 'Independence Day', 'Assembly hall'] },
    'Olimpiada g\'oliblari': { ru: ['Победители олимпиады', 'Областной этап'], en: ['Olympiad winners', 'Regional stage'] },
    'IT haftaligi': { ru: ['Неделя IT', 'Открытый урок', 'Компьютерный класс'], en: ['IT Week', 'Open lesson', 'Computer room'] },
    'Kompyuter sinfi': { ru: ['Компьютерный класс', 'Новый кабинет', 'Компьютерный класс'], en: ['Computer room', 'New room', 'Computer room'] },
    'Kutubxona': { ru: ['Библиотека', 'Неделя чтения', 'Библиотека'], en: ['Library', 'Reading Week', 'Library'] },
    'Futbol turniri': { ru: ['Футбольный турнир', 'Межшкольные соревнования', 'Спортивная площадка'], en: ['Football tournament', 'Inter-school competition', 'Sports ground'] },
    'Pedagoglar jamoasi': { ru: ['Педагогический коллектив', 'День учителей и наставников', 'Учительская'], en: ['Teaching staff', 'Teachers and Mentors Day', 'Staff room'] },
  } },
  events: { key: 'title', fields: ['title', 'description', 'place'], rows: {
    "Ota-onalar yig'ilishi": { ru: ['Родительское собрание', 'Обсудили итоги первой четверти.', 'Классные комнаты'], en: ['Parents’ meeting', 'The first-quarter results were discussed.', 'Classrooms'] },
    'Hashar: maktab hovlisini obodonlashtirish': { ru: ['Субботник: благоустройство школьного двора', 'Учителя и ученики вместе убрали двор.', 'Школьный двор'], en: ['Community work day: landscaping the schoolyard', 'Teachers and students cleaned the yard together.', 'Schoolyard'] },
    'Pedagogik kengash': { ru: ['Педагогический совет', 'Итоги четверти и учебный план. Участие обязательно.', 'Кабинет директора'], en: ['Teachers’ council', 'Quarter results and curriculum. Attendance is mandatory.', 'Director’s office'] },
    'Ochiq eshiklar kuni': { ru: ['День открытых дверей', 'Знакомство со школой для родителей и будущих учеников.', 'Актовый зал'], en: ['Open Day', 'An introduction to the school for parents and future students.', 'Assembly hall'] },
    'Matematika olimpiadasi (maktab bosqichi)': { ru: ['Олимпиада по математике (школьный этап)', 'Для учеников 5–11 классов.', 'Кабинет 201'], en: ['Mathematics Olympiad (school stage)', 'For students in grades 5–11.', 'Room 201'] },
    'Futbol turniri: maktablararo musobaqa': { ru: ['Футбольный турнир: межшкольные соревнования', 'Наша команда сыграет с тремя школами.', 'Школьный стадион'], en: ['Football tournament: inter-school competition', 'Our team will play three schools.', 'School stadium'] },
    'Hashar: bahorgi ko\'kalamzorlashtirish': { ru: ['Субботник: весеннее озеленение', 'Будут посажены саженцы деревьев.', 'Школьный двор'], en: ['Community work day: spring greening', 'Tree seedlings will be planted.', 'Schoolyard'] },
    'IELTS / SAT tayyorlov imtihoni': { ru: ['Пробный экзамен IELTS / SAT', 'Пробный экзамен для учеников 11 классов.', 'Компьютерный класс'], en: ['IELTS / SAT mock exam', 'A trial exam for 11th-grade students.', 'Computer room'] },
    'Yangi yil bayrami': { ru: ['Новогодний праздник', 'Концерт и подарки.', 'Актовый зал'], en: ['New Year celebration', 'A concert and gifts.', 'Assembly hall'] },
    'Ustozlar uchun malaka oshirish seminari': { ru: ['Семинар повышения квалификации для учителей', 'По цифровым технологиям.', 'Компьютерный класс'], en: ['Professional development seminar for teachers', 'On digital technologies.', 'Computer room'] },
    'Chorak yakuni': { ru: ['Конец четверти', 'Объявят итоги 2-й четверти.', ''], en: ['End of quarter', 'The 2nd-quarter results will be announced.', ''] },
  } },
  faq: { key: 'question', fields: ['question', 'answer'], rows: {
    '1-sinfga qabul qachon boshlanadi?': { ru: ['Когда начинается приём в 1 класс?', 'Приём заявлений идёт ежегодно с 1 января по 31 августа. Оставьте заявку в разделе «Поступление» на сайте.'], en: ['When does admission to 1st grade start?', 'Applications are accepted every year from 1 January to 31 August. Leave an application in the “Admission” section of the website.'] },
    'Qaysi hujjatlar kerak?': { ru: ['Какие документы нужны?', 'Свидетельство о рождении, паспорт родителя, медицинская справка (086) и фотография 3x4.'], en: ['Which documents are required?', 'Birth certificate, parent’s passport, medical certificate (086) and a 3x4 photo.'] },
    'Dars qachon boshlanadi?': { ru: ['Когда начинаются уроки?', 'Уроки начинаются в 08:00. Каждый урок длится 45 минут, перемена — 10 минут.'], en: ['When do lessons start?', 'Lessons start at 08:00. Each lesson lasts 45 minutes, with a 10-minute break.'] },
    'Maktabda qanday to\'garaklar bor?': { ru: ['Какие кружки есть в школе?', 'Кружки по математике, информатике, английскому языку, шахматам, футболу, рисованию и хор. Список — на странице «Кружки».'], en: ['What clubs does the school have?', 'Clubs in mathematics, informatics, English, chess, football, drawing and choir. See the list on the “Clubs” page.'] },
    'Direktor bilan qanday bog\'lansam bo\'ladi?': { ru: ['Как связаться с директором?', 'Заполните форму на странице «Контакты» или позвоните в школу. Приём в рабочие дни с 10:00 до 12:00.'], en: ['How can I contact the director?', 'Fill in the form on the “Contact” page or call the school. Reception on working days from 10:00 to 12:00.'] },
  } },
  documents: { key: 'title', fields: ['title', 'category', 'description'], rows: {
    'Maktab ustavi': { ru: ['Устав школы', 'Основные документы', 'Положение'], en: ['School charter', 'Main documents', 'Regulations'] },
    "Ta'lim faoliyati litsenziyasi": { ru: ['Лицензия на образовательную деятельность', 'Основные документы', ''], en: ['Educational activity licence', 'Main documents', ''] },
    'Ichki tartib qoidalari': { ru: ['Правила внутреннего распорядка', 'Для родителей', 'Правила для учеников и родителей'], en: ['Internal rules', 'For parents', 'Rules for students and parents'] },
  } },
  students: { key: 'best_note', fields: ['best_note'], rows: { "A'lochi o'quvchi": { ru: ['Отличник'], en: ['Top student'] } } },
  users: { key: 'subject', fields: ['subject', 'best_note'], rows: {
    'Matematika': { ru: ['Математика', 'Лучший учитель года'], en: ['Mathematics', 'Teacher of the Year'] }, 'Informatika': { ru: ['Информатика', ''], en: ['Informatics', ''] },
    'Ingliz tili': { ru: ['Английский язык', ''], en: ['English', ''] }, 'Fizika': { ru: ['Физика', ''], en: ['Physics', ''] },
    'Ona tili va adabiyot': { ru: ['Родной язык и литература', ''], en: ['Native language and literature', ''] }, 'Tarix': { ru: ['История', ''], en: ['History', ''] },
    "Boshlang'ich sinflar": { ru: ['Начальные классы', ''], en: ['Primary grades', ''] },
  } },
  settings: { motto: { ru: 'Качественное образование — образованное поколение — успешное будущее!', en: 'Quality education — an educated generation — a successful future!' },
    work_hours: { ru: 'Пн–Сб: 08:00–17:00 · Вс: выходной', en: 'Mon–Sat: 08:00–17:00 · Sun: closed' }, school_name: { ru: 'Школа №1', en: 'School No. 1' }, city: { ru: 'город Гагарин', en: 'Gagarin city' }, address: { ru: 'город Гагарин, общеобразовательная школа №1', en: 'Gagarin city, general secondary school No. 1' } },
};
