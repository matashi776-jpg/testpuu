'use strict';

// Main data structure with all services, gallery, expertise, reviews, and articles
const L = {
    nl: {
        services: [
            { t: "120°C Stoomreiniging", d: "Professionele stoomreiniging voor alle oppervlakken. Doodt 99,9% bacteriën zonder chemicaliën. Perfect voor huizen, kantoren en horeca.", i: "☁️", p: "€85/uur" },
            { t: "Nood Loodgieter 24/7", d: "Spoedeisende loodgieter service. Altijd beschikbaar voor waterleidingen, verwarmingsopstellingen en spoelklapstuk problemen.", i: "🔧", p: "€120/uur" },
            { t: "Kantoor Schoonmaak", d: "Regelmatige kantoorschoonmaak met professionele apparatuur. Eco-vriendelijke producten. Hygiënisch en effectief.", i: "🏢", p: "€45/uur" },
            { t: "Huisreiniging", d: "Complete huisreiniging van top tot teen. Inclusief ramen, vloeren, interieur en alle oppervlakken.", i: "🏡", p: "€35/uur" },
            { t: "Horeca / FAVV Ready", d: "Hygiënische schoonmaak voor restaurants en horeca. FAVV gecertificeerd en klaar voor inspectie. Professioneel en snel.", i: "🍽️", p: "€55/uur" },
            { t: "Diepe Matrasreiniging", d: "Diepe stoomreiniging van matrassen. Verwijdert allergiënen, bacteriën en ongedierte volledig. Gezonde slaap gegarandeerd.", i: "🛏️", p: "€65/stuk" },
            { t: "Ramen & Beglazing", d: "Professionele ramen en beglazing schoonmaak. Binnenwerk en buitenwerk. Kristalhelder resultaat gegarandeerd.", i: "🪟", p: "€95/100m²" },
            { t: "Diepe Tapijt Reiniging", d: "Diepe reiniging van tapijten en vloerbedekking. Verwijdert vlekken en geuren. Restaureert oorspronkelijke kleuren.", i: "🧺", p: "€75/uur" },
            { t: "Post Renovatie Reiniging", d: "Grondige reiniging na renovaties. Verwijdert stof, puin en vervuiling. Huis klaar voor bewoning.", i: "🏗️", p: "€95/uur" }
        ],
        gallery: [
            { title: "Badkamertegels Transformatie", icon: "🚿", description: "Vuile en moldy badkamertegels werden volledig schoongemaakt met onze 120°C stoomreiniging. Zoals nieuw!", before: "https://via.placeholder.com/200x150?text=Dirty+Bathroom", after: "https://via.placeholder.com/200x150?text=Clean+Bathroom" },
            { title: "Keuken Diepgreep", icon: "🍳", description: "Vettige keuken oppervlakken werden volledig gereinigd. Alle vet en bacteriën weg!", before: "https://via.placeholder.com/200x150?text=Dirty+Kitchen", after: "https://via.placeholder.com/200x150?text=Clean+Kitchen" },
            { title: "Divan Revitalisatie", icon: "🛋️", description: "Oude, bevlekte divan werd gemaakt als nieuw. Alle vlekken en geuren verwijderd.", before: "https://via.placeholder.com/200x150?text=Dirty+Sofa", after: "https://via.placeholder.com/200x150?text=Clean+Sofa" },
            { title: "Vloer Transformatie", icon: "✨", description: "Donkere en vuile vloer werd schoon en glanzend. Alle vuil en bacteriën verwijderd.", before: "https://via.placeholder.com/200x150?text=Dirty+Floor", after: "https://via.placeholder.com/200x150?text=Clean+Floor" },
            { title: "Matras Diepgreep", icon: "🛏️", description: "Gebruikt matras met allergiënen werd volledig gereinigd. Nu helemaal schoon en hygiënisch.", before: "https://via.placeholder.com/200x150?text=Dirty+Mattress", after: "https://via.placeholder.com/200x150?text=Clean+Mattress" },
            { title: "Ramen Kristalhelder", icon: "🪟", description: "Vuile ramen werden kristalhelder. Perfekt uitzicht zonder vlekken.", before: "https://via.placeholder.com/200x150?text=Dirty+Windows", after: "https://via.placeholder.com/200x150?text=Clean+Windows" }
        ],
        expertise: [
            "🏆 20+ jaren ervaring in stoomreiniging en onderhoud",
            "👨‍💼 Professioneel gecertificeerd team met vakbekwaamheid",
            "🌍 100% milieuvriendelijke en ecologische schoonmaak",
            "⚡ Snel en efficiënt - resultaten in minuten",
            "🧬 Doodt 99,9% van bacteriën en virussen",
            "💪 Behandelt alle types oppervlakken professioneel",
            "✅ Garantie op alle werkzaamheden en diensten",
            "📞 24/7 spoedeisende hulp altijd beschikbaar",
            "💰 Competitieve prijzen met beste kwaliteit",
            "🎯 100% klantentevredenheid gegarandeerd"
        ],
        reviews: [
            { name: "Jan Vermeulen", date: "Maart 2024", service: "Stoomreiniging", rating: 5, text: "Fantastisch werk! Mijn badkamer ziet er nieuw uit. Zeer professioneel en betaalbaar. Ik ben erg tevreden!" },
            { name: "Maria García", date: "Februari 2024", service: "Nood Loodgieter", rating: 5, text: "Snelle reactie op mijn waterlekkage noodgeval. De loodgieter was zeer kundig, vriendelijk en betaalbaar. Aanrader!" },
            { name: "Peter De Cock", date: "Januari 2024", service: "Kantoor Schoonmaak", rating: 5, text: "Regelmatig bezoek, altijd op tijd, altijd schoon. Ons kantoor ziet er altijd piekfijn uit. Top service!" },
            { name: "Sophie Dubois", date: "December 2023", service: "Matrasreiniging", rating: 5, text: "Matras is nu volledig schoon en ruikt heerlijk. Mijn allergiën zijn veel minder. Absoluut aanbevolen!" },
            { name: "Ahmed Hassan", date: "November 2023", service: "Huisreiniging", rating: 5, text: "Mijn hele huis is schoon! Ze hebben aandacht voor detail. Perfecte service. Zal zeker terugkomen!" },
            { name: "Lisa Schmidt", date: "Oktober 2023", service: "Diepe Reiniging", rating: 5, text: "Werkelijk indrukwekkend! Alle hardnekkige vlekken zijn weg. Het ziet eruit als een volkomen ander huis!" }
        ],
        articles: [
            { id: 1, title: "Waarom Stoomreiniging Milieuvriendelijk Is", author: "Puur Team", date: "2024-03-01", readTime: "2 min", content: "Stoomreiniging gebruikt alleen water en hitte, geen chemicaliën. Dit maakt het perfect voor een groene toekomst. Leer meer over de voordelen..." },
            { id: 2, title: "Tips voor Diepe Matrasreiniging", author: "Expert", date: "2024-02-15", readTime: "3 min", content: "Regelmatige reiniging voorkomt allergieën. Leer hoe u dit thuis doet met eenvoudige stappen..." },
            { id: 3, title: "Voordelen van Professionele Schoonmaak", author: "Team", date: "2024-01-20", readTime: "4 min", content: "Professionele diensten bieden garantie en kwaliteit. Ontdek meer over onze processen..." }
        ]
    },
    en: {
        services: [
            { t: "120°C Steam Cleaning", d: "Professional steam cleaning for all surfaces. Kills 99.9% bacteria without chemicals. Perfect for homes, offices and hospitality.", i: "☁️", p: "€85/hour" },
            { t: "Emergency Plumber 24/7", d: "Emergency plumbing service. Always available for pipes, heating systems and plumbing problems.", i: "🔧", p: "€120/hour" },
            { t: "Office Cleaning", d: "Regular office cleaning with professional equipment. Eco-friendly products. Hygienic and effective.", i: "🏢", p: "€45/hour" },
            { t: "Home Cleaning", d: "Complete home cleaning from top to bottom. Including windows, floors, interior and all surfaces.", i: "🏡", p: "€35/hour" },
            { t: "Horeca / FAVV Ready", d: "Hygienic cleaning for restaurants and hospitality. FAVV certified and ready for inspection. Professional and fast.", i: "🍽️", p: "€55/hour" },
            { t: "Mattress Deep Cleaning", d: "Deep steam cleaning of mattresses. Completely removes allergens, bacteria and pests. Guaranteed healthy sleep.", i: "🛏️", p: "€65/piece" },
            { t: "Windows & Glazing", d: "Professional window and glazing cleaning. Interior and exterior work. Crystal clear results guaranteed.", i: "🪟", p: "€95/100m²" },
            { t: "Deep Carpet Cleaning", d: "Deep cleaning of carpets and floor coverings. Removes stains and odors. Restores original colors.", i: "🧺", p: "€75/hour" },
            { t: "Post Renovation Cleaning", d: "Thorough cleaning after renovations. Removes dust, debris and pollution. House ready for occupancy.", i: "🏗️", p: "€95/hour" }
        ],
        gallery: [
            { title: "Bathroom Tiles Transformation", icon: "🚿", description: "Dirty and moldy bathroom tiles were completely cleaned with our 120°C steam cleaning. Like new!", before: "https://via.placeholder.com/200x150?text=Dirty+Bathroom", after: "https://via.placeholder.com/200x150?text=Clean+Bathroom" },
            { title: "Kitchen Deep Clean", icon: "🍳", description: "Greasy kitchen surfaces were completely cleaned. All grease and bacteria gone!", before: "https://via.placeholder.com/200x150?text=Dirty+Kitchen", after: "https://via.placeholder.com/200x150?text=Clean+Kitchen" },
            { title: "Sofa Revitalization", icon: "🛋️", description: "Old, stained sofa was made like new. All stains and odors removed.", before: "https://via.placeholder.com/200x150?text=Dirty+Sofa", after: "https://via.placeholder.com/200x150?text=Clean+Sofa" },
            { title: "Floor Transformation", icon: "✨", description: "Dark and dirty floor was cleaned and shining. All dirt and bacteria removed.", before: "https://via.placeholder.com/200x150?text=Dirty+Floor", after: "https://via.placeholder.com/200x150?text=Clean+Floor" },
            { title: "Mattress Deep Clean", icon: "🛏️", description: "Used mattress with allergens was completely cleaned. Now completely clean and hygienic.", before: "https://via.placeholder.com/200x150?text=Dirty+Mattress", after: "https://via.placeholder.com/200x150?text=Clean+Mattress" },
            { title: "Windows Crystal Clear", icon: "🪟", description: "Dirty windows became crystal clear. Perfect view without stains.", before: "https://via.placeholder.com/200x150?text=Dirty+Windows", after: "https://via.placeholder.com/200x150?text=Clean+Windows" }
        ],
        expertise: [
            "🏆 20+ years of experience in steam cleaning and maintenance",
            "👨‍💼 Professionally certified team with expertise",
            "🌍 100% environmentally friendly and ecological cleaning",
            "⚡ Fast and efficient - results in minutes",
            "🧬 Kills 99.9% of bacteria and viruses",
            "💪 Treats all types of surfaces professionally",
            "✅ Guarantee on all work and services",
            "📞 24/7 emergency assistance always available",
            "💰 Competitive prices with best quality",
            "🎯 100% customer satisfaction guaranteed"
        ],
        reviews: [
            { name: "John Smith", date: "March 2024", service: "Steam Cleaning", rating: 5, text: "Fantastic work! My bathroom looks brand new. Very professional and affordable. I'm very satisfied!" },
            { name: "Maria Garcia", date: "February 2024", service: "Emergency Plumber", rating: 5, text: "Quick response to my water leak emergency. The plumber was very skilled, friendly and affordable. Highly recommended!" },
            { name: "Peter Johnson", date: "January 2024", service: "Office Cleaning", rating: 5, text: "Regular visits, always on time, always clean. Our office always looks immaculate. Top service!" },
            { name: "Sophie Martin", date: "December 2023", service: "Mattress Cleaning", rating: 5, text: "Mattress is now completely clean and smells great. My allergies are much less. Absolutely recommended!" },
            { name: "Ahmed Ali", date: "November 2023", service: "Home Cleaning", rating: 5, text: "My entire home is clean! They pay attention to detail. Perfect service. Will definitely return!" },
            { name: "Lisa Wolf", date: "October 2023", service: "Deep Cleaning", rating: 5, text: "Truly impressive! All stubborn stains are gone. It looks like a completely different house!" }
        ],
        articles: [
            { id: 1, title: "Why Steam Cleaning is Eco-Friendly", author: "Puur Team", date: "2024-03-01", readTime: "2 min", content: "Steam cleaning uses only water and heat, no chemicals. This makes it perfect for a green future. Learn more about the benefits..." },
            { id: 2, title: "Tips for Deep Mattress Cleaning", author: "Expert", date: "2024-02-15", readTime: "3 min", content: "Regular cleaning prevents allergies. Learn how to do this at home with simple steps..." },
            { id: 3, title: "Benefits of Professional Cleaning", author: "Team", date: "2024-01-20", readTime: "4 min", content: "Professional services offer guarantees and quality. Discover more about our processes..." }
        ]
    },
    ru: {
        services: [
            { t: "Паровая Очистка 120°C", d: "Профессиональная паровая очистка для всех поверхностей. Убивает 99,9% бактерий без химикатов. Идеально для дома, офиса и гостеприимства.", i: "☁️", p: "€85/час" },
            { t: "Аварийная Сантехника 24/7", d: "Служба аварийной сантехники. Всегда доступна для труб, систем отопления и сантехнических проблем.", i: "🔧", p: "€120/час" },
            { t: "Уборка Офиса", d: "Регулярная уборка офиса с профессиональным оборудованием. Экологичные продукты. Гигиенично и эффективно.", i: "🏢", p: "€45/час" },
            { t: "Уборка Дома", d: "Полная уборка дома сверху вниз. Включая окна, полы, интерьер и все поверхности.", i: "🏡", p: "€35/час" },
            { t: "Horeca / FAVV Ready", d: "Гигиеническая уборка ресторанов. Сертифицировано FAVV и готово к инспекции. Профессионально и быстро.", i: "🍽️", p: "€55/час" },
            { t: "Глубокая Очистка Матрасов", d: "Глубокая паровая очистка матрасов. Полностью удаляет аллергены, бактерии и вредителей. Здоровый сон гарантирован.", i: "🛏️", p: "€65/шт" },
            { t: "Окна и Остекление", d: "Профессиональная очистка окон и остекления. Внутренняя и внешняя работа. Кристально чистый результат гарантирован.", i: "🪟", p: "€95/100m²" },
            { t: "Глубокая Чистка Ковров", d: "Глубокая очистка ковров и напольных покрытий. Удаляет пятна и запахи. Восстанавливает первоначальные цвета.", i: "🧺", p: "€75/час" },
            { t: "Уборка После Ремонта", d: "Тщательная уборка после ремонта. Удаляет пыль, мусор и загрязнения. Дом готов к проживанию.", i: "🏗️", p: "€95/час" }
        ],
        gallery: [
            { title: "Трансформация Плитки в Ванной", icon: "🚿", description: "Грязная и заплесневелая плитка в ванной была полностью очищена с помощью нашей паровой очистки при 120°C. Как новая!", before: "https://via.placeholder.com/200x150?text=Dirty+Bathroom", after: "https://via.placeholder.com/200x150?text=Clean+Bathroom" },
            { title: "Глубокая Уборка Кухни", icon: "🍳", description: "Жирные поверхности кухни были полностью очищены. Весь жир и бактерии исчезли!", before: "https://via.placeholder.com/200x150?text=Dirty+Kitchen", after: "https://via.placeholder.com/200x150?text=Clean+Kitchen" },
            { title: "Оживление Дивана", icon: "🛋️", description: "Старый, испачканный диван был сделан как новый. Все пятна и запахи удалены.", before: "https://via.placeholder.com/200x150?text=Dirty+Sofa", after: "https://via.placeholder.com/200x150?text=Clean+Sofa" },
            { title: "Трансформация Пола", icon: "✨", description: "Темный и грязный пол был очищен и сияет. Весь грязь и бактерии удалены.", before: "https://via.placeholder.com/200x150?text=Dirty+Floor", after: "https://via.placeholder.com/200x150?text=Clean+Floor" },
            { title: "Глубокая Очистка Матраса", icon: "🛏️", description: "Использованный матрас с аллергенами был полностью очищен. Теперь полностью чист и гигиеничен.", before: "https://via.placeholder.com/200x150?text=Dirty+Mattress", after: "https://via.placeholder.com/200x150?text=Clean+Mattress" },
            { title: "Окна Кристально Чистые", icon: "🪟", description: "Грязные окна стали кристально чистыми. Идеальный вид без пятен.", before: "https://via.placeholder.com/200x150?text=Dirty+Windows", after: "https://via.placeholder.com/200x150?text=Clean+Windows" }
        ],
        expertise: [
            "🏆 Более 20 лет опыта в паровой очистке и обслуживании",
            "👨‍💼 Профессионально сертифицированная команда с опытом",
            "🌍 100% экологичная и экологически чистая уборка",
            "⚡ Быстро и эффективно - результаты за минуты",
            "🧬 Убивает 99,9% бактерий и вирусов",
            "💪 Профессионально обрабатывает все типы поверхностей",
            "✅ Гарантия на все работы и услуги",
            "📞 Круглосуточная аварийная помощь всегда доступна",
            "💰 Конкурентные цены с лучшим качеством",
            "🎯 100% customer satisfaction guaranteed"
        ],
        reviews: [
            { name: "Иван Иванов", date: "Март 2024", service: "Паровая Очистка", rating: 5, text: "Отличная работа! Моя ванная выглядит как новая. Очень профессионально и доступно. Я очень доволен!" },
            { name: "Мария Петрова", date: "Февраль 2024", service: "Аварийная Сантехника", rating: 5, text: "Быстрый отклик на утечку воды. Сантехник был очень умелым, дружелюбным и доступным. Рекомендую!" },
            { name: "Петр Сидоров", date: "Январь 2024", service: "Уборка Офиса", rating: 5, text: "Регулярные визиты, всегда вовремя, всегда чисто.   аш офис всегда выглядит безупречно. Отличный сервис!" },
            { name: "София Кузнецова", date: "Декабрь 2023", service: "Очистка Матраса", rating: 5, text: "Матрас теперь полностью чистый и пахнет великолепно. Мои аллергии намного меньше. Абсолютно рекомендую!" },
            { name: "Ахмед Али", date: "Ноябрь 2023", service: "Уборка Дома", rating: 5, text: "Мой дом полностью чистый! Они уделяют внимание деталям. Отличный сервис. Обязательно вернусь!" },
            { name: "Лиза Волк", date: "Октябрь 2023", service: "Глубокая Очистка", rating: 5, text: "Действительно впечатляюще! Все упрямые пятна исчезли. Выглядит как совершенно другой дом!" }
        ],
        articles: [
            { id: 1, title: "Почему Паровая Очистка Экологична", author: "Команда Puur", date: "2024-03-01", readTime: "2 мин", content: "Паровая очистка использует только воду и тепло, без химикатов. Это делает её идеальной для зелёного будущего..." },
            { id: 2, title: "Советы по Глубокой Очистке Матраса", author: "Эксперт", date: "2024-02-15", readTime: "3 мин", content: "Регулярная очистка предотвращает аллергии. Узнайте, как делать это дома..." },
            { id: 3, title: "Преимущества Профессиональной Уборки", author: "Команда", date: "2024-01-20", readTime: "4 мин", content: "Профессиональные услуги предлагают гарантии и качество. Узнайте больше..." }
        ]
    }
};

const DATA = L;