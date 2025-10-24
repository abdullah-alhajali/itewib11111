const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const currentTheme = localStorage.getItem('theme'); 

if (currentTheme) {
    body.classList.add(currentTheme);
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    let theme = 'light-mode';
    if (body.classList.contains('dark-mode')) {
        theme = 'dark-mode';
    }
    localStorage.setItem('theme', theme);
});

// 1. TRANSLATIONS DATA (AR/EN)بيانات الترجمة 

const translations = {
    // Nav & Footer
    'navbar_brand': { ar: 'فعاليات المدينة', en: 'City Events' },
    'nav_home': { ar: 'الرئيسية', en: 'Home' },
    'nav_all_events': { ar: 'كل الفعاليات', en: 'All Events' },
    'nav_event_details': { ar: 'تفاصيل فعالية', en: 'Event Details' },
    'nav_about': { ar: 'عن الدليل', en: 'About' },
    'nav_register': { ar: 'التسجيل', en: 'Register' },
    'nav_contact': { ar: 'اتصل بنا', en: 'Contact Us' },
    'nav_subscribe_btn': { ar: 'اشترك الآن', en: 'Subscribe Now' },
    'footer_site_name': { ar: 'دليل فعاليات المدينة', en: 'City Events Directory' },
    'footer_rights': { ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' },
    'details_btn': { ar: 'التفاصيل', en: 'Details' },
    'checking_status': { ar: 'جاري التحقق...', en: 'Verifying...' },

    // Page Titles
    'index_page_title': { ar: 'الرئيسية - Urban Pulse', en: 'Home - Urban Pulse' },
    'events_page_title': { ar: 'كل الفعاليات - Urban Pulse', en: 'All Events - Urban Pulse' },
    'event_page_title': { ar: 'تفاصيل فعالية - Urban Pulse', en: 'Event Details - Urban Pulse' },
    'about_page_title': { ar: 'عن الدليل - Urban Pulse', en: 'About - Urban Pulse' },
    'register_page_title': { ar: 'التسجيل - Urban Pulse', en: 'Register - Urban Pulse' },
    'contact_page_title': { ar: 'اتصل بنا - فعاليات المدينة', en: 'Contact Us - City Events' },

    // Categories 
    'category_music': { ar: 'موسيقى', en: 'Music' },
    'category_sports': { ar: 'رياضة', en: 'Sports' },
    'category_culture': { ar: 'ثقافة', en: 'Culture' },
    'category_arts': { ar: 'فنون', en: 'Arts' },
    'category_food': { ar: 'طعام', en: 'Food' },
    'category_education': { ar: 'تعليم', en: 'Education' },

    // Cities 
    'city_damascus': { ar: 'دمشق', en: 'Damascus' },
    'city_aleppo': { ar: 'حلب', en: 'Aleppo' },
    'city_tartous': { ar: 'طرطوس', en: 'Tartous' },
    'city_homs': { ar: 'حمص', en: 'Homs' },
    
    // Index Page
    'index_main_title': { ar: 'فعاليات بارزة هذا الاسبوع', en: 'Featured Events This Week' },
    'index_upcoming_title': { ar: 'الفعاليات القادمة', en: 'Upcoming Events' },
    'index_explore_title': { ar: 'استكشف حسب التصنيف', en: 'Explore by Category' },

    // Swiper Cards - Static Cards Translations
    'jazz_night_title': { ar: 'ليلة موسيقى الجاز', en: 'Jazz Music Night' },
    'jazz_night_desc': { ar: 'أمسية مميزة مع ألمع نجوم الجاز.', en: 'A special evening with the brightest jazz stars.' },
    'marathon_title': { ar: 'ماراثون المدينة السنوي', en: 'Annual City Marathon' },
    'marathon_desc': { ar: 'انضم لسباق 10 كيلومترات الخيرية.', en: 'Join the 10km charity race.' },
    'art_exhibition_title': { ar: 'معرض الفن المعاصر', en: 'Contemporary Art Exhibition' },
    'art_exhibition_desc': { ar: 'اكتشف أحدث إبداعات الفن الحديث.', en: 'Discover the latest creations of modern art.' },
    'food_festival_title': { ar: 'مهرجان المأكولات', en: 'Food Festival' },
    'food_festival_desc': { ar: 'تذوق أشهى الأطباق من حول العالم.', en: 'Taste the most delicious dishes from around the world.' },
    'web_workshop_title': { ar: 'ورشة عمل تطوير الويب', en: 'Web Development Workshop' },
    'web_workshop_desc': { ar: 'تعلم أساسيات تطوير المواقع المتقدمة.', en: 'Learn the basics of advanced website development.' },
    'orchestra_title': { ar: 'حفل الأوركسترا', en: 'Orchestra Concert' },
    'orchestra_desc': { ar: 'أمسية كلاسيكية ساحرة.', en: 'A magical classical evening.' },

    // Events Page 
    'events_title': { ar: 'جميع الفعاليات', en: 'All Events' },
    'filter_by_category': { ar: 'التصنيف', en: 'Category' },
    'filter_option_all': { ar: 'الكل', en: 'All' },
    'filter_by_location': { ar: 'الموقع', en: 'Location' },
    'filter_search_location_placeholder': { ar: 'ابحث حسب الموقع...', en: 'Search by location...' },
    'filter_by_date': { ar: 'التاريخ الأقصى', en: 'Max Date' },
    'filter_apply_btn': { ar: 'تطبيق الفلتر', en: 'Apply Filter' },
    'filter_reset_btn': { ar: 'إعادة تعيين', en: 'Reset' },
    'filter_location_helper': { ar: 'يمكنك البحث باسم المدينة بالعربية أو الإنجليزية', en: 'You can search by city name in Arabic or English' },
    'results_count': { ar: 'يتم عرض جميع الفعاليات', en: 'Showing all events' },
    'sort_by_date': { ar: 'ترتيب حسب التاريخ', en: 'Sort by Date' },
    'sort_by_name': { ar: 'ترتيب حسب الاسم', en: 'Sort by Name' },

    // Event Details Page
    'event_details_title': { ar: 'تفاصيل الفعالية', en: 'Event Details' },
    'event_location_label': { ar: 'الموقع:', en: 'Location:' },
    'event_date_label': { ar: 'التاريخ:', en: 'Date:' },
    'event_description_title': { ar: 'عن الفعالية', en: 'About the Event' },
    'event_register_btn': { ar: 'سجل لحضور الفعالية', en: 'Register for the Event' },
    'event_organizer_title': { ar: 'المنظم:', en: 'Organizer:' },
    'event_related_title': { ar: 'فعاليات قد تهمك', en: 'Related Events You Might Like' },
    
    // About Page
    'about_title': { ar: 'عن دليل فعاليات المدينة', en: 'About City Events Directory' },
    'about_lead': { ar: 'هدفنا هو جمع كل الفعاليات الثقافية، الرياضية، والموسيقية و الفنية و التعليمية  في مكان واحد بحيث يسهل على المستخدم رؤية اي فعالية قادمة والامكانية في المشاركة فيها ومعرفة تفاصيلها ووقتها ومكان اقامتها  بالإضافة إلى إمكانية مشاهدة الصور الخاصة بهذه الفعالية .', en: 'Our goal is to gather all cultural, sports, musical, artistic, and educational events in one place so that users can easily see any upcoming event, participate in it, know its details, time, and venue, in addition to the possibility of viewing photos of this event.' },
    'about_team_title': { ar: 'فريق العمل', en: 'Our Team' },
    'about_team_member_1': { ar: '1 _ عبد الله الحاج علي : abd_ullah_296750', en: '1 _ Abdullah Al Haj Ali : abd_ullah_296750' },
    'about_team_member_2': { ar: '2 _ عبد الرحمن الهواش : abdul_rahman_277365', en: '2 _ Abdulrahman Al Hawash : abdul_rahman_277365' },
    'about_team_member_3': { ar: '3 _ غرام بكر : garam_213349', en: '3 _ Gharram Bakr : garam_213349' },
    'about_team_member_4': { ar: '4 _ رغد السيد : raghad_260311', en: '4 _ Raghad Al Sayed : raghad_260311' },
    'about_policies_title': { ar: 'سياسات النشر', en: 'Publishing Policies' },
    'about_policy_1': { ar: 'الفعاليات المضافة يجب أن تحتوي على معلومات صحيحة ودقيقة.', en: 'Added events must contain correct and accurate information.' },
    'about_policy_2': { ar: 'يجب أن تكون الفعاليات ضمن حدود المدينة.', en: 'Events must be within the city limits.' },
    'about_policy_3': { ar: 'يمنع منعًا باتًا إضافة أي محتوى مسيء أو عنصري أو غير لائق.', en: 'It is strictly forbidden to add any offensive, racist, or inappropriate content.' },

    // Contact Page
    'contact_title': { ar: 'اتصل بنا', en: 'Contact Us' },
    'contact_name_label': { ar: 'الاسم:', en: 'Name:' },
    'contact_email_label': { ar: 'البريد الإلكتروني:', en: 'Email:' },
    'contact_message_label': { ar: 'الرسالة:', en: 'Message:' },
    'contact_send_btn': { ar: 'إرسال', en: 'Send' },
    'contact_name_invalid': { ar: 'الرجاء إدخال اسمك (3 أحرف على الأقل).', en: 'Please enter your name (at least 3 characters).' },
    'contact_email_invalid': { ar: 'الرجاء إدخال بريد إلكتروني صالح.', en: 'Please enter a valid email address.' },
    'contact_message_invalid': { ar: 'الرجاء كتابة رسالتك (على الأقل 10 أحرف).', en: 'Please write your message (at least 10 characters).' },
    'contact_success_message': { ar: 'تم إرسال رسالتك بنجاح!', en: 'Your message has been sent successfully!' },

    // Register Page
    'register_title': { ar: 'تسجيل مستخدم جديد', en: 'Register New User' },
    'register_name_label': { ar: 'الاسم الكامل', en: 'Full Name' },
    'register_email_label': { ar: 'البريد الإلكتروني', en: 'Email' },
    'register_password_label': { ar: 'كلمة المرور', en: 'Password' },
    'register_submit_btn': { ar: 'تسجيل', en: 'Register' },
    'register_or_via': { ar: 'أو اشترك عبر', en: 'Or sign up via' },
    'social_facebook': { ar: 'فيسبوك', en: 'Facebook' },
    'social_google': { ar: 'جوجل', en: 'Google' },
    'social_github': { ar: 'جيت هاب', en: 'GitHub' },
    'register_success_message': { ar: 'تم التسجيل بنجاح!', en: 'Registration successful!' },
};



const eventsData = {
    "orkstra-1": {
        title: {
            ar: "حفل موسيقي للأوركسترا السورية الوطنية",
            en: "Concert for the Syrian National Orchestra"
        },
        location: "city_damascus",
        date: "25 سبتمبر 2025",
        description: {
            ar: "مسرح دار الأوبرا، دمشق. تُقام عروض للأوركسترا السورية الوطنية للموسيقا العربية وفرقة قمرانات في دار الأوبرا بشكل دوري لتقديم مقطوعات كلاسيكية وشرقية.",
            en: "Opera House Theatre, Damascus. Performances by the Syrian National Orchestra for Arabic Music and the Qamranat Band are held regularly at the Opera House to present classical and oriental pieces."
        },
        category: "music",
        image: "assets/masrrah.jpg"
    },
    "pospho-r": {
        title: {
            ar: "عرض موسيقي ليالي البوسفور",
            en: "Bosphorus Nights Music Show"
        },
        location: "city_aleppo",
        date: "15 أكتوبر 2025",
        description: {
            ar: "دار الكتب الوطنية - حلب. عرض موسيقي يحتفي بالموسيقى الشرقية وربما يتضمن أنماطاً تركية أو حلبية تقليدية.",
            en: "National Library - Aleppo. A musical show celebrating Oriental music, possibly including traditional Turkish or Aleppine styles."
        },
        category: "music",
        image: "assets/posphor.jpg"
    },
    "maraton-dama": {
        title: {
            ar: "ماراثون دمشق 2025",
            en: "Damascus Marathon 2025"
        },
        location: "city_damascus",
        date: "20 نوفمبر 2025",
        description: {
            ar: "دمشق (ساحة الأمويين - مدينة المعارض - دمشق القديمة). تم تنظيم هذا الماراثون وفق معايير دولية، وتضمن سباقات لمسافات مختلفة (42 كم، 21 كم، 10 كم، و 5 كم).",
            en: "Damascus (Umayyad Square - Fairgrounds - Old Damascus). This marathon was organized according to international standards and included races of various distances (42 km, 21 km, 10 km, and 5 km)."
        },
        category: "sports",
        image: "assets/marathon.jpg"
    },
    "play-ktalya": {
        title: {
            ar: "بطولات الألعاب القتالية والفردية",
            en: "Martial Arts and Individual Sports Championships"
        },
        location: "city_tartous",
        date: "01 سبتمبر 2025",
        description: {
            ar: "تقام بطولات وفعاليات للألعاب الفردية مثل رفع الأثقال، الكاراتيه، تنس الطاولة، والمصارعة بمشاركة أبطال محليين.",
            en: "Championships and events for individual sports such as weightlifting, karate, table tennis, and wrestling are held with the participation of local champions."
        },
        category: "sports",
        image: "assets/ktal.jpg"
    },
    "food-festival1": {
        title: {
            ar: "فود إكسبو 2025 (Food Expo)",
            en: "Food Expo 2025"
        },
        location: "city_damascus",
        date: "05 ديسمبر 2025",
        description: {
            ar: "مدينة المعارض، دمشق. المعرض العربي الدولي للصناعات الغذائية والتعبئة والتغليف. يشارك فيه مئات الشركات المحلية والعربية والدولية، ويهدف لتسويق المنتجات وعقد صفقات التصدير.",
            en: "Fairgrounds, Damascus. The Arab International Exhibition for Food Industries and Packaging. Hundreds of local, Arab, and international companies participate, aiming to market products and conclude export deals."
        },
        category: "food",
        image: "assets/fodexpo.jpg"
    },
    "food-festival2": {
        title: {
            ar: "فودكس 2025 (Foodex)",
            en: "Foodex 2025"
        },
        location: "city_damascus",
        date: "10 يناير 2026",
        description: {
            ar: "معرض متخصص آخر في الصناعات الغذائية والضيافة والتغليف، ويسعى لتعزيز الاستثمار في هذا القطاع.",
            en: "Another specialized exhibition in the food, hospitality, and packaging industries, seeking to promote investment in this sector."
        },
        category: "food",
        image: "assets/foodx.jpg"
    },
    "iceit-1": {
        title: {
            ar: "المؤتمر الدولي لتكنولوجيا التعليم (ICEIT)",
            en: "International Conference on Educational Technology (ICEIT)"
        },
        location: "city_damascus",
        date: "15 يناير 2026",
        description: {
            ar: "يركز على الابتكار في طرق التدريس، التعلم الإلكتروني، ودمج التكنولوجيا في العملية التعليمية.",
            en: "Focuses on innovation in teaching methods, e-learning, and the integration of technology into the educational process."
        },
        category: "education",
        image: "assets/iceit.png"
    },
    "ai-ai2": {
        title: {
            ar: "مؤتمرات الذكاء الاصطناعي وعلوم الحاسوب",
            en: "Artificial Intelligence and Computer Science Conferences"
        },
        location: "city_damascus",
        date: "20 يناير 2026",
        description: {
            ar: "جلسات متخصصة في الذكاء الاصطناعي، تعلم الآلة (Machine Learning)، الأمن السيبراني، والتطبيقات التكنولوجية في التعليم.",
            en: "Specialized sessions on artificial intelligence, machine learning, cybersecurity, and technological applications in education."
        },
        category: "education",
        image: "assets/ai.jpg"
    },
    "colaj-art": {
        title: {
            ar: "ورشة عمل فنية (كولاج)",
            en: "Art Workshop (Collage)"
        },
        location: "city_damascus",
        date: "25 يناير 2026",
        description: {
            ar: "نادي ألبيرتو اليسوعي، مدينة جرمانا (ريف دمشق). ورشة عمل بعنوان قصاصات من الذاكرة، تستهدف المهتمين بفن الكولاج والتعبير الفني بالقصاصات والأوراق الملونة.",
            en: "Alberto Jesuit Club, Jaramana City (Damascus countryside). A workshop titled 'Scraps of Memory,' targeting those interested in collage art and artistic expression with scraps and colored papers."
        },
        category: "arts",
        image: "assets/ksast.jpg"
    },
    "salam-hoar": {
        title: {
            ar: "أنشطة توعوية حول الحوار والسلام",
            en: "Awareness Activities on Dialogue and Peace"
        },
        location: "city_homs",
        date: "30 يناير 2026",
        description: {
            ar: "مبادرات لتعزيز التماسك الاجتماعي وثقافة الحوار وبناء السلام، تستهدف مختلف فئات المجتمع بالتعاون مع جهات أهلية ورسمية.",
            en: "Initiatives to enhance social cohesion, culture of dialogue, and peacebuilding, targeting various segments of society in cooperation with civil and official bodies."
        },
        category: "culture",
        image: "assets/salam.jpg"
    },
    "marathon-1": {
        title: {
            ar: "ماراثون المدينة السنوي",
            en: "Annual City Marathon"
        },
        location: "city_tartous",
        date: "05 فبراير 2026",
        description: {
            ar: "ماراثون سنوي يجمع محبي الرياضة من جميع الأعمار للمشاركة في سباق يحفز على النشاط البدني والصحة العامة.",
            en: "An annual marathon that brings together sports enthusiasts of all ages to participate in a race that promotes physical activity and public health."
        },
        category: "sports",
        image: "assets/marath.jpg"
    },
    "fn-almoathr": {
        title: {
            ar: "معرض الفن المعاصر",
            en: "Contemporary Art Exhibition"
        },
        location: "city_damascus",
        date: "10 فبراير 2026",
        description: {
            ar: "معرض فني يضم أعمالاً لفنانين محليين وعالميين تركز على التعبير الحديث والابتكار في الفنون البصرية.",
            en: "An art exhibition featuring works by local and international artists focusing on modern expression and innovation in visual arts."
        },
        category: "arts",
        image: "assets/moasr.jpg"
    },
    "mhrja-n": {
        title: {
            ar: "مهرجان المأكولات",
            en: "Food Festival"
        },
        location: "city_aleppo",
        date: "15 فبراير 2026",
        description: {
            ar: "مهرجان يحتفي بالمأكولات التقليدية والعالمية، يضم عروض طهي حية وأجنحة لمنتجات غذائية متنوعة.",
            en: "A festival celebrating traditional and international cuisines, featuring live cooking shows and pavilions for various food products."
        },
        category: "food",
        image: "assets/makolat.jpg"
    },
    "wib-1": {
        title: {
            ar: "ورشة عمل تطوير الويب",
            en: "Web Development Workshop"
        },
        location: "city_damascus",
        date: "20 فبراير 2026",
        description: {
            ar: "ورشة عمل مكثفة تركز على أحدث تقنيات تطوير الويب الأمامية والخلفية (Full Stack).",
            en: "An intensive workshop focusing on the latest front-end and back-end (Full Stack) web development technologies."
        },
        category: "education",
        image: "assets/web.jpg"
    },
    "jaz-1": {
        title: {
            ar: "ليلة موسيقى الجاز",
            en: "Jazz Music Night"
        },
        location: "city_damascus",
        date: "15 ديسمبر 2025",
        description: {
            ar: "أمسية موسيقية حية مع فرقة جاز محترفة، تقديم مقطوعات جاز كلاسيكية وعصرية.",
            en: "Live musical evening with a professional jazz band, presenting classic and contemporary jazz pieces."
        },
        category: "music",
        image: "assets/jaz (1).jpg"
    }
};

// 3. CORE TRANSLATION & EVENT LOGIC 
function applyTranslations(lang) {
    document.querySelectorAll('[data-translate-key]').forEach(element => {
        const key = element.getAttribute('data-translate-key');
        if (translations[key] && translations[key][lang]) {
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.setAttribute('placeholder', translations[key][lang]);
            } else {
                element.textContent = translations[key][lang];
                if (element.tagName === 'TITLE') {
                    document.title = translations[key][lang];
                }
            }
        }
    });

    document.querySelectorAll('.invalid-feedback').forEach(feedbackDiv => {
        const key = feedbackDiv.getAttribute('data-translate-key');
        if (translations[key] && translations[key][lang]) {
            feedbackDiv.textContent = translations[key][lang];
        }
    });

    translateStaticCards(lang);

    if (document.getElementById('event-details-container')) {
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = urlParams.get('id');
        const event = eventsData[eventId];
        
        if (event) {
            const eventTitle = document.getElementById('event-title');
            const eventLocation = document.getElementById('event-location');
            const eventCategory = document.getElementById('event-category');
            const eventDescription = document.getElementById('event-description');
            
            if (eventTitle) eventTitle.textContent = event.title[lang];
            if (eventLocation) eventLocation.textContent = translations[event.location][lang];
            if (eventCategory) eventCategory.textContent = translations[`category_${event.category}`][lang];
            if (eventDescription) eventDescription.textContent = event.description[lang];
            
            document.title = `${event.title[lang]} - ${translations['event_page_title'][lang].split(' - ')[1]}`;
        }
    }
    
    if (typeof initializeSwiper === 'function') {
        initializeSwiper();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('event-details-container') && window.location.pathname.includes('event.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = urlParams.get('id');
        
        if (eventId && eventsData[eventId]) {
            setTimeout(() => {
                window.loadEventDetails();
            }, 100);
        } else {
            showEventNotFound(document.documentElement.getAttribute('lang') || 'ar');
        }
    }
});

