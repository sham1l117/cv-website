// Azerbaijani translations. English is the text in index.html.
// TEXT: keyed by the English text of a text node (trimmed).
// HTML: keyed by data-i18n, for paragraphs that contain inline markup.
// UI:   strings used by script.js.
window.I18N_AZ = {
  TEXT: {
    // Navigation and general
    'Skip to content': 'Məzmuna keç',
    'About': 'Haqqımda',
    'Skills': 'Bacarıqlar',
    'Projects': 'Layihələr',
    'Certifications': 'Sertifikatlar',
    'Experience': 'Təcrübə',
    'Education': 'Təhsil',
    'Contact': 'Əlaqə',
    'Back to top': 'Yuxarı qayıt',

    // Hero
    'Open to entry-level System Administrator roles': 'Başlanğıc səviyyəli Sistem Administratoru vəzifələrinə açığam',
    'Computer Engineering Student · System Administration & Networking': 'Kompüter mühəndisliyi tələbəsi · Sistem administrasiyası və şəbəkələr',
    'Hands-on lab experience in Windows Server administration, Cisco networking (CCNA track) and Linux.': 'Windows Server administrasiyası, Cisco şəbəkələri (CCNA proqramı) və Linux üzrə praktiki laboratoriya təcrübəsi.',
    'Contact me': 'Mənimlə əlaqə',
    'Baku, Azerbaijan': 'Bakı, Azərbaycan',

    // About
    "I'm a Computer Engineering student at Odlar Yurdu University and also study Cybersecurity and Network at STEP IT Academy. My hands-on lab work covers Windows Server administration, Cisco networking along the CCNA certification track, and Linux.":
      'Odlar Yurdu Universitetində Kompüter mühəndisliyi ixtisası üzrə təhsil alıram, eyni zamanda STEP IT Academy-də Kibertəhlükəsizlik və şəbəkə istiqamətində oxuyuram. Praktiki laboratoriya işlərim Windows Server administrasiyasını, CCNA sertifikasiya proqramı çərçivəsində Cisco şəbəkələrini və Linux-u əhatə edir.',

    // Skills
    'Technical skills': 'Texniki bacarıqlar',
    'Networking & protocols': 'Şəbəkə və protokollar',
    'Routing & switching': 'Marşrutlaşdırma və kommutasiya',
    'Cisco hardware': 'Cisco avadanlığı',
    'Systems & virtualization': 'Sistemlər və virtuallaşdırma',
    'Monitoring & troubleshooting': 'Monitorinq və nasazlıqların aradan qaldırılması',
    'Databases': 'Verilənlər bazaları',
    'Scripting & automation': 'Skriptlər və avtomatlaşdırma',
    'Version control': 'Versiyalara nəzarət',
    'Installation and configuration': 'Quraşdırma və konfiqurasiya',
    'Hardware Diagnostics (PCs, Printers, IP Phones)': 'Avadanlıq diaqnostikası (kompüterlər, printerlər, IP telefonlar)',
    'Configured switches, L3 switches and routers (IOS CLI); rebuilt Packet Tracer labs on real equipment.':
      'Kommutatorları, L3 kommutatorları və marşrutlaşdırıcıları konfiqurasiya etmişəm (IOS CLI); Packet Tracer laboratoriyalarını real avadanlıq üzərində yenidən qurmuşam.',

    // Projects
    'Projects & labs': 'Layihələr və laboratoriyalar',
    'Project · Linux': 'Layihə · Linux',
    'Project · Automation': 'Layihə · Avtomatlaşdırma',
    'Lab · Cisco equipment': 'Laboratoriya · Cisco avadanlığı',
    'Lab · Windows Server': 'Laboratoriya · Windows Server',
    'Private repository': 'Qapalı repozitoriya',
    'A Telegram bot that monitors an Ubuntu 22.04 / 24.04 server. It sends alerts about resources, services, the system journal, Docker containers, pending reboots, failed SSH logins and TLS certificates, and answers commands with server status.':
      'Ubuntu 22.04 / 24.04 serverini izləyən Telegram botu. Resurslar, servislər, sistem jurnalı, Docker konteynerləri, gözləyən yenidən yükləmələr, uğursuz SSH girişləri və TLS sertifikatları barədə xəbərdarlıq göndərir, əmrlərə cavab olaraq serverin vəziyyətini bildirir.',
    'Runs under systemd as an unprivileged user; each privileged command is allowlisted in sudoers.':
      'systemd altında imtiyazsız istifadəçi kimi işləyir; hər imtiyazlı əmrə sudoers-də ayrıca icazə verilib.',
    'System commands run without a shell, with timeouts and a minimal environment; the bot token is redacted from logs.':
      'Sistem əmrləri shell olmadan, vaxt limiti və minimal mühitlə icra olunur; bot tokeni loglarda gizlədilir.',
    'Logs to journald; tested with pytest, with system calls mocked.':
      'Logları journald-a yazır; sistem çağırışları əvəzlənməklə (mock) pytest ilə test olunub.',
    'DevOps roadmap tracker': 'DevOps yol xəritəsi izləyicisi',
    'A local web app that turns my DevOps learning roadmap into daily tasks, tracks progress and study time, and sends reminders through a Telegram bot.':
      'DevOps öyrənmə planımı gündəlik tapşırıqlara çevirən, irəliləyişi və dərs vaxtını izləyən, Telegram botu vasitəsilə xatırlatmalar göndərən lokal veb tətbiq.',
    'Data kept locally in SQLite, with automatic daily backups.':
      'Məlumatlar lokal olaraq SQLite-da saxlanılır, hər gün avtomatik ehtiyat nüsxə çıxarılır.',
    'Scheduled reminders run on Cloudflare Workers, so they arrive even when the computer is off.':
      'Planlaşdırılmış xatırlatmalar Cloudflare Workers üzərində işləyir, buna görə kompüter sönülü olsa belə gəlir.',
    'Windows autostart scripts; Telegram bot bound to a single chat.':
      'Windows avtomatik başlatma skriptləri; Telegram botu yalnız bir çata bağlıdır.',
    'Hands-on labs on real Cisco equipment': 'Real Cisco avadanlığı üzərində praktiki laboratoriyalar',
    'Built small topologies on physical Cisco switches, L3 switches and routers, configured through the IOS CLI, and rebuilt Packet Tracer labs on real equipment.':
      'Fiziki Cisco kommutatorları, L3 kommutatorları və marşrutlaşdırıcıları üzərində kiçik topologiyalar qurmuş, onları IOS CLI vasitəsilə konfiqurasiya etmiş və Packet Tracer laboratoriyalarını real avadanlıqda yenidən qurmuşam.',
    'Technologies practised in these labs': 'Bu laboratoriyalarda tətbiq etdiyim texnologiyalar',
    'Windows Server domain lab': 'Windows Server domen laboratoriyası',
    'A small practice domain in virtual machines on VMware / VirtualBox, with Windows 10/11 clients.':
      'VMware / VirtualBox virtual maşınlarında Windows 10/11 klientləri ilə kiçik təcrübə domeni.',
    'Installed Windows Server and set up a domain controller with AD DS and DNS.':
      'Windows Server quraşdırmış, AD DS və DNS ilə domen kontrolleri qurmuşam.',
    'Joined Windows 10/11 clients to the domain.': 'Windows 10/11 klientlərini domenə qoşmuşam.',
    'Created organizational units, users and groups.': 'Təşkilati vahidlər (OU), istifadəçilər və qruplar yaratmışam.',
    'Configured basic Group Policies, such as a password policy.': 'Əsas qrup siyasətlərini, məsələn, parol siyasətini konfiqurasiya etmişəm.',
    'Set up Remote Desktop Services for remote access.': 'Uzaqdan giriş üçün Remote Desktop Services qurmuşam.',

    // Certifications
    'All badges on Credly': 'Credly-də bütün nişanlar',
    'Issued Mar 2026': 'Verilib: mart 2026',
    'Issued May 2026': 'Verilib: may 2026',
    'Issued Jul 2026': 'Verilib: iyul 2026',
    'Verify': 'Yoxla',

    // Experience
    'Experience & activities': 'Təcrübə və fəaliyyətlər',
    'Volunteering': 'Könüllülük',
    'Sep 2026': 'Sentyabr 2026',
    'May 2026': 'May 2026',
    'Sep 2025': 'Sentyabr 2025',
    'Grandstand Volunteer': 'Tribuna könüllüsü',
    'Multimedia Volunteer': 'Multimedia könüllüsü',
    'Logistics Volunteer': 'Logistika könüllüsü',
    'Guided guests in the Grandstand area and supported volunteer teammates during operations.':
      'Tribuna zonasında qonaqlara istiqamət vermiş, iş zamanı könüllü komanda yoldaşlarıma dəstək olmuşam.',
    'Supported photo and video teams during event coverage; tracked multimedia equipment.':
      'Tədbirin işıqlandırılması zamanı foto və video komandalarına dəstək olmuş, multimedia avadanlığının uçotunu aparmışam.',
    'Logistics support: packed race-marshal gift packages, sorted and tracked warehouse inventory.':
      'Logistika dəstəyi: yarış marşalları üçün hədiyyə paketlərini qablaşdırmış, anbar inventarını çeşidləmiş və uçotunu aparmışam.',

    // Education
    '2025 – Present': '2025 – indiyədək',
    'Odlar Yurdu University': 'Odlar Yurdu Universiteti',
    'Computer Engineering': 'Kompüter mühəndisliyi',
    'Cybersecurity and Network': 'Kibertəhlükəsizlik və şəbəkə',

    // Contact
    'Open to entry-level System Administrator roles. The quickest way to reach me is by email.':
      'Başlanğıc səviyyəli Sistem Administratoru vəzifələrinə açığam. Mənimlə ən tez e-poçt vasitəsilə əlaqə saxlamaq olar.',
    'Email me': 'E-poçt göndər',
    'Copy email address': 'E-poçt ünvanını kopyala',
    'Email': 'E-poçt',
    'Location': 'Məkan'
  },

  HTML: {
    about2: 'Xüsusilə <strong>Linux administrasiyası</strong> ilə maraqlanıram və Debian, Ubuntu Server və AlmaLinux üzərində laboratoriya işlərimdə bu sahədəki bacarıqlarımı inkişaf etdirirəm.',
    about3: 'Başlanğıc səviyyəli <strong>Sistem Administratoru</strong> vəzifəsi axtarıram. Məqsədim gələcəkdə <strong>DevOps</strong> istiqamətində — CI/CD, konteynerləşdirmə və bulud infrastrukturu sahəsində inkişaf etməkdir.'
  },

  UI: {
    menuOpen: 'Menyunu aç',
    menuClose: 'Menyunu bağla',
    language: 'Dil',
    copied: 'E-poçt ünvanı kopyalandı.'
  }
};
