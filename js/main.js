
(function () {
    const heroSlides = [
    {
        ar: {
        title: 'نُمكّن العمل التطوعي بحلول رقمية مجانية',
        desc: 'مبادرة ديجيدان للتحول الرقمي تعمل بروح الفريق المستقل لخدمة المجتمع السوداني، عبر بناء مواقع ومنصات رقمية مجانية للمبادرات غير الربحية.'
        },
        en: {
        title: 'Empowering Voluntary Work With Free Digital Solutions',
        desc: 'DigiDan Initiative serves the Sudanese community independently by building free websites and digital platforms for non-profit initiatives.'
        }
    },
    {
        ar: {
        title: 'نجسِر الفجوة بين التعليم الأكاديمي وسوق العمل',
        desc: 'نوفّر بيئة تطبيقية حقيقية تصقل مهارات طلاب التقنية عبر الممارسة العملية، وتمنح كل عضو سجل أعمال احترافياً وموثقاً.'
        },
        en: {
        title: 'Bridging Academic Learning & Tech Careers',
        desc: 'We provide a hands-on, real-world environment that sharpens tech students’ skills through project-based learning and verified portfolios.'
        }
    },
    {
        ar: {
        title: 'نرسّخ الاستدامة الرقمية والحوكمة التقنية',
        desc: 'نلتزم بتقديم خدمات برمجية وتصميمية متكاملة مع صيانة مجانية لمدة 3 أشهر وتسليم آمن وكامل لكافة مفاتيح المواقع للمبادرات المستفيدة.'
        },
        en: {
        title: 'Building Digital Sustainability & Governance',
        desc: 'We deliver complete web and design solutions with 3 months of free post-launch maintenance and full, secure handover to beneficiary initiatives.'
        }
    }
    ];

    const showcaseSlides = [
    {
        img: 'assets/impact_highlights_websites_01.gif',
        ar: {
        badge: 'التمكين الرقمي المجاني',
        title: 'مواقع ومنصات احترافية للمبادرات غير الربحية',
        desc: 'نصمم ونطوّر مواقع تعريفية ومنصات رقمية متجاوبة للمبادرات والمنظمات الصغيرة والمتوسطة في السودان مجاناً بالكامل مع 3 أشهر صيانة بعد الإطلاق.'
        },
        en: {
        badge: 'Free Digital Empowerment',
        title: 'Professional Websites for Non-Profit Initiatives',
        desc: 'We design and build responsive portfolios and digital platforms for small and medium non-profits in Sudan completely free with 3 months of post-launch support.'
        }
    },
    {
        img: 'assets/impact_highlights_dev_01.gif',
        ar: {
        badge: 'التعلم بالممارسة',
        title: 'تأهيل الكفاءات الطلابية لسوق العمل التقني',
        desc: 'يعمل المتطوعون ضمن فرق متخصصة (Front-End، Back-End، UI/UX، والأمن السيبراني) بنظام توزيع عادل يدمج الأعضاء الجدد مع ذوي الخبرة.'
        },
        en: {
        badge: 'Project-Based Learning',
        title: 'Equipping Tech Students for the Job Market',
        desc: 'Volunteers collaborate across specialized teams (Front-End, Back-End, UI/UX, Cybersecurity) under a fair circular queue pairing juniors with experienced peers.'
        }
    },
    {
        img: 'assets/impact_highlights_certificate_01.gif',
        ar: {
        badge: 'توثيق وحوكمة',
        title: 'شهادات موثقة وسجل أعمال لكل متطوع',
        desc: 'يحصل الأعضاء على توثيق رسمي لإسهاماتهم، وشهادة خبرة وتطوع، وتوصية مهنية على LinkedIn عند إتمام المشاريع بنجاح.'
        },
        en: {
        badge: 'Verified Growth',
        title: 'Certified Experience & Portfolios for Every Member',
        desc: 'Members receive official contribution documentation, verified volunteering certificates, and LinkedIn recommendations upon project completion.'
        }
    }
    ];

    const objectivesData = [
    {
        num: '01',
        icon: 'globe',
        color: 'sky',
        ar: { title: 'منصات مجانية للمبادرات', desc: 'تصميم وتطوير مواقع إلكترونية تعريفية ومنصات رقمية للمبادرات والمنظمات غير الربحية الصغيرة والمتوسطة في السودان مجاناً.' },
        en: { title: 'Free Platforms for Non-Profits', desc: 'Designing and developing free, informative portfolios and digital platforms for small and medium-sized non-profits in Sudan.' }
    },
    {
        num: '02',
        icon: 'laptop-code',
        color: 'turq',
        ar: { title: 'جَسر التعليم بسوق العمل', desc: 'جَسر الهُوّة بين التعليم الأكاديمي النظري ومتطلبات سوق العمل التقني عبر الممارسة العملية.' },
        en: { title: 'Project-Based Learning', desc: 'Bridging the gap between theoretical academic education and tech job market demands through real-world practice.' }
    },
    {
        num: '03',
        icon: 'shield-halved',
        color: 'sky',
        ar: { title: 'الاستدامة والحوكمة التقنية', desc: 'ترسيخ ثقافة الاستدامة الرقمية والحوكمة التقنية داخل مؤسسات المجتمع المدني.' },
        en: { title: 'Digital Sustainability', desc: 'Establishing a culture of digital sustainability and technical governance within civil society organizations.' }
    },
    {
        num: '04',
        icon: 'briefcase',
        color: 'turq',
        ar: { title: 'سجل أعمال موثّق للأعضاء', desc: 'بناء سجل أعمال احترافي وموثّق لكل عضو متطوع يعزّز فرصه المهنية مستقبلاً.' },
        en: { title: 'Verified Member Portfolios', desc: 'Building a verified, professional portfolio for each volunteer member to enhance future career prospects.' }
    }
    ];

    const divisionsData = [
    {
        icon: 'code',
        color: 'sky',
        ar: {
        title: 'رئيس قطاع التطوير',
        desc: 'يشرف على العمليات التقنية وتوزيع المهام البرمجية والتصميمية.',
        teams: ['الواجهة الأمامية (Front-End)', 'الواجهة الخلفية (Back-End)', 'تصميم الواجهات (UI/UX Design)', 'الأمن السيبراني (Cybersecurity)']
        },
        en: {
        title: 'Head of Development',
        desc: 'Supervises technical operations and allocates programming and design tasks.',
        teams: ['Front-End', 'Back-End', 'UI/UX Design', 'Cybersecurity']
        }
    },
    {
        // icon: 'microphone',
        // icon: 'magnifying-glass-chart',
        icon: 'bullhorn',
        color: 'turq',
        ar: {
        title: 'رئيس قطاع التسويق والعلاقات العامة',
        desc: 'يشرف على الواجهة الخارجية للمبادرة واستقطاب المستفيدين والهوية الإعلامية.',
        teams: ['العلاقات العامة والشراكات', 'تصميم الجرافيك (Graphic Design)', 'المونتاج (Video Editing)', 'إدارة منصات التواصل']
        },
        en: {
        title: 'Head of Marketing & PR',
        desc: 'Supervises external presence, beneficiary acquisition, and media identity.',
        teams: ['PR & Partnerships', 'Graphic Design', 'Video Editing', 'Social Media Administration']
        }
    },
    {
        icon: 'users',
        color: 'sky',
        ar: {
        title: 'رئيس قطاع الموارد البشرية وضمان الجودة',
        desc: 'استقطاب الكفاءات الطلابية، إدارة النقاط والشهادات، ومراجعة جودة المخرجات.',
        teams: ['وحدة المتابعة (Talent & Performance)', 'وحدة ضمان الجودة (Quality Assurance)']
        },
        en: {
        title: 'Head of People & QA',
        desc: 'Recruits student talent, manages scoring & certificates, and reviews output quality.',
        teams: ['Performance Unit', 'Quality Assurance Unit']
        }
    }
    ];

    const charterContent = {
    members: {
        ar: {
        leftTitle: 'شروط الانضمام والعضوية',
        leftItems: [
            'أن يكون المتقدم طالباً جامعياً أو حديث التخرج في مجال تقني أو إبداعي أو إداري.',
            'اجتياز التقييم الفني أو الإبداعي المصغر (Mini-Task) لإثبات الجدية والقدرة.',
            'الالتزام الكامل بقيم المبادرة ولوائحها الداخلية والمواعيد الزمنية.'
        ],
        rightTitle: 'مزايا وحقوق الأعضاء',
        rightItems: [
            'فرصة عادلة للمشاركة في مشاريع حقيقية بنظام التوزيع الدوري العادل.',
            'التوثيق الرسمي لحقوق الأعضاء في المشاريع المنجزة.',
            'شهادة خبرة وتطوع موثقة وتوصية مهنية على LinkedIn عند إتمام المشروع، وأهلية الترشح للقيادة.'
        ]
        },
        en: {
        leftTitle: 'Membership Criteria',
        leftItems: [
            'University student or recent graduate in a relevant technical, creative, or administrative field.',
            'Pass a mini technical or creative evaluation (Mini-Task) to demonstrate capability.',
            'Full compliance with initiative values, internal bylaws, and deadlines.'
        ],
        rightTitle: 'Member Benefits & Rights',
        rightItems: [
            'Fair participation in real-world projects via Circular Queue distribution.',
            'Official documentation of contributions to completed projects.',
            'Verified volunteering certificate, LinkedIn recommendation, and eligibility to run for leadership.'
        ]
        }
    },
    beneficiaries: {
        ar: {
        leftTitle: 'سياسات المبادرات المستفيدة',
        leftItems: [
            'تُقدم خدمات التصميم والبرمجة مجاناً بالكامل للمبادرات غير الربحية.',
            'تلتزم المبادرة المستفيدة بتوفير المواد النصية والمرئية وتغطية حجز النطاق (Domain) والاستضافة (Hosting) باسمها.',
            'تُبرم اتفاقية مستوى خدمة (SLA) تحدد النطاق والمدة وفترة صيانة مجانية لمدة 3 أشهر بعد الإطلاق.'
        ],
        rightTitle: 'استدامة المشاريع والملكية',
        rightItems: [
            'الإبقاء على حقوق التطوير في تذييل الموقع لصالح مبادرة ديجيدان.',
            'الحفاظ التام على سرية بيانات وأكواد المبادرات المستفيدة.',
            'تسليم كافة مفاتيح ولوحات تحكم المواقع المنجزة بشكل كامل وآمن للمبادرة المستفيدة.'
        ]
        },
        en: {
        leftTitle: 'Beneficiary Guidelines',
        leftItems: [
            'Design and development services are provided completely free to non-profit initiatives.',
            'Beneficiaries provide text/visual materials and cover direct Domain & Hosting costs under their own name.',
            'A simplified SLA defines scope, timeline, and 3 months of free post-launch maintenance.'
        ],
        rightTitle: 'Project Sustainability & Handover',
        rightItems: [
            'Preserving development credits in the website footer for DigiDan.',
            'Strict confidentiality of beneficiary initiatives data and source codes.',
            'Secure handover of all administrative and control keys to beneficiary initiatives.'
        ]
        }
    },
    evaluation: {
        ar: {
        leftTitle: 'معايير التقييم الشهري (100 نقطة)',
        leftItems: [
            'الالتزام والاستلام (20%): قبول المهمة والبدء الفعلي في الموعد.',
            'الانضباط الزمني (30%): التسليم الدقيق في الموعد المحدد.',
            'جودة المخرجات (35%) + التواصل وروح الفريق (15%).'
        ],
        rightTitle: 'برامج التحفيز ونقاط الإنقاذ',
        rightItems: [
            'تجميد الدور مؤقتاً عند تقديم اعتذار مسبق لظرف أكاديمي أو طارئ دون خصم.',
            'نقاط الإنقاذ (+25 نقطة) لمن يتطوع لإنجاز مهمة متأخرة لزميل اعتذر فجأة.',
            'تتويج العضو الأعلى تقييماً في كل قسم بلقب "نجم الشهر" على منصات المبادرة.'
        ]
        },
        en: {
        leftTitle: 'Monthly Evaluation (100 Points)',
        leftItems: [
            'Commitment & Acceptance (20%): Accepting and initiating work on schedule.',
            'Timeline Discipline (30%): Precise delivery by the agreed deadline.',
            'Output Quality (35%) + Communication & Teamwork (15%).'
        ],
        rightTitle: 'Recognition & Rescue Bonus',
        rightItems: [
            'Prior Notice Absence: Temporary queue freeze without penalties for academic/emergency reasons.',
            'Rescue Bonus (+25 Points) for completing a delayed task from a peer.',
            'Highest-scoring member in each division earns "Star of the Month" recognition.'
        ]
        }
    }
    };

    const i18n = {
    ar: {
        brandName: 'مبادرة ديجيدان',
        navVision: 'الرؤية والأهداف',
        navShowcase: 'مجالات الأثر',
        navStructure: 'الهيكل الإداري',
        navCharter: 'نظام العمل',
        navContact: 'تواصل معنا',
        navCta: 'انضم للمبادرة',
        heroBadge: 'مبادرة طلابية تقنية تطوعية غير ربحية',
        heroBtnPrimary: 'الرؤية والأهداف الاستراتيجية',
        heroBtnSecondary: 'الهيكل الإداري',
        stat1: 'مجاناً للمبادرات',
        stat2: 'قطاعات تخصصية',
        stat3Unit: 'أشهر',
        stat3: 'صيانة مجانية',
        heroCardTitle: 'مبادرة ديجيدان | DigiDan Initiative',
        heroCardSub: 'البنية التحتية الرقمية للعمل التطوعي',
        visionTag: 'هويتنا ورسالتنا',
        visionSectionTitle: 'الرؤية والرسالة والأهداف الاستراتيجية',
        visionSectionSub: 'المبادئ التأسيسية التي تنطلق منها مبادرة ديجيدان لخدمة القطاع غير الربحي السوداني وتأهيل الكفاءات الشابة.',
        visionLabel: 'تطلعاتنا المستقبلية',
        missionLabel: 'دورنا المجتمعي',
        visionTitle: 'الرؤية',
        visionDesc: 'الريادة في تمكين القطاع غير الربحي السوداني رقمياً، وبناء جيل من الكفاءات التقنية الشابة القادرة على صناعة أثر مستدام يواكب التطور العالمي.',
        missionTitle: 'الرسالة',
        missionDesc: 'سد الفجوة الرقمية التي تواجه المبادرات والمؤسسات المجتمعية عبر تقديم حلول برمجية وتصميمية احترافية مجانية، وتوفير بيئة تطبيقية حقيقية تصقل مهارات طلاب التقنية وتؤهلهم لسوق العمل بفاعلية.',
        objHeading: 'الأهداف الاستراتيجية',
        sliderTag: 'جولة في أثر المبادرة',
        sliderTitle: 'كيف نصنع الفرق الرقمي؟',
        structTag: 'منظومة القيادة والفرق',
        structTitle: 'الهيكل التنظيمي والإداري',
        structSub: 'هيكل مرن وقابل للتوسع يوازن بين الحوكمة وسرعة التنفيذ عبر ثلاثة قطاعات تخصصية متكاملة.',
        roleDirector: 'رئيس المبادرة',
        roleDirectorDesc: 'المسؤول الأول عن الرؤية الاستراتيجية، التمثيل الرسمي، واعتماد الخطط والسياسات العامة.',
        roleVP: 'نائب رئيس المبادرة',
        roleVPDesc: 'الإشراف التشغيلي اليومي، التنسيق بين القطاعات، متابعة سير المشاريع، والإنابة عند الغياب.',
        art5Title: 'المرونة والتوسع التشغيلي',
        art5Desc: 'تتوسع الوحدات تدريجياً حسب حجم المشاريع، مع تعيين مندوب متابعة وجودة ومسؤول مناوب في كل قطاع لضمان استمرارية العمل.',
        charterTag: 'ميثاق العمل والتطوع',
        charterTitle: 'نظام العمل والعضوية والخدمات',
        charterSub: 'ضوابط واضحة تضمن حقوق المتطوعين، مجانية الخدمات للمبادرات، وجودة المخرجات.',
        tabMembers: 'العضوية والحقوق',
        tabBeneficiaries: 'المبادرات المستفيدة',
        tabEvaluation: 'نظام التقييم (100 نقطة)',
        contactTitle: 'تواصل مع مبادرة ديجيدان',
        contactDesc: 'سواء كنت مبادرة غير ربحية تبحث عن موقع تعريفي مجاني، أو طالباً تقنياً يرغب في التطوع وبناء سجل أعماله، يسعدنا تواصلك معنا.',
        copyBtn: 'نسخ',
        contactOrg: 'مبادرة ديجيدان | DigiDan Initiative',
        formName: 'الاسم الكامل',
        formEmail: 'البريد الإلكتروني',
        formTrack: 'نوع الطلب',
        formMsg: 'رسالتك أو تفاصيل المبادرة',
        formSubmit: 'إرسال الطلب',
        footerTag: 'مبادرة طلابية تقنية تطوعية غير ربحية • السودان',
        whatsappLabel: 'واتساب',
        footerCopy: '© 2026 مبادرة ديجيدان للتحول الرقمي (DigiDan Initiative). جميع الحقوق محفوظة.',
        backTop: 'العودة للأعلى'
    },
    en: {
        brandName: 'DigiDan Initiative',
        navVision: 'Vision & Goals',
        navShowcase: 'Impact',
        navStructure: 'Org Structure',
        navCharter: 'Operations',
        navContact: 'Contact',
        navCta: 'Join Us',
        heroBadge: 'Voluntary Non-Profit Student Tech Initiative',
        heroBtnPrimary: 'Vision & Strategic Goals',
        heroBtnSecondary: 'Org Structure',
        stat1: 'Free for Non-Profits',
        stat2: 'Specialized Divisions',
        stat3Unit: 'Mos',
        stat3: 'Free Maintenance',
        heroCardTitle: 'DigiDan Initiative',
        heroCardSub: 'Digital Infrastructure for Voluntary Work',
        visionTag: 'Identity & Purpose',
        visionSectionTitle: 'Vision, Mission & Strategic Objectives',
        visionSectionSub: 'The founding principles guiding DigiDan to empower Sudan’s non-profit sector and cultivate young tech leaders.',
        visionLabel: 'Future Outlook',
        missionLabel: 'Community Purpose',
        visionTitle: 'Vision',
        visionDesc: "To pioneer the digital empowerment of Sudan's non-profit sector while cultivating a generation of skilled young tech leaders capable of creating sustainable, globally competitive impact.",
        missionTitle: 'Mission',
        missionDesc: 'To bridge the digital divide facing community initiatives by delivering free, professional web and design solutions, while providing a hands-on, real-world environment that equips tech students for the job market.',
        objHeading: 'Strategic Objectives',
        sliderTag: 'Impact Highlights',
        sliderTitle: 'How We Create Digital Impact',
        structTag: 'Leadership & Teams',
        structTitle: 'Organizational & Administrative Structure',
        structSub: 'A flexible, scalable structure balancing governance with execution speed across three specialized divisions.',
        roleDirector: 'Initiative Director',
        roleDirectorDesc: 'Holds ultimate responsibility for strategic vision, official representation, and approval of general plans and policies.',
        roleVP: 'Vice President',
        roleVPDesc: 'Oversees daily operations, cross-functional coordination, project progress tracking, and presidential delegation.',
        art5Title: 'Agile Scaling & Continuity',
        art5Desc: 'Units scale progressively with project volume, supported by an Embedded QA Coordinator and Acting Lead in each division.',
        charterTag: 'Work & Volunteering Charter',
        charterTitle: 'Operations, Membership & Policies',
        charterSub: 'Clear governance protecting volunteer rights, free non-profit services, and output quality.',
        tabMembers: 'Membership & Rights',
        tabBeneficiaries: 'Beneficiary Guidelines',
        tabEvaluation: 'Evaluation (100 Pts)',
        contactTitle: 'Connect with DigiDan',
        contactDesc: 'Whether you are a non-profit seeking a free website or a tech student ready to volunteer and build your portfolio, reach out to us.',
        copyBtn: 'Copy',
        contactOrg: 'DigiDan Initiative',
        formName: 'Full Name',
        formEmail: 'Email Address',
        formTrack: 'Request Type',
        formMsg: 'Your message or initiative details',
        formSubmit: 'Submit Request',
        footerTag: 'Voluntary Non-Profit Student Tech Initiative • Sudan',
        whatsappLabel: 'WhatsApp',
        footerCopy: '© 2026 DigiDan Initiative. All rights reserved.',
        backTop: 'Back to top'
    }
    };

    let currentLang = 'ar';
    let activeTab = 'members';
    let currentHeroIdx = 0;
    let heroCycleTimer = null;
    let typeTimer = null;
    let currentShowcaseIdx = 0;
    let showcaseTimer = null;

    function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-text').textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 3200);
    }

    // --- Hero Choreographed Typewriter + Image Slide-In + Delayed Content ---
    function playHeroSlide(index) {
    currentHeroIdx = index;
    if (typeTimer) clearInterval(typeTimer);
    if (heroCycleTimer) clearTimeout(heroCycleTimer);

    const slide = heroSlides[index][currentLang];
    const typeEl = document.getElementById('hero-typewriter');
    const descEl = document.getElementById('hero-desc');
    const delayedEl = document.getElementById('hero-delayed');
    const visualEl = document.getElementById('hero-visual-card');

    // Update 3 dots
    document.querySelectorAll('.hero-dot').forEach((dot, i) => {
        if (i === index) {
        dot.className = 'hero-dot w-8 h-3 rounded-full bg-gradient-to-r from-sky-500 to-teal-500 transition-all duration-300';
        } else {
        dot.className = 'hero-dot w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-600 hover:bg-sky-400 transition-all duration-300';
        }
    });

    // Reset states
    typeEl.textContent = '';
    descEl.textContent = slide.desc;
    delayedEl.classList.remove('active');
    visualEl.classList.remove('active');

    // Trigger side image slide-in from left concurrently with typewriter
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
        visualEl.classList.add('active');
        });
    });

    // Typewriter char by char
    let charIdx = 0;
    const speed = 42;
    typeTimer = setInterval(() => {
        charIdx++;
        typeEl.textContent = slide.title.slice(0, charIdx);
        if (charIdx >= slide.title.length) {
        clearInterval(typeTimer);
        // Reveal paragraph, buttons, stats after title finishes
        delayedEl.classList.add('active');
        }
    }, speed);

    // Auto-switch every 15 seconds
    heroCycleTimer = setTimeout(() => {
        playHeroSlide((currentHeroIdx + 1) % heroSlides.length);
    }, 15000);
    }

    document.querySelectorAll('.hero-dot').forEach(dot => {
    dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.heroDot);
        playHeroSlide(idx);
    });
    });

    // --- Showcase Slider ---
    function renderShowcase(index) {
    currentShowcaseIdx = (index + showcaseSlides.length) % showcaseSlides.length;
    const item = showcaseSlides[currentShowcaseIdx];
    const t = item[currentLang];
    const slideEl = document.getElementById('showcase-slide');
    const dotsEl = document.getElementById('showcase-dots');

    slideEl.innerHTML = `
        <div class="md:col-span-5 h-60 md:h-80 overflow-hidden bg-slate-900">
        <img src="${item.img}" alt="${t.title}" class="w-full h-full object-cover" />
        </div>
        <div class="md:col-span-7 p-6 sm:p-10 space-y-3">
        <span class="inline-block px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-400/15 text-sky-700 dark:text-sky-300 text-xs font-bold">${t.badge}</span>
        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">${t.title}</h3>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${t.desc}</p>
        </div>
    `;

    dotsEl.innerHTML = showcaseSlides.map((_, i) => `
        <button type="button" data-slide-dot="${i}" aria-label="Slide ${i + 1}" class="h-2.5 rounded-full transition-all ${i === currentShowcaseIdx ? 'w-7 bg-gradient-to-r from-sky-500 to-teal-500' : 'w-2.5 bg-slate-300 dark:bg-slate-600'}"></button>
    `).join('');

    dotsEl.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
        renderShowcase(Number(btn.dataset.slideDot));
        resetShowcaseTimer();
        });
    });
    }

    function resetShowcaseTimer() {
    if (showcaseTimer) clearInterval(showcaseTimer);
    showcaseTimer = setInterval(() => renderShowcase(currentShowcaseIdx + 1), 6500);
    }

    document.getElementById('slider-prev').addEventListener('click', () => {
    renderShowcase(currentShowcaseIdx - 1);
    resetShowcaseTimer();
    });

    document.getElementById('slider-next').addEventListener('click', () => {
    renderShowcase(currentShowcaseIdx + 1);
    resetShowcaseTimer();
    });

    // --- Render Objectives ---
    function renderObjectives() {
    const grid = document.getElementById('objectives-grid');
    grid.innerHTML = objectivesData.map(obj => {
        const t = obj[currentLang];
        const isSky = obj.color === 'sky';
        const numCls = isSky ? 'text-sky-600 bg-sky-100 dark:text-sky-300 dark:bg-sky-400/15' : 'text-teal-600 bg-teal-100 dark:text-teal-300 dark:bg-teal-400/15';
        return `
        <div class="p-6 rounded-3xl bg-slate-50 dark:bg-brand-navy border border-sky-200/80 dark:border-sky-400/20 hover:border-teal-400 hover:-translate-y-1 transition-all duration-300">
            <div class="flex items-center justify-between mb-4">
            <span class="px-3 py-1 rounded-xl text-xs font-extrabold ${numCls}">${obj.num}</span>
            <i class="fa-solid fa-${obj.icon} text-lg ${isSky ? 'text-sky-500' : 'text-teal-500'}"></i>
            </div>
            <h4 class="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white mb-2">${t.title}</h4>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${t.desc}</p>
        </div>
        `;
    }).join('');
    }

    // --- Render Org Divisions ---
    function renderDivisions() {
    const container = document.getElementById('org-divisions');
    container.innerHTML = divisionsData.map(div => {
        const t = div[currentLang];
        const isSky = div.color === 'sky';
        const borderCls = isSky ? 'border-sky-300/60 dark:border-sky-400/30' : 'border-teal-300/60 dark:border-teal-400/30';
        const iconBg = isSky ? 'from-sky-400 to-sky-500' : 'from-teal-400 to-teal-500';
        return `
        <div class="p-6 rounded-3xl bg-white dark:bg-brand-navy border ${borderCls} shadow-lg hover:shadow-xl transition-all flex flex-col justify-between">
            <div>
            <div class="flex items-center gap-3 mb-3">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-br ${iconBg} text-white flex items-center justify-center shrink-0 shadow-md">
                <i class="fa-solid fa-${div.icon}"></i>
                </div>
                <h4 class="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">${t.title}</h4>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${t.desc}</p>
            </div>
            <div class="space-y-2 pt-3 border-t border-slate-100 dark:border-white/10">
            ${t.teams.map(team => `
                <div class="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-sky-50/70 dark:bg-brand-slate px-3 py-2 rounded-xl">
                <i class="fa-solid fa-circle-dot text-[10px] ${isSky ? 'text-sky-500' : 'text-teal-500'}"></i>
                <span>${team}</span>
                </div>
            `).join('')}
            </div>
        </div>
        `;
    }).join('');
    }

    // --- Render Charter Panel ---
    function renderCharterPanel() {
    const data = charterContent[activeTab][currentLang];
    const panel = document.getElementById('charter-panel');
    panel.innerHTML = `
        <div class="grid md:grid-cols-2 gap-6">
        <div class="p-5 rounded-2xl bg-white dark:bg-brand-navy border border-sky-200/70 dark:border-sky-400/20">
            <h3 class="font-extrabold text-base sm:text-lg text-sky-700 dark:text-sky-300 mb-4">${data.leftTitle}</h3>
            <ul class="space-y-3">
            ${data.leftItems.map(item => `
                <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <i class="fa-solid fa-check-circle text-sky-500 mt-1 shrink-0"></i>
                <span>${item}</span>
                </li>
            `).join('')}
            </ul>
        </div>
        <div class="p-5 rounded-2xl bg-white dark:bg-brand-navy border border-teal-200/70 dark:border-teal-400/20">
            <h3 class="font-extrabold text-base sm:text-lg text-teal-700 dark:text-teal-300 mb-4">${data.rightTitle}</h3>
            <ul class="space-y-3">
            ${data.rightItems.map(item => `
                <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <i class="fa-solid fa-star text-teal-500 mt-1 shrink-0"></i>
                <span>${item}</span>
                </li>
            `).join('')}
            </ul>
        </div>
        </div>
    `;
    }

    document.getElementById('charter-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.charter-tab');
    if (!btn) return;
    activeTab = btn.dataset.tab;
    document.querySelectorAll('.charter-tab').forEach(b => {
        b.className = 'charter-tab px-5 py-2.5 rounded-xl text-sm font-bold bg-slate-100 dark:bg-brand-slate text-slate-700 dark:text-slate-200 border border-sky-200 dark:border-sky-400/20 hover:border-teal-400 transition-all';
    });
    btn.className = 'charter-tab px-5 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-md transition-all';
    renderCharterPanel();
    });

    // --- Language & Theme Toggles ---
    document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('lang-toggle').textContent = currentLang === 'ar' ? 'EN' : 'عربي';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (i18n[currentLang][key]) {
        el.textContent = i18n[currentLang][key];
        }
    });

    playHeroSlide(currentHeroIdx);
    renderShowcase(currentShowcaseIdx);
    renderObjectives();
    renderDivisions();
    renderCharterPanel();
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    });

    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
    });

    document.querySelectorAll('#mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.add('hidden');
    });
    });

    document.getElementById('copy-email-btn').addEventListener('click', () => {
    const email = 'digidan.initiative@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
    } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta);
    }
    showToast(currentLang === 'ar' ? 'تم نسخ البريد الإلكتروني: digidan.initiative@gmail.com' : 'Copied: digidan.initiative@gmail.com');
    });

    document.getElementById('footer-whatsapp-btn').addEventListener('mouseenter', () => {
    showToast(currentLang === 'ar' ? 'أرسل رقمك في نموذج التواصل وسنتواصل معك عبر واتساب.' : 'Leave your number in the contact form and we will reach out on WhatsApp.');
    });

    // modification (0.1)
    /*
    function sendToEmailApp(e) {
    e.preventDefault();

    const name = document.getElementById('input-name').value.trim();
    const track = document.getElementById('input-track').value;
    const details = document.getElementById('input-msg').value.trim();

    const recipient = 'digidan.initiative@gmail.com';
    const subject = encodeURIComponent(`طلب جديد من ${name} - ${track}`);
    const body = encodeURIComponent(
        `الاسم : ${name}\nالطلب : ${track}\nالتفاصيل : ${details}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    showToast(
        currentLang === 'ar'
        ? `جاري فتح تطبيق البريد لإرسال طلبك يا ${name}...`
        : `Opening your email app to send your request, ${name}...`
    );
    e.target.reset();
}
    document.getElementById('join-form').addEventListener('submit', sendToEmailApp);
    */

    // scroll progress bar
    window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    document.getElementById('scroll-progress').style.width = pct + '%';
    });

    const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // --- Multi-Section Animated Particle Networks ---
    const canvasInstances = [];

    function setupAllCanvases() {
    canvasInstances.forEach(inst => {
        if (inst.animId) cancelAnimationFrame(inst.animId);
    });
    canvasInstances.length = 0;

    document.querySelectorAll('.particles-canvas').forEach(canvas => {
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        const count = Math.min(36, Math.max(14, Math.floor(canvas.width / 36)));
        const particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2 + 1.5,
        isSky: i % 2 === 0
        }));

        const inst = { canvas, ctx, particles, animId: null };
        function tick() {
        const isDark = document.documentElement.classList.contains('dark');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.isSky
            ? (isDark ? 'rgba(56, 189, 248, 0.75)' : 'rgba(14, 165, 233, 0.55)')
            : (isDark ? 'rgba(45, 212, 191, 0.75)' : 'rgba(20, 184, 166, 0.55)');
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 130) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                const alpha = (isDark ? 0.22 : 0.16) * (1 - dist / 130);
                ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            }
        }
        inst.animId = requestAnimationFrame(tick);
        }
        tick();
        canvasInstances.push(inst);
    });
    }

    window.addEventListener('resize', setupAllCanvases);

    // Initial render
    playHeroSlide(0);
    renderShowcase(0);
    resetShowcaseTimer();
    renderObjectives();
    renderDivisions();
    renderCharterPanel();
    setupAllCanvases();
    if (window.lucide) lucide.createIcons();
})();