function translateStaticCards(lang) {
    const swiperCards = document.querySelectorAll('.swiper-slide .card');
    swiperCards.forEach(card => {
        const title = card.querySelector('.card-title');
        const text = card.querySelector('.card-text');
        
        if (title && title.hasAttribute('data-translate-key')) {
            const key = title.getAttribute('data-translate-key');
            if (translations[key] && translations[key][lang]) {
                title.textContent = translations[key][lang];
            }
        }
        
        if (text && text.hasAttribute('data-translate-key')) {
            const key = text.getAttribute('data-translate-key');
            if (translations[key] && translations[key][lang]) {
                text.textContent = translations[key][lang];
            }
        }
    });
    const relatedCards = document.querySelectorAll('.related-events .card');
    relatedCards.forEach(card => {
        const title = card.querySelector('.card-title');
        const text = card.querySelector('.card-text');
        
        if (title && title.hasAttribute('data-translate-key')) {
            const key = title.getAttribute('data-translate-key');
            if (translations[key] && translations[key][lang]) {
                title.textContent = translations[key][lang];
            }
        }
        
        if (text && text.hasAttribute('data-translate-key')) {
            const key = text.getAttribute('data-translate-key');
            if (translations[key] && translations[key][lang]) {
                text.textContent = translations[key][lang];
            }
        }
    });
}

