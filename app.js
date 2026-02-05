/**
 * E1SY Website - JavaScript Functionality
 * Language Toggle, Navigation, Animations
 */

// Content data for language switching
const content = {
    en: {
        nav: {
            about: 'About',
            allsitey: 'Allsitey OS',
            satr: 'Satr Language',
            journey: 'Journey',
            whitepaper: 'White Paper',
            faq: 'FAQ'
        },
        hero: {
            badge: 'Stealth Mode — LEAP 2026',
            title: 'Digital Sovereignty is Not a Luxury, It is an Existential Necessity.',
            description: 'E1SY introduces the first Sovereign Operating System (Allsitey) and Root-Based Arabic Language (Satr), engineered from scratch to secure critical infrastructure. No Linux dependencies. No foreign backdoors. We build the digital ground we stand on.',
            cta1: 'Explore Allsitey',
            cta2: 'Read White Paper'
        },
        about: {
            title: 'About E1SY',
            subtitle: 'The founding entity and developer of sovereign systems.',
            whoTitle: 'Who We Are',
            whoDesc: 'E1SY is a Saudi-based Deep Tech startup, founded with the vision of one architect and the ambition of a nation. We are the founding entity and developer of sovereign systems.',
            missionTitle: 'Our Mission',
            missionDesc: 'To liberate Arab digital infrastructure from foreign technological dependency by building our own tools (Kernels, Compilers, Algorithms) with 100% native engineering.',
            philosophyTitle: 'Our Philosophy',
            philosophyDesc: '"If you didn\'t write the code, you don\'t own it."'
        },
        allsitey: {
            title: 'Allsitey OS',
            subtitle: 'An operating system designed for Zero-Trust environments. Not a Linux distro, but a custom-architected kernel for defense and security.',
            feature1Title: 'Entity Isolation Architecture',
            feature1Desc: 'Unlike traditional OSs, every process in Allsitey lives in a completely isolated "virtual reality." The browser cannot "see" system files. If an application is compromised, the attacker remains trapped within the "Entity" with no bridge to the Kernel.',
            feature2Title: 'The Eye — Kernel Monitor',
            feature2Desc: 'A built-in Kernel-Level monitoring unit. It does not scan for virus signatures; it watches behavior. Any attempt to access unauthorized memory results in the immediate termination of the process.',
            feature3Title: 'Hyper-Efficiency',
            feature3Desc: 'Fully operational on less than 1.4GB RAM, making it ideal for embedded systems and military drones.',
            stat: '< 1.4 GB RAM'
        },
        satr: {
            title: 'Satr Language',
            subtitle: 'The first programming language based on Arabic Morphology and mathematical logic, not just a cosmetic translation of English keywords.',
            lexer: 'The Lexer',
            lexerDesc: 'Handles Arabic Unicode and tokenizes code based on root logic.',
            parser: 'The Parser',
            parserDesc: 'Architected to understand Arabic sentence structure (Verb-Subject-Object), generating a custom AST.',
            morphology: 'Morphology Engine',
            morphologyDesc: 'Proprietary Innovation — Allows coders to use word weights (Wazn) to control logic.',
            codeTitle: 'example.satr'
        },
        journey: {
            title: 'The Journey',
            subtitle: 'From Zero to Sovereignty',
            genesis: 'The Genesis',
            genesisDesc: 'It started with a Saudi student (Amro) realizing we are "digital tenants" on Western platforms.',
            challenge: 'The Challenge',
            challengeDesc: 'Working as a Solo Founder to build an OS and Compiler—a feat typically requiring hundreds of engineers.',
            kernel: 'Kernel Architected',
            kernelDesc: 'Successfully architected the Sovereign Kernel from the ground up.',
            compiler: 'Satr Compiler Complete',
            compilerDesc: 'Completed the "Satr" language engine and ran complex algorithms.',
            stealth: 'Stealth Mode Active',
            stealthDesc: 'Launched Stealth Mode to protect IP. Targeting official debut at LEAP 2026.'
        },
        whitepaper: {
            title: 'White Paper',
            docTitle: 'The Blueprint for Arab Digital Sovereignty',
            docDesc: 'A comprehensive 25-page technical document detailing the "Entity Isolation" architecture of Allsitey OS and the mathematical foundations of the "Satr" language.',
            download: 'Download White Paper'
        },
        faq: {
            title: 'FAQ',
            subtitle: 'Frequently Asked Questions',
            q2: 'Is this real or just an idea?',
            a2: 'It is a completed Technical MVP. The Kernel boots, and the Compiler executes logic. We are strictly in the Pilot deployment phase.',
            q3: 'How can I invest?',
            a3: 'We are currently in the Pre-Seed round, seeking strategic partners to fund our HQ and initial engineering team. Contact: e1sy.bba@gmail.com'
        },
        footer: {
            location: 'Makkah / Riyadh, Saudi Arabia',
            status: 'Stealth Mode Active',
            copyright: 'Copyright © 2026 E1SY Company (Allsitey Sovereign Systems). All Rights Reserved.'
        }
    },
    ar: {
        nav: {
            about: 'من نحن',
            allsitey: 'نظام ألسيتي',
            satr: 'لغة سطر',
            journey: 'الرحلة',
            whitepaper: 'الوثيقة البيضاء',
            faq: 'الأسئلة الشائعة'
        },
        hero: {
            badge: 'وضع التخفي — LEAP 2026',
            title: 'السيادة الرقمية ليست ترفاً، بل ضرورة وجودية.',
            description: 'E1SY تقدم أول منظومة تشغيل سيادية (Allsitey) ولغة برمجة عربية جذرية (Satr)، مصممة من الصفر لحماية البنية التحتية الحرجة في المملكة. لا نعتمد على لينكس، لا نعتمد على الغرب. نحن نبني الأرض التي نقف عليها.',
            cta1: 'استكشف ألسيتي',
            cta2: 'اقرأ الوثيقة البيضاء'
        },
        about: {
            title: 'عن الشركة',
            subtitle: 'الكيان المؤسس والمطور للأنظمة السيادية.',
            whoTitle: 'من نحن',
            whoDesc: 'شركة E1SY هي شركة تقنية عميقة (Deep Tech) مقرها المملكة العربية السعودية، تأسست برؤية مؤسس واحد وطموح أمة. نحن الكيان المؤسس والمطور للأنظمة السيادية.',
            missionTitle: 'مهمتنا',
            missionDesc: 'تحرير البنية التحتية الرقمية العربية من التبعية التقنية الأجنبية عبر بناء أدواتنا الخاصة (نواة، مترجمات، خوارزميات) بأيدٍ وعقول عربية 100%.',
            philosophyTitle: 'فلسفتنا',
            philosophyDesc: '"إذا لم تكتب الكود بنفسك، فأنت لا تملكه."'
        },
        allsitey: {
            title: 'نظام ألسيتي',
            subtitle: 'نظام تشغيل مصمم لبيئات "انعدام الثقة" (Zero-Trust). ليس توزيعة لينكس، بل نواة مبنية خصيصاً للدفاع والأمن.',
            feature1Title: 'عزل الكيانات',
            feature1Desc: 'على عكس الأنظمة التقليدية، كل عملية (Process) في Allsitey تعيش في "واقع افتراضي" معزول تماماً. المتصفح لا "يرى" ملفات النظام. إذا تم اختراق برنامج، يظل الهاكر محبوساً داخل "الكيان" ولا يمكنه الانتقال للنواة.',
            feature2Title: 'العين — مراقب النواة',
            feature2Desc: 'وحدة مراقبة مدمجة في النواة (Kernel-Level). لا تفحص الملفات بحثاً عن فيروسات، بل تراقب "السلوك". أي محاولة للوصول لذاكرة غير مصرح بها تؤدي إلى "إعدام" العملية فوراً.',
            feature3Title: 'أداء فائق',
            feature3Desc: 'يعمل بكفاءة تامة على ذاكرة (RAM) أقل من 1.4 جيجابايت، مما يجعله مثالياً للأنظمة المدمجة والطائرات المسيرة (Drones).',
            stat: '< 1.4 جيجابايت ذاكرة'
        },
        satr: {
            title: 'لغة سطر',
            subtitle: 'أول لغة برمجية تعتمد على "المورفولوجيا" (علم الصرف) العربي والمنطق الرياضي، وليست مجرد ترجمة للكلمات الإنجليزية.',
            lexer: 'المحلل اللفظي',
            lexerDesc: 'يتعامل مع الترميز العربي (Unicode) ويقسم الكود إلى وحدات منطقية بناءً على الجذر.',
            parser: 'المحلل النحوي',
            parserDesc: 'تم بناؤه ليفهم بنية الجملة العربية (فعل -> فاعل -> مفعول) وينشئ شجرة البنية المجردة (AST).',
            morphology: 'محرك الصرف',
            morphologyDesc: 'ابتكار حصري — يسمح للمبرمج باستخدام أوزان الكلمات (فعل، تفعيل، تفاعل) للتحكم في منطق الكود.',
            codeTitle: 'مثال.سطر'
        },
        journey: {
            title: 'الرحلة',
            subtitle: 'من الصفر إلى السيادة',
            genesis: 'البداية',
            genesisDesc: 'بدأت الفكرة من طالب سعودي (عمرو) أدرك أننا "مستأجرون رقميون" في أنظمة الغرب.',
            challenge: 'التحدي',
            challengeDesc: 'العمل منفرداً (Solo Founder) لبناء نظام تشغيل ومترجم لغة، وهو عمل يتطلب عادة مئات المهندسين.',
            kernel: 'بناء النواة',
            kernelDesc: 'تم بناء النواة (Kernel) بنجاح من الصفر.',
            compiler: 'اكتمال مترجم سطر',
            compilerDesc: 'تم الانتهاء من محرك لغة "سطر" وتشغيل الخوارزميات عليه.',
            stealth: 'وضع التخفي',
            stealthDesc: 'إطلاق وضع التخفي (Stealth Mode) وحماية الملكية الفكرية. القبول المبدئي للمنافسة في LEAP 2026.'
        },
        whitepaper: {
            title: 'الوثيقة البيضاء',
            docTitle: 'المخطط الأزرق للسيادة الرقمية العربية',
            docDesc: 'وثيقة تقنية مكونة من 25 صفحة تشرح بالتفصيل الممل كيفية عمل "عزل الكيانات" في نظام Allsitey، والأسس الرياضية للغة "سطر".',
            download: 'تحميل الوثيقة البيضاء'
        },
        faq: {
            title: 'الأسئلة الشائعة',
            subtitle: 'أسئلة متكررة',
            q2: 'هل هذا المشروع حقيقي أم مجرد فكرة؟',
            a2: 'المشروع في مرحلة الـ MVP (المنتج الأولي). النواة تعمل، والمترجم يعمل، وقد تم اختبارهما تقنياً. نحن الآن في مرحلة الانتقال للعرض التجريبي (Pilot).',
            q3: 'كيف يمكنني الاستثمار؟',
            a3: 'نحن حالياً في جولة "ما قبل التأسيس" (Pre-Seed) ونبحث عن شركاء استراتيجيين لتمويل إنشاء المقر الرئيسي وفريق العمل. تواصل معنا عبر: e1sy.bba@gmail.com'
        },
        footer: {
            location: 'مكة المكرمة / الرياض، المملكة العربية السعودية',
            status: 'وضع التخفي نشط',
            copyright: 'جميع الحقوق محفوظة © 2026 شركة E1SY (أنظمة ألسيتي السيادية).'
        }
    }
};

