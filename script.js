/* ==========================================================================
   ODAKUTO Portfolio — Interactive Engine v4.0
   ========================================================================== */

// ===== 1. スクロールリビール =====
// HTML を触らずに JS 側でリビール対象を自動選択してアニメーション付加
const setupReveal = () => {
    // リビール対象のセレクタ
    const revealSelectors = [
        '.section-tag',
        '.section-title',
        '.data-block',
        '.service-card',
        '.compact-skill-category',
        '.timeline-row',
        '.project-card',
        '.gallery-item',
        '.news-item',
        '.vision-lead',
        '.vision-text',
        '.vision-image',
        '.profile-video-card',
        '.skills-compact-wrap',
    ];

    revealSelectors.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => {
            el.classList.add('reveal');
        });
    });

    // グリッド内の子要素にスタガー（時差アニメーション）を付与
    const staggerContainers = [
        '.services-grid',
        '.compact-skills-groups',
        '.gallery-grid',
        '.news-list',
        '.modern-grid',
        '.timeline-events',
    ];

    staggerContainers.forEach(containerSel => {
        document.querySelectorAll(containerSel).forEach(container => {
            container.querySelectorAll('.reveal').forEach((child, i) => {
                child.style.transitionDelay = `${i * 0.08}s`;
            });
        });
    });

    // Intersection Observer でビューポートに入ったらリビール
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // 一度だけ発火
            }
        });
    }, {
        threshold: 0.06,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
};

// ===== 2. アクティブナビ =====
// 現在表示中のセクションに対応するナビリンクをアクティブ化
const setupActiveNav = () => {
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.modern-nav a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-35% 0px -60% 0px',
        threshold: 0
    });

    sections.forEach(section => observer.observe(section));
};

// ===== 3. ヘッダースクロール制御 =====
// スクロールしたらヘッダーに .scrolled を付けてシャドウを表示
const setupHeader = () => {
    const header = document.querySelector('.modern-header');
    if (!header) return;

    const onScroll = () => {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // 初期状態を反映
};

// ===== 4. スムーズスクロール（ヘッダー分のオフセット補正済み） =====
const setupSmoothScroll = () => {
    const headerH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '72'
    );

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - headerH,
                    behavior: 'smooth'
                });
            }
        });
    });
};

// ===== 5. マグネティックボタン =====
const setupMagneticButtons = () => {
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
            btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
};

// ===== 6. オーロラ背景のゆるやかなスクロール連動（色相は崩さず奥行きのみ演出） =====
const setupAuroraParallax = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const orbs = document.querySelectorAll('.aurora-orb');
    if (!orbs.length) return;

    let ticking = false;
    const update = () => {
        const scrollY = window.scrollY;
        orbs.forEach((orb, idx) => {
            const speed = (idx % 2 === 0 ? 0.04 : -0.035) * (idx + 1);
            orb.style.marginTop = `${(scrollY * speed).toFixed(1)}px`;
        });
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });
};