const langToggle = document.getElementById('langToggle');
const html = document.documentElement; 

let currentLang = localStorage.getItem('lang') || 'ar'; 

function updateLangUI(lang) {
    let dir = 'rtl';
    let flag = '🇸🇾'; 

    if (lang === 'en') {
        dir = 'ltr';
        flag = '🇺🇸'; 
        localStorage.setItem('lang', 'en');
    } else {
        localStorage.setItem('lang', 'ar');
    }

    html.setAttribute('lang', lang);
    html.setAttribute('dir', dir);
    
    if (langToggle) {
        langToggle.textContent = flag;
    }

    applyTranslations(lang);
}

updateLangUI(currentLang);

if (langToggle) {
    langToggle.addEventListener('click', () => {
        currentLang = html.getAttribute('lang') === 'ar' ? 'en' : 'ar';
        updateLangUI(currentLang);
    });
}

window.loadEventDetails = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('id');
    const event = eventsData[eventId];
    const lang = document.documentElement.getAttribute('lang') || 'ar';

    const loadingSpinner = document.getElementById('loading-spinner');
    const eventDetailsContainer = document.getElementById('event-details-container');
    const relatedEventsSection = document.getElementById('related-events-section');
    const errorMessage = document.getElementById('error-message');
    
    if (loadingSpinner) loadingSpinner.style.display = 'block';
    if (eventDetailsContainer) eventDetailsContainer.style.display = 'none';
    if (relatedEventsSection) relatedEventsSection.style.display = 'none';
    if (errorMessage) errorMessage.style.display = 'none';

    setTimeout(() => {
        if (event) {
            const eventHtml = `
                <h1 class="text-center mb-4" data-translate-key="event_details_title">تفاصيل الفعالية</h1>
                <div class="row">
                    <div class="col-md-6 mb-4">
                        <img src="${event.image}" class="img-fluid rounded shadow-lg" alt="${event.title[lang]}" id="event-image" onerror="this.src='assets/placeholder.jpg'">
                    </div>
                    <div class="col-md-6 mb-4">
                        <h2 id="event-title" class="mb-4">${event.title[lang]}</h2>
                        <p class="lead"><strong data-translate-key="event_location_label">الموقع:</strong> <span id="event-location">${translations[event.location][lang]}</span></p>
                        <p class="lead"><strong data-translate-key="event_date_label">التاريخ:</strong> <span id="event-date">${event.date}</span></p>
                        
                        <div class="mb-4">
                            <span class="badge bg-primary" id="event-category">${translations[`category_${event.category}`][lang]}</span>
                        </div>
                        
                        <h4 class="mt-4" data-translate-key="event_description_title">عن الفعالية</h4>
                        <p id="event-description" class="lead">${event.description[lang]}</p>
                        
                        <div class="mt-5">
                            <a href="Register.html" class="btn btn-lg btn-success w-100" data-translate-key="event_register_btn">سجل لحضور الفعالية</a>
                        </div>
                    </div>
                </div>
            `;
            
            if (eventDetailsContainer) {
                eventDetailsContainer.innerHTML = eventHtml;
                eventDetailsContainer.style.display = 'block';
            }
            
            document.title = `${event.title[lang]} - ${translations['event_page_title'][lang].split(' - ')[1]}`;
            
            loadRelatedEvents(event.category, eventId);
            
            if (loadingSpinner) loadingSpinner.style.display = 'none';
            
        } else {
            showEventound(lang);
        }
    }, 500);
};
function showEventNotFound(lang) {
    const loadingSpinner = document.getElementById('loading-spinner');
    const eventDetailsContainer = document.getElementById('event-details-container');
    
    if (loadingSpinner) loadingSpinner.style.display = 'none';
    
    if (eventDetailsContainer) {
        eventDetailsContainer.style.display = 'block';
        eventDetailsContainer.innerHTML = `
            <div class="alert alert-danger text-center">
                <h4>${lang === 'ar' ? 'لم يتم العثور على الفعالية' : 'Event Not Found'}</h4>
                <p class="mb-0">${lang === 'ar' ? 'الرجاء التأكد من رابط الفعالية' : 'Please check the event link'}</p>
                <a href="events.html" class="btn btn-primary mt-3">${lang === 'ar' ? 'العودة إلى جميع الفعاليات' : 'Back to All Events'}</a>
            </div>
        `;
    }
}