// Current language state
let currentLang = 'ar';

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initLanguageToggle();
    initMobileMenu();
    initFAQ();
    initScrollAnimations();
    initSmoothScroll();
    initSlideshow();

    // Set initial language
    setLanguage('ar');
});

// Language Toggle
function initLanguageToggle() {
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            setLanguage(newLang);
        });
    }
}

function setLanguage(lang) {
    currentLang = lang;
    const c = content[lang];

    // Update direction
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update language toggle button
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    }

    // Update navigation
    updateText('navAbout', c.nav.about);
    updateText('navAllsitey', c.nav.allsitey);
    updateText('navSatr', c.nav.satr);
    updateText('navJourney', c.nav.journey);
    updateText('navWhitepaper', c.nav.whitepaper);
    updateText('navFaq', c.nav.faq);

    // Update Hero
    updateText('heroBadge', c.hero.badge);
    updateText('heroTitle', c.hero.title);
    updateText('heroDesc', c.hero.description);
    updateText('heroCta1', c.hero.cta1);
    updateText('heroCta2', c.hero.cta2);

    // Update About
    updateText('aboutTitle', c.about.title);
    updateText('aboutSubtitle', c.about.subtitle);
    updateText('aboutWhoTitle', c.about.whoTitle);
    updateText('aboutWhoDesc', c.about.whoDesc);
    updateText('aboutMissionTitle', c.about.missionTitle);
    updateText('aboutMissionDesc', c.about.missionDesc);
    updateText('aboutPhilosophyTitle', c.about.philosophyTitle);
    updateText('aboutPhilosophyDesc', c.about.philosophyDesc);

    // Update Allsitey
    updateText('allsiteyTitle', c.allsitey.title);
    updateText('allsiteySubtitle', c.allsitey.subtitle);
    updateText('allsiteyFeature1Title', c.allsitey.feature1Title);
    updateText('allsiteyFeature1Desc', c.allsitey.feature1Desc);
    updateText('allsiteyFeature2Title', c.allsitey.feature2Title);
    updateText('allsiteyFeature2Desc', c.allsitey.feature2Desc);
    updateText('allsiteyFeature3Title', c.allsitey.feature3Title);
    updateText('allsiteyFeature3Desc', c.allsitey.feature3Desc);
    updateText('allsiteyStat', c.allsitey.stat);

    // Update Satr
    updateText('satrTitle', c.satr.title);
    updateText('satrSubtitle', c.satr.subtitle);
    updateText('satrLexer', c.satr.lexer);
    updateText('satrLexerDesc', c.satr.lexerDesc);
    updateText('satrParser', c.satr.parser);
    updateText('satrParserDesc', c.satr.parserDesc);
    updateText('satrMorphology', c.satr.morphology);
    updateText('satrMorphologyDesc', c.satr.morphologyDesc);
    updateText('satrCodeTitle', c.satr.codeTitle);

    // Update Journey
    updateText('journeyTitle', c.journey.title);
    updateText('journeySubtitle', c.journey.subtitle);
    updateText('journeyGenesis', c.journey.genesis);
    updateText('journeyGenesisDesc', c.journey.genesisDesc);
    updateText('journeyChallenge', c.journey.challenge);
    updateText('journeyChallengeDesc', c.journey.challengeDesc);
    updateText('journeyKernel', c.journey.kernel);
    updateText('journeyKernelDesc', c.journey.kernelDesc);
    updateText('journeyCompiler', c.journey.compiler);
    updateText('journeyCompilerDesc', c.journey.compilerDesc);
    updateText('journeyStealth', c.journey.stealth);
    updateText('journeyStealthDesc', c.journey.stealthDesc);

    // Update Whitepaper
    updateText('whitepaperTitle', c.whitepaper.title);
    updateText('whitepaperDocTitle', c.whitepaper.docTitle);
    updateText('whitepaperDocDesc', c.whitepaper.docDesc);
    updateText('whitepaperDownload', c.whitepaper.download);

    // Update FAQ
    updateText('faqTitle', c.faq.title);
    updateText('faqSubtitle', c.faq.subtitle);
    updateText('faqQ1', c.faq.q1);
    updateText('faqA1', c.faq.a1);
    updateText('faqQ2', c.faq.q2);
    updateText('faqA2', c.faq.a2);
    updateText('faqQ3', c.faq.q3);
    updateText('faqA3', c.faq.a3);

    // Update Footer
    updateText('footerLocation', c.footer.location);
    updateText('footerStatus', c.footer.status);
    updateText('footerCopyright', c.footer.copyright);
}