// ===== 7. 日英バイリンガル切替（JP / EN） =====
const I18N_EN = {
    'hero.name': 'Kuto Oda',
    'hero.subtitle': 'NITKC Electronic Engineering Student <br class="mobile-br">&amp; Entrepreneurship Club President',

    'profile.age': '18',
    'profile.origin': 'Niigata City, Niigata, Japan',
    'profile.school': 'NIT, Kushiro College (KOSEN)<br>3rd Year, Electronic Engineering',
    'profile.org': 'Entrepreneurship Club<br>President',
    'profile.hobbies': 'Programming / Design / Travel / Connecting with people',

    'ach.ezofrogs': 'Ezofrogs 6th Cohort (2026)',
    'ach.entx': 'Ent-X Special Award (2026)',
    'ach.kosen': 'KOSEN Channel Feature (2026)',
    'ach.club': 'Founded Entrepreneurship Club (2024)',
    'ach.thai': 'Thailand Short-Term Study Abroad (2024)',

    'video.title': 'Featured in a Day-in-the-Life Documentary on YouTube "Minna no KOSEN Channel"',
    'video.desc': 'An inside look at student life at Kushiro KOSEN, founding the Entrepreneurship Club, and the passion driving our initiatives—from daily engineering studies to behind-the-scenes club activities.',

    'srv.1.title': 'App & Prototype Development',
    'srv.1.desc': 'From iOS app development with Swift to hardware control using microcontrollers like Arduino, I turn ideas into working apps and tangible prototypes.',
    'srv.2.title': 'Presentation Design & Simple Web Builds',
    'srv.2.desc': 'I create clear, structured pitch decks and clean websites like this portfolio—focusing on visual clarity in slide design and straightforward HTML/CSS implementation.',
    'srv.3.title': 'Event Planning & Community Building',
    'srv.3.desc': 'As President of the Kushiro KOSEN Entrepreneurship Club, I build organizations from the ground up. I welcome collaborations with communities and companies to co-create energetic events and initiatives.',

    'skill.swift': 'Building iOS apps and hands-on working prototypes for iPhone',
    'skill.app': 'Transforming concepts into functioning apps and interactive systems',
    'skill.web': 'Crafting clean, responsive websites for both desktop and mobile',
    'skill.arduino': 'Hardware prototyping and sensor/motor control through electronics',
    'skill.uiux': 'Designing intuitive, comfortable interfaces and user journeys',
    'skill.mgmt': 'Planning events and leading student organizations from scratch',
    'skill.team': 'Building collaborative teams that bring out each member\'s strengths for contests and builds',
    'skill.contest': 'Ideation, pitch deck creation, and presenting at business contests',

    'vision.lead': '<span>Creating next-generation entertainment</span><br class="mobile-hidden"> <span>through technology.</span>',
    'vision.text': '<span>Like Disney, my dream is to craft experiences that bring a smile to every visitor\'s face.</span><br><br><span>In an era where AI and subscriptions make it effortless to consume entertainment at home,</span><br class="mobile-hidden"> <span>I believe stepping outside to </span><span class="text-black">experience things firsthand will become even more valuable</span><span> —</span><br><span>because real-world experiences move the human heart most deeply.</span>',

    'tl.2008.title': 'Born in Niigata City, Niigata, Japan',
    'tl.2024.04.title': 'Enrolled at NIT, Kushiro College (KOSEN)',
    'tl.2024.08.title': '1-Week Short-Term Study Abroad in Thailand',
    'tl.2024.08.desc': 'Immersed in a new culture and gained a broader global perspective.',
    'tl.2024.11.title': 'Founded the Entrepreneurship Club',
    'tl.2024.11.desc': 'Launched a new student organization to create a hub for bold challenges.',
    'tl.2025.10.title': 'Selected for Business Contest "Ent-X" Dev Team',
    'tl.2025.10.desc': 'Took on the challenge of blending cutting-edge technology with real-world business.',
    'tl.2026.01.title': 'Featured in a Day-in-the-Life Video on "Minna no KOSEN Channel"',
    'tl.2026.03.title': 'Won Special Award at Business Contest "Ent-X"',
    'tl.2026.03.desc': 'Recognized for our product development and team effort with a Special Award.',
    'tl.2026.06.title': 'Selected for Innovator Program "Ezofrogs" 6th Cohort',
    'tl.2026.06.desc': 'Passed the competitive selection to launch future-shaping innovation projects.',

    'proj.1.title': 'Ent-X / Hanabito',
    'proj.1.desc': 'Developed "Hanabito," a next-generation learning app focused on an intuitive user interface and a system designed to maximize learning efficiency.',
    'proj.2.title': 'Kushiro KOSEN Entrepreneurship Club',
    'proj.2.desc': 'Hosting workshops, business contests, study sessions with local entrepreneurs, and running "Your Fun Club" in partnership with local businesses. We also collaborate with other KOSEN colleges to nurture dream-realizing talent from Kushiro to Japan and the world. Feel free to reach out for collaborations!',
    'proj.3.title': 'Self-Branding Original Business Card Design',
    'proj.3.desc': 'Designed end-to-end—from layout to avatar illustration and logo placement—to express my dual identity: a formal front side in traditional serif typography representing Kushiro KOSEN, paired with a colorful, approachable back side representing the Entrepreneurship Club.',

    'gal.1': 'Thailand Study Abroad (2024.08)',
    'gal.2': 'Ent-X Special Award (2026.03)',
    'gal.3': 'Entrepreneurship Club Study Session',
    'gal.4': 'Local Community Collaboration',

    'news.1': 'Selected for Hokkaido Student Innovator Program "Ezofrogs" 6th Cohort <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.72rem; margin-left: 6px; color: var(--ink-subtle);"></i>',
    'news.2': 'Awarded Special Prize as a Dev Team Member at Business Contest "Ent-X"',
    'news.3': 'Founded the Entrepreneurship Club at Kushiro KOSEN & Appointed President',

    'contact.desc': 'Feel free to reach out for project inquiries, collaborations, or work requests.',
    'contact.btn': 'Open Contact Form',
    'contact.note': '* Opens Google Form in a new tab. Please feel free to contact me regarding projects, events, or collaborations.'
};

const setupLanguageSwitch = () => {
    const buttons = document.querySelectorAll('.lang-btn');
    if (!buttons.length) return;

    // 初期の日本語テキスト／HTMLを保持
    const jaTextCache = new Map();
    const jaHtmlCache = new Map();

    document.querySelectorAll('[data-i18n]').forEach(el => {
        jaTextCache.set(el, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        jaHtmlCache.set(el, el.innerHTML);
    });

    const applyLang = (lang, persist = true) => {
        const isEn = lang === 'en';
        document.documentElement.lang = isEn ? 'en' : 'ja';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = isEn && I18N_EN[key] ? I18N_EN[key] : jaTextCache.get(el);
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            el.innerHTML = isEn && I18N_EN[key] ? I18N_EN[key] : jaHtmlCache.get(el);
        });

        buttons.forEach(btn => {
            const active = btn.getAttribute('data-lang') === (isEn ? 'en' : 'ja');
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (persist) {
            try {
                localStorage.setItem('odakuto_lang', isEn ? 'en' : 'ja');
            } catch (_) {}
        }
    };

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            applyLang(btn.getAttribute('data-lang'), true);
        });
    });

    // URLパラメータ (?lang=en / ?lang=ja) → 保存済み設定 → デフォルト日本語
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    let savedLang = null;
    try {
        savedLang = localStorage.getItem('odakuto_lang');
    } catch (_) {}

    const initialLang = (urlLang === 'en' || urlLang === 'ja')
        ? urlLang
        : (savedLang === 'en' ? 'en' : 'ja');

    if (initialLang === 'en') {
        applyLang('en', false);
    }
};

// ===== 初期化 =====
document.addEventListener('DOMContentLoaded', () => {
    setupReveal();
    setupActiveNav();
    setupHeader();
    setupSmoothScroll();
    setupMagneticButtons();
    setupAuroraParallax();
    setupLanguageSwitch();
    console.log('ODAKUTO Portfolio — Vivid Bright Editorial (JP/EN) Active');
});