function loadRelatedEvents(category, currentEventId) {
    const relatedEventsSection = document.getElementById('related-events-section');
    const relatedEventsContainer = document.getElementById('related-events-container');
    
    if (!relatedEventsSection || !relatedEventsContainer) return;

    const lang = document.documentElement.getAttribute('lang') || 'ar';
    
    const relatedEvents = Object.entries(eventsData)
        .filter(([id, event]) => event.category === category && id !== currentEventId)
        .slice(0, 4); 

    if (relatedEvents.length === 0) {
        relatedEventsContainer.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-muted">${lang === 'ar' ? 'لا توجد فعاليات ذات صلة' : 'No related events found'}</p>
            </div>
        `;
    } else {
        let relatedHtml = '';
        relatedEvents.forEach(([id, event]) => {
            relatedHtml += `
                <div class="col">
                    <div class="card event-card h-100">
                        <img src="${event.image}" class="card-img-top" alt="${event.title[lang]}" onerror="this.src='assets/placeholder.jpg'">
                        <div class="card-body">
                            <h5 class="card-title">${event.title[lang]}</h5>
                            <p class="card-text text-muted small">
                                <i class="bi bi-geo-alt"></i> ${translations[event.location][lang]}
                            </p>
                            <p class="card-text text-muted small">
                                <i class="bi bi-calendar"></i> ${event.date}
                            </p>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <span class="badge bg-success">${translations[`category_${event.category}`][lang]}</span>
                                <a href="event.html?id=${id}" class="btn btn-sm btn-outline-primary" data-translate-key="details_btn">${translations['details_btn'][lang]}</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        relatedEventsContainer.innerHTML = relatedHtml;
    }
    
    relatedEventsSection.style.display = 'block';
}