function updateText(id, text) {
    const el = document.getElementById(id);
    if (el) {
        el.textContent = text;
    }
}

// Mobile Menu
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                // Close other items
                faqItems.forEach(other => {
                    if (other !== item) {
                        other.classList.remove('active');
                    }
                });
                // Toggle current
                item.classList.toggle('active');
            });
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => observer.observe(el));
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
        });
        slides[index].classList.add('active');
    }

    showSlide(currentSlide);

    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000); // Change slide every 5 seconds
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.9)';
        }
    }
});

// ========================================
//      3D EFFECTS & ADVANCED ANIMATIONS
// ========================================

// Initialize 3D Effects
document.addEventListener('DOMContentLoaded', () => {
    init3DCardEffects();
    initCursorGlow();
    initParallaxBackground();
    initEnhancedSlideshow();
});

// 3D Card Tilt Effect on Mouse Move
function init3DCardEffects() {
    const cards = document.querySelectorAll('.about-card, .feature-card, .stack-item, .code-example, .whitepaper-card, .faq-item');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            card.style.transition = 'transform 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });
}

// Cursor Glow Effect
function initCursorGlow() {
    // Create cursor glow element
    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth following animation
    function animateGlow() {
        const speed = 0.08;
        glowX += (mouseX - glowX) * speed;
        glowY += (mouseY - glowY) * speed;

        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';

        requestAnimationFrame(animateGlow);
    }

    animateGlow();

    // Hide on scroll for performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        cursorGlow.style.opacity = '0';
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            cursorGlow.style.opacity = '1';
        }, 150);
    });
}

