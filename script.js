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
        '.yt-card',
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
        '.yt-gallery-grid',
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
    if (window.matchMedia('(max-width: 1024px)').matches) return;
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
    'profile.hobbies': 'Travel / Talking with people / Cross-cultural exchange / Disney',

    'ach.ezofrogs': 'Ezofrogs 6th Cohort (2026) <i class="fa-solid fa-arrow-up-right-from-square pill-ext-icon"></i>',
    'ach.entx': 'Ent-X Special Award (2026) <i class="fa-solid fa-arrow-up-right-from-square pill-ext-icon"></i>',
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

    'vision.lead': '<span>Building my dream theme park and</span><br class="mobile-hidden"> <span>next-generation entertainment with technology.</span>',
    'vision.text': '<span>I love seeing people smile the way they do when visiting Disney,</span><br class="mobile-hidden"> <span>and I believe everything begins with a spark of excitement.</span><br><br><span>That is why I want to harness technology to turn excitement into </span><span class="text-black">real-world experiences you can never get at home</span><span> —</span><br class="mobile-hidden"> <span>delivering entertainment that truly moves people\'s hearts.</span><br><br><span>"DREAM EXPO," currently in development, is the very first step.</span><br class="mobile-hidden"> <span>By starting with what I can build today and putting it in people\'s hands, I am bringing this dream closer to reality.</span>',
    'vision.caption': 'Key Visual for "DREAM EXPO" — VR Theme Park Currently in Development',
    'vision.cta': 'View Project <i class="fa-solid fa-arrow-down"></i>',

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
    'tl.entx.link': 'Visit Ent-X Official Site <i class="fa-solid fa-arrow-up-right-from-square"></i>',
    'tl.2026.06.title': 'Selected for Innovator Program "Ezofrogs" 6th Cohort',
    'tl.2026.06.desc': 'Passed the competitive selection to launch future-shaping innovation projects.',
    'tl.ezofrogs.link': 'Read Ezofrogs 6th Cohort Announcement <i class="fa-solid fa-arrow-up-right-from-square"></i>',

    'proj.dream.title': 'DREAM EXPO — Future World Expo 2100',
    'proj.dream.desc': 'An ever-evolving VR theme park built around the vision "where everyone is the protagonist." Across four lakeside pavilions (GREEN, HOPE, FUTURE, DRAMATIC), visitors encounter unknown creatures, journey into space, and create their own works to leave behind for the next guest to play with. Built for Meta Quest 3S and showcased at hands-on workshops for children in Kushiro.',
    'proj.dream.playBadge': 'Watch PR Videos (3)',
    'proj.dream.vid1': 'Official PR "Play. Create. Share." (40s)',
    'proj.dream.vid2': 'Meta Quest 3S Live Footage PR (36s)',
    'proj.dream.vid3': 'Teaser "Glimpse" (37s)',
    'proj.dream.tab1': 'Play. Create. Share. (40s)',
    'proj.dream.tab2': 'Quest 3S Footage (36s)',
    'proj.dream.tab3': 'Glimpse Teaser (37s)',
    'proj.dream.modalCap1': 'DREAM EXPO — Play. Create. Share. (Official PR Video)',
    'proj.dream.modalCap2': 'DREAM EXPO — Meta Quest 3S In-Headset Live PR Video',
    'proj.dream.modalCap3': 'DREAM EXPO — Glimpse (World Teaser)',
    'proj.dream.cap.panorama': 'In-Headset World Panorama — Future Expo 2100',
    'proj.dream.cap.orbit': 'Key Visual — A Theme Park Where Everyone Shines',
    'proj.dream.cap.green': 'GREEN Pavilion — Encounters with Forest Creatures',
    'proj.dream.cap.hope': 'HOPE Pavilion — Draw Your Own World & Leave It Behind',
    'proj.dream.cap.future': 'FUTURE Pavilion — Space Observatory Voyage',
    'proj.dream.cap.dramatic': 'DRAMATIC Pavilion — Immersive Light Theater',

    'proj.1.title': 'Ent-X / Hanabito',
    'proj.1.desc': 'Developed "Hanabito," a next-generation learning app focused on an intuitive user interface and a system designed to maximize learning efficiency.',
    'proj.1.link': 'Ent-X Official Site <i class="fa-solid fa-arrow-up-right-from-square"></i>',
    'proj.2.title': 'Kushiro KOSEN Entrepreneurship Club',
    'proj.2.desc': 'Hosting workshops, business contests, study sessions with local entrepreneurs, and running "Your Fun Club" in partnership with local businesses. We also collaborate with other KOSEN colleges to nurture dream-realizing talent from Kushiro to Japan and the world. Feel free to reach out for collaborations!',
    'proj.3.title': 'Self-Branding Original Business Card Design',
    'proj.3.desc': 'Designed end-to-end—from layout to avatar illustration and logo placement—to express my dual identity: a formal front side in traditional serif typography representing Kushiro KOSEN, paired with a colorful, approachable back side representing the Entrepreneurship Club.',

    'gal.1': 'Thailand Study Abroad (2024.08)',
    'gal.2': 'Ent-X Special Award (2026.03)',
    'gal.3': 'Entrepreneurship Club Study Session',
    'gal.4': 'Local Community Collaboration',

    'yt.title': 'My YouTube Channel Videos',
    'yt.channelLink': 'Visit Channel (@odakuto_58) <i class="fa-solid fa-arrow-up-right-from-square"></i>',
    'yt.1': 'DREAM EXPO — An Ever-Evolving Theme Park Where Anyone Can Be a Creator',
    'yt.2': 'Kuto Oda — Looking Back on My Journey (KOSEN Student)',
    'yt.3': 'A KOSEN Student Aiming for the World! 4-Month Vlog',
    'yt.4': 'Freezing Convenience Store Vlog by KOSEN Students (Kushiro)',

    'news.1': 'Selected for Hokkaido Student Innovator Program "Ezofrogs" 6th Cohort <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.72rem; margin-left: 6px; color: var(--ink-subtle);"></i>',
    'news.2': 'Awarded Special Prize as a Dev Team Member at Business Contest "Ent-X" <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.72rem; margin-left: 6px; color: var(--ink-subtle);"></i>',
    'news.3': 'Founded the Entrepreneurship Club at Kushiro KOSEN & Appointed President',

    'contact.badge': 'NOW RECRUITING — Looking for Teammates & Collaborators',
    'contact.title': 'Let\'s build an exciting<br class="mobile-br"> future together.',
    'contact.desc': 'I am looking for teammates to help build my dream theme park "DREAM EXPO" and create next-generation entertainment together. Whether you\'d like to join in development, design, or planning, collaborate on events, or commission a project—I\'d love to hear from you!',
    'contact.card1.title': 'Join as a Teammate',
    'contact.card1.desc': 'Unity, VR, 3D, design, video, or planning—looking for creators who want to build DREAM EXPO and new experiences together.',
    'contact.card2.title': 'Collaborations & Workshops',
    'contact.card2.desc': 'Co-hosting VR hands-on workshops for kids or collaborating with companies, municipalities, schools, and communities.',
    'contact.card3.title': 'Project & Work Requests',
    'contact.card3.desc': 'App & prototype development, pitch deck / web design, event planning, or speaking inquiries.',
    'contact.btn': 'Join the Team / Open Contact Form',
    'contact.note': '* Opens Google Form in a new tab. Even a casual "I\'d love to chat" or "I want to help out" is warmly welcome—feel free to reach out via DM or email too!',

    'alt.featuredVideo': 'Featured on Minna no KOSEN Channel documentary',
    'alt.visionImage': 'DREAM EXPO — A theme park where everyone is the protagonist',
    'alt.dreamPanorama': 'DREAM EXPO world panorama',
    'alt.businessCard': 'Kushiro KOSEN & Entrepreneurship Club original business card design'
};