if (document.getElementById('event-details-container')) {
    loadEventDetails();
}

window.generateEventCards = function(cardIds, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    
    const lang = document.documentElement.getAttribute('lang') || 'ar';

    cardIds.forEach(id => {
        const event = eventsData[id];
        if (event) {
            const cardHtml = `
                <div class="col card-filter-item" data-category="${event.category}" data-date="${event.date}" data-location="${event.location}" data-id="${id}">
                    <div class="card event-card h-100">
                        <img src="${event.image}" class="card-img-top" alt="${event.title[lang]}" loading="lazy" onerror="this.src='assets/placeholder.jpg'">
                        <div class="card-body">
                            <span class="badge bg-success mb-2">${translations[`category_${event.category}`][lang]}</span>
                            <h5 class="card-title">${event.title[lang]}</h5>
                            <p class="card-text text-muted small">
                                <i class="bi bi-geo-alt"></i> ${translations[event.location][lang]}
                            </p>
                            <p class="card-text text-muted small">
                                <i class="bi bi-calendar"></i> ${event.date}
                            </p>
                            <div class="mt-auto">
                                <a href="event.html?id=${id}" class="btn btn-sm btn-success w-100">${translations['details_btn'][lang]}</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += cardHtml;
        }
    });
};

if (document.getElementById('cards-container') && (window.location.pathname.includes('index.html') || window.location.pathname.includes('/'))) {
    window.generateEventCards(['pospho-r', 'maraton-dama', 'play-ktalya', 'salam-hoar'], 'cards-container');
}

if (document.getElementById('cards-container') && window.location.pathname.includes('events.html')) {
    window.generateEventCards(Object.keys(eventsData), 'cards-container');
}

window.filterCards = function() {
    const lang = document.documentElement.getAttribute('lang') || 'ar';
    const categoryFilter = document.getElementById('category-filter').value;
    const locationFilterValue = document.getElementById('location-filter').value.trim().toLowerCase();
    const dateFilter = document.getElementById('date-filter').value;
    const cards = document.querySelectorAll('.card-filter-item');

    let locationFilterKey = null;
    
    if (locationFilterValue) {
        for (const key in translations) {
            if (key.startsWith('city_')) {
                const cityNameAr = translations[key]['ar'].toLowerCase();
                const cityNameEn = translations[key]['en'].toLowerCase();
                
                if (cityNameAr.includes(locationFilterValue) || cityNameEn.includes(locationFilterValue)) {
                    locationFilterKey = key;
                    break;
                }
            }
        }
    }

    let visibleCount = 0;
    
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const cardLocationKey = card.getAttribute('data-location');
        const cardDate = card.getAttribute('data-date');
        
        let show = true;

        if (categoryFilter !== 'all' && cardCategory !== categoryFilter) {
            show = false;
        }

        if (locationFilterKey && cardLocationKey !== locationFilterKey) {
            show = false;
        } else if (locationFilterValue && !locationFilterKey) {
            show = false;
        }

        if (dateFilter) {
            const standardDate = convertToStandardDate(cardDate, lang);
            if (standardDate > dateFilter) {
                show = false;
            }
        }

        if (show) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    const noResultsElement = document.getElementById('no-results');
    if (noResultsElement) {
        if (visibleCount === 0) {
            noResultsElement.style.display = 'block';
            noResultsElement.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-search display-1 text-muted mb-3"></i>
                    <h4 class="text-muted">${lang === 'ar' ? 'لا توجد نتائج' : 'No results found'}</h4>
                    <p class="text-muted">${lang === 'ar' ? 'جرب تغيير معايير البحث' : 'Try changing your search criteria'}</p>
                </div>
            `;
        } else {
            noResultsElement.style.display = 'none';
        }
    }

    updateResultsCount();
    updateActiveFilters();
};

function convertToStandardDate(dateString, lang) {
    if (lang === 'en') {
        try {
            const date = new Date(dateString);
            if (!isNaN(date.getTime())) {
                return date.toISOString().split('T')[0];
            }
        } catch (error) {
            console.error('Error parsing English date:', error);
        }
        return '2030-12-31';
    }
    
    const arabicMonths = {
        'يناير': '01',
        'فبراير': '02',
        'مارس': '03',
        'أبريل': '04',
        'مايو': '05',
        'يونيو': '06',
        'يوليو': '07',
        'أغسطس': '08',
        'سبتمبر': '09',
        'أكتوبر': '10',
        'نوفمبر': '11',
        'ديسمبر': '12'
    };
    
    try {
        const parts = dateString.split(' ');
        if (parts.length >= 3) {
            const day = parts[0].padStart(2, '0');
            const month = arabicMonths[parts[1]] || '01';
            const year = parts[2];
            
            return `${year}-${month}-${day}`;
        }
    } catch (error) {
        console.error('Error converting date:', error);
    }
    
    return '2030-12-31';
}

window.resetFilters = function() {
    document.getElementById('category-filter').value = 'all';
    document.getElementById('location-filter').value = '';
    document.getElementById('date-filter').value = '';
    window.filterCards();
};

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('category-filter')) {
        document.getElementById('category-filter').addEventListener('change', window.filterCards);
        document.getElementById('location-filter').addEventListener('input', window.filterCards);
        document.getElementById('date-filter').addEventListener('change', window.filterCards);
        
        const resetButton = document.getElementById('reset-filters');
        if (resetButton) {
            resetButton.addEventListener('click', window.resetFilters);
        }
        
        setTimeout(() => {
            window.filterCards();
        }, 100);
    }
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        const formContainer = document.querySelector('.contact-form-container');
        let isValid = true;
        const lang = document.documentElement.getAttribute('lang') || 'ar';

        document.getElementById('name').classList.remove('is-invalid');
        document.getElementById('email').classList.remove('is-invalid');
        document.getElementById('message').classList.remove('is-invalid');

        if (name.length < 3) {
            document.getElementById('name').classList.add('is-invalid');
            isValid = false;
        }

        if (!email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)) {
            document.getElementById('email').classList.add('is-invalid');
            isValid = false;
        }

        if (message.length < 10) {
            document.getElementById('message').classList.add('is-invalid');
            isValid = false;
        }

        if (isValid) {
            const successMessageHtml = 
                `<div class="alert alert-success text-center" role="alert">
                    ${translations['contact_success_message'][lang]}
                </div>`;
            formContainer.innerHTML = successMessageHtml;
        }
    });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const lang = document.documentElement.getAttribute('lang') || 'ar';

        const successMessageText = translations['register_success_message'][lang];
        
        
        document.getElementById('registerMessage').innerHTML = 
            `<div class="alert alert-success" role="alert">${successMessageText}</div>`;
        registerForm.reset();
    });
}