// Parallax Background Effect
function initParallaxBackground() {
    const slideshow = document.querySelector('.background-slideshow');
    const nebula = document.querySelector('.nebula-effect');
    const particles = document.querySelector('.particles-3d');

    let lastScrollY = window.scrollY;
    let ticking = false;

    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;

        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (slideshow) {
                    const parallaxAmount = lastScrollY * 0.3;
                    slideshow.style.transform = `translateY(${parallaxAmount}px)`;
                }

                if (nebula) {
                    const nebulaParallax = lastScrollY * 0.15;
                    nebula.style.transform = `translateY(${nebulaParallax}px) scale(${1 + lastScrollY * 0.0002})`;
                }

                if (particles) {
                    const particleParallax = lastScrollY * 0.1;
                    particles.style.transform = `translateY(${particleParallax}px)`;
                }

                ticking = false;
            });

            ticking = true;
        }
    });

    // Mouse parallax for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 50;
            const y = (window.innerHeight / 2 - e.clientY) / 50;

            const heroContent = hero.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translate(${x}px, ${y}px)`;
            }

            const orbs = hero.querySelectorAll('.hero-glow-orb');
            orbs.forEach((orb, index) => {
                const multiplier = (index + 1) * 2;
                orb.style.transform = `translate(${x * multiplier}px, ${y * multiplier}px)`;
            });
        });
    }
}

// Enhanced Slideshow with Smooth Transitions
function initEnhancedSlideshow() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    let isTransitioning = false;

    function showSlide(index) {
        if (isTransitioning) return;
        isTransitioning = true;

        // Fade out current slide
        slides.forEach((slide, i) => {
            if (slide.classList.contains('active')) {
                slide.style.opacity = '0';
                slide.style.transform = 'scale(1.1) translateZ(-50px)';
            }
        });

        // Short delay before showing next
        setTimeout(() => {
            slides.forEach((slide) => {
                slide.classList.remove('active');
            });

            slides[index].classList.add('active');
            slides[index].style.opacity = '0.8';
            slides[index].style.transform = 'scale(1) translateZ(0)';

            isTransitioning = false;
        }, 500);
    }

    // Initial show
    if (slides.length > 0) {
        slides[0].classList.add('active');

        // Auto-advance slides
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 6000);
    }
}

// Dynamic Stars/Sparkles Generator
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: white;
        border-radius: 50%;
        pointer-events: none;
        z-index: 1;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: 0;
        animation: sparkle 3s ease-in-out;
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
    `;
    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 3000);
}

// Create sparkles periodically
setInterval(createSparkle, 500);

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% { opacity: 0; transform: scale(0); }
        50% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0); }
    }
`;
document.head.appendChild(sparkleStyle);

// Intersection Observer for Section Animations
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '-50px'
});

document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});