const setupLanguageSwitch = () => {
    const buttons = document.querySelectorAll('.lang-btn');
    if (!buttons.length) return;

    // 初期の日本語テキスト／HTML／altを保持
    const jaTextCache = new Map();
    const jaHtmlCache = new Map();
    const jaAltCache = new Map();

    document.querySelectorAll('[data-i18n]').forEach(el => {
        jaTextCache.set(el, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        jaHtmlCache.set(el, el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        jaAltCache.set(el, el.getAttribute('alt') || '');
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

        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
            const key = el.getAttribute('data-i18n-alt');
            el.setAttribute('alt', isEn && I18N_EN[key] ? I18N_EN[key] : jaAltCache.get(el));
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
    return { applyLang };
};

// ===== 8. DREAM EXPO インタラクティブギャラリー =====
const setupDreamExpoGallery = () => {
    const picture = document.getElementById('dream-expo-main-picture');
    const caption = document.getElementById('dream-expo-stage-caption');
    const thumbs = document.querySelectorAll('.project-thumb');
    if (!picture || !caption || !thumbs.length) return;

    const source = picture.querySelector('source');
    const img = picture.querySelector('img');

    const updateCaptionForLang = (thumb) => {
        const key = thumb.getAttribute('data-cap-key');
        const ja = thumb.getAttribute('data-cap-ja') || '';
        const isEn = document.documentElement.lang === 'en';
        caption.setAttribute('data-i18n', key);
        caption.textContent = (isEn && I18N_EN[key]) ? I18N_EN[key] : ja;
    };

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const webp = thumb.getAttribute('data-webp');
            const jpg = thumb.getAttribute('data-jpg');
            if (source && webp) source.setAttribute('srcset', webp);
            if (img && jpg) {
                img.setAttribute('src', jpg);
                img.setAttribute('alt', thumb.getAttribute('aria-label') || 'DREAM EXPO');
            }
            thumbs.forEach(t => {
                const active = t === thumb;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            updateCaptionForLang(thumb);
        });
    });

    // 言語切替時にも現在アクティブなサムネイルのキャプションを同期
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const activeThumb = document.querySelector('.project-thumb.active');
            if (activeThumb) {
                requestAnimationFrame(() => updateCaptionForLang(activeThumb));
            }
        });
    });
};