function initializeSwiper() {
    const lang = document.documentElement.getAttribute('lang') || 'ar';
    const isRTL = lang === 'ar';
    
    if (typeof Swiper !== 'undefined') {
        const swiper = new Swiper('.upcomingSwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
            rtl: isRTL,
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (typeof Swiper !== 'undefined' && document.querySelector('.upcomingSwiper')) {
        initializeSwiper();
    }
});

function updateResultsCount() {
    const visibleCards = document.querySelectorAll('.card-filter-item[style="display: block"]').length;
    const totalCards = document.querySelectorAll('.card-filter-item').length;
    const lang = document.documentElement.getAttribute('lang') || 'ar';
    
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        if (visibleCards === totalCards) {
            resultsCount.textContent = lang === 'ar' 
                ? `عرض جميع الفعاليات (${totalCards})` 
                : `Showing all events (${totalCards})`;
        } else {
            resultsCount.textContent = lang === 'ar' 
                ? `عرض ${visibleCards} من ${totalCards} فعالية` 
                : `Showing ${visibleCards} of ${totalCards} events`;
        }
    }
}

function updateActiveFilters() {
    const activeFilters = document.getElementById('active-filters');
    const categoryFilter = document.getElementById('category-filter').value;
    const locationFilter = document.getElementById('location-filter').value;
    const dateFilter = document.getElementById('date-filter').value;
    const lang = document.documentElement.getAttribute('lang') || 'ar';
    
    if (!activeFilters) return;
    
    activeFilters.innerHTML = '';
    
    if (categoryFilter !== 'all') {
        const categoryName = document.querySelector(`#category-filter option[value="${categoryFilter}"]`).textContent;
        activeFilters.innerHTML += `
            <span class="badge bg-primary">
                ${lang === 'ar' ? 'التصنيف: ' : 'Category: '}${categoryName}
                <button type="button" class="btn-close btn-close-white ms-1" onclick="clearFilter('category')"></button>
            </span>
        `;
    }
    
    if (locationFilter) {
        activeFilters.innerHTML += `
            <span class="badge bg-success">
                ${lang === 'ar' ? 'المكان: ' : 'Location: '}${locationFilter}
                <button type="button" class="btn-close btn-close-white ms-1" onclick="clearFilter('location')"></button>
            </span>
        `;
    }
    
    if (dateFilter) {
        activeFilters.innerHTML += `
            <span class="badge bg-warning text-dark">
                ${lang === 'ar' ? 'التاريخ: ' : 'Date: '}${dateFilter}
                <button type="button" class="btn-close ms-1" onclick="clearFilter('date')"></button>
            </span>
        `;
    }
}

window.clearFilter = function(filterType) {
    if (filterType === 'category') {
        document.getElementById('category-filter').value = 'all';
    } else if (filterType === 'location') {
        document.getElementById('location-filter').value = '';
    } else if (filterType === 'date') {
        document.getElementById('date-filter').value = '';
    }
    window.filterCards();
};

window.sortCards = function(sortBy) {
    const container = document.getElementById('cards-container');
    if (!container) return;
    
    const cards = Array.from(container.getElementsByClassName('card-filter-item'));
    const lang = document.documentElement.getAttribute('lang') || 'ar';
    
    cards.sort((a, b) => {
        if (sortBy === 'date') {
            const dateA = new Date(convertToStandardDate(a.getAttribute('data-date'), lang));
            const dateB = new Date(convertToStandardDate(b.getAttribute('data-date'), lang));
            return dateA - dateB;
        } else if (sortBy === 'name') {
            const titleA = a.querySelector('.card-title').textContent.toLowerCase();
            const titleB = b.querySelector('.card-title').textContent.toLowerCase();
            return titleA.localeCompare(titleB);
        }
        return 0;
    });
    
    container.innerHTML = '';
    cards.forEach(card => {
        container.appendChild(card);
    });
    
    updateResultsCount();
};

document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('error', function(e) {
        if (e.target.tagName === 'IMG') {
            e.target.src = 'assets/placeholder.jpg';
        }
    }, true);
});