// ===== 9. PR動画モーダル（複数本切替対応） =====
const DREAM_EXPO_VIDEOS = {
    'play-create-share': {
        src: 'assets/video/dream-expo-pr.mp4',
        capKey: 'proj.dream.modalCap1',
        capJa: 'DREAM EXPO — Play. Create. Share. (公式PR動画)'
    },
    'quest3s': {
        src: 'assets/video/dream-expo-quest3s.mp4',
        capKey: 'proj.dream.modalCap2',
        capJa: 'DREAM EXPO — Meta Quest 3S 実機プレイPR動画'
    },
    'glimpse': {
        src: 'assets/video/dream-expo-glimpse.mp4',
        capKey: 'proj.dream.modalCap3',
        capJa: 'DREAM EXPO — Glimpse (世界観ティザー)'
    }
};

const setupVideoModal = () => {
    const modal = document.getElementById('video-modal');
    const player = document.getElementById('video-modal-player');
    const caption = document.getElementById('video-modal-caption');
    const tabs = modal ? modal.querySelectorAll('[data-video-tab]') : [];
    if (!modal || !player) return;

    let currentVideoId = 'play-create-share';

    const updateModalCaption = (videoId) => {
        const meta = DREAM_EXPO_VIDEOS[videoId];
        if (!meta || !caption) return;
        const isEn = document.documentElement.lang === 'en';
        caption.setAttribute('data-i18n', meta.capKey);
        caption.textContent = (isEn && I18N_EN[meta.capKey]) ? I18N_EN[meta.capKey] : meta.capJa;
    };

    const loadVideo = (videoId, autoplay = true) => {
        const meta = DREAM_EXPO_VIDEOS[videoId] || DREAM_EXPO_VIDEOS['play-create-share'];
        currentVideoId = DREAM_EXPO_VIDEOS[videoId] ? videoId : 'play-create-share';

        tabs.forEach(tab => {
            const active = tab.getAttribute('data-video-tab') === currentVideoId;
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        if (player.getAttribute('src') !== meta.src) {
            player.setAttribute('src', meta.src);
        }
        updateModalCaption(currentVideoId);
        player.currentTime = 0;
        if (autoplay) {
            player.play().catch(() => {});
        }
    };

    const openModal = (videoId) => {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        loadVideo(videoId, true);
    };

    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        player.pause();
    };

    document.querySelectorAll('[data-video-id]').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.getAttribute('data-video-id')));
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => loadVideo(tab.getAttribute('data-video-tab'), true));
    });

    modal.querySelectorAll('[data-video-close]').forEach(el => {
        el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            requestAnimationFrame(() => updateModalCaption(currentVideoId));
        });
    });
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
    setupDreamExpoGallery();
    setupVideoModal();
    console.log('ODAKUTO Portfolio — Vivid Bright Editorial (JP/EN) Active');
});
