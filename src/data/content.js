export const thumbs = {
  otemis: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#2b30ff"/><circle cx="350" cy="40" r="90" fill="#3a3fff"/>
    <rect x="40" y="40" width="320" height="230" rx="14" fill="#fff"/><rect x="40" y="40" width="80" height="230" rx="14" fill="#eceaff"/><rect x="106" y="40" width="14" height="230" fill="#eceaff"/>
    <rect x="56" y="62" width="48" height="8" rx="4" fill="#2b30ff"/>${[90,112,134,156].map(y=>`<rect x="56" y="${y}" width="40" height="6" rx="3" fill="#b9b7e0"/>`).join('')}
    <rect x="140" y="60" width="120" height="10" rx="5" fill="#0d0c22"/><rect x="140" y="78" width="70" height="7" rx="3.5" fill="#b9b7e0"/>
    ${[[150,60],[178,95],[206,75],[234,120],[262,88],[290,105]].map(([x,h],i)=>`<rect x="${x}" y="${245-h}" width="18" height="${h}" rx="4" fill="${i==3?'#ff6b4a':'#c9cbff'}"/>`).join('')}
    <circle cx="318" cy="88" r="26" fill="none" stroke="#eceaff" stroke-width="9"/><path d="M318 62a26 26 0 0 1 24 36" fill="none" stroke="#ffd166" stroke-width="9" stroke-linecap="round"/>
    <rect x="140" y="250" width="200" height="2" fill="#eceaff"/></svg>`,
  ice: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#ffd6e4"/><rect y="220" width="400" height="80" fill="#ffc2d6"/>
    <ellipse cx="200" cy="270" rx="120" ry="12" fill="#f3a9c2"/>
    ${[[130,'#8ef0c8'],[200,'#ff6b4a'],[270,'#ffd166']].map(([x,c],i)=>`<g transform="translate(${x},${i==1?-14:0})">
      <path d="M-30 150 L0 262 L30 150Z" fill="#e9a960"/><path d="M0 150 L0 262 L30 150Z" fill="#cf8c45"/>
      <path d="M-22 165 L16 200 M-14 188 L10 210 M10 165 L-16 196" stroke="#b97a39" stroke-width="2"/>
      <circle cx="0" cy="128" r="38" fill="${c}"/><path d="M-38 132a38 38 0 0 0 76 0 c-8 10 -14 2 -20 10 c-6 -8 -12 4 -18 -2 c-6 8 -14 -4 -20 4 c-6 -6 -12 2 -18 -12Z" fill="${c}"/>
      <circle cx="-12" cy="114" r="9" fill="#fff" opacity=".55"/></g>`).join('')}
    <circle cx="200" cy="58" r="8" fill="#c0392b"/><path d="M200 50 q6 -18 18 -20" stroke="#5a3" stroke-width="3" fill="none"/></svg>`,
  shinrai: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#0f5c63"/><circle cx="60" cy="260" r="110" fill="#137078"/>
    <rect x="70" y="50" width="230" height="200" rx="16" fill="#fff"/><rect x="70" y="50" width="230" height="46" rx="16" fill="#ff6b4a"/><rect x="70" y="80" width="230" height="16" fill="#ff6b4a"/>
    <rect x="110" y="36" width="10" height="30" rx="5" fill="#0d0c22"/><rect x="250" y="36" width="10" height="30" rx="5" fill="#0d0c22"/>
    ${Array.from({length:20},(_,i)=>{const x=88+(i%5)*42,y=110+Math.floor(i/5)*34;return `<rect x="${x}" y="${y}" width="30" height="24" rx="6" fill="${i==8?'#0f5c63':i==13?'#ffd166':'#eef3f3'}"/>`}).join('')}
    <circle cx="318" cy="200" r="46" fill="#ffd166"/><circle cx="318" cy="200" r="36" fill="#fff"/><path d="M318 176 V200 L334 210" stroke="#0d0c22" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`,
  ai: `<svg viewBox="0 0 400 300"><rect width="200" height="300" fill="#fff7e6"/><rect x="200" width="200" height="300" fill="#0d0c22"/>
    <circle cx="70" cy="70" r="26" fill="#ffd166"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<line x1="${70+Math.cos(a)*34}" y1="${70+Math.sin(a)*34}" x2="${70+Math.cos(a)*44}" y2="${70+Math.sin(a)*44}" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>`}).join('')}
    <path d="M345 48a26 26 0 1 0 20 40a22 22 0 0 1 -20 -40Z" fill="#c9cbff"/>
    ${[[110,150],[170,120],[230,160],[290,130],[150,210],[250,220]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#2b30ff"/>`).join('')}
    <path d="M110 150 L170 120 L230 160 L290 130 M170 120 L150 210 L250 220 L230 160 M110 150 L150 210 M290 130 L250 220" stroke="#2b30ff" stroke-width="2.5" fill="none" opacity=".8"/>
    <rect x="150" y="252" width="100" height="34" rx="17" fill="#2b30ff"/><circle cx="233" cy="269" r="12" fill="#fff"/></svg>`,
  poc: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#0d0c22"/>
    <g transform="translate(110 150)" fill="none" stroke="#8f93ff" stroke-width="4"><ellipse rx="80" ry="30"/><ellipse rx="80" ry="30" transform="rotate(60)"/><ellipse rx="80" ry="30" transform="rotate(120)"/></g><circle cx="110" cy="150" r="12" fill="#ff6b4a"/>
    <rect x="232" y="40" width="124" height="230" rx="22" fill="#1c1b3d" stroke="#3a3fff" stroke-width="3"/><rect x="276" y="52" width="36" height="7" rx="3.5" fill="#3a3fff"/>
    <rect x="248" y="74" width="92" height="52" rx="10" fill="#2b30ff"/><rect x="248" y="136" width="42" height="42" rx="10" fill="#ffd166"/><rect x="298" y="136" width="42" height="42" rx="10" fill="#ff6b4a"/>
    <rect x="248" y="188" width="92" height="12" rx="6" fill="#3d3c66"/><rect x="248" y="208" width="66" height="12" rx="6" fill="#3d3c66"/><rect x="248" y="232" width="92" height="22" rx="11" fill="#5cf2a6"/></svg>`,
  revamp: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#ff6b4a"/>
    <g transform="rotate(-6 110 160)"><rect x="30" y="80" width="150" height="130" rx="10" fill="#f1e5df"/><rect x="30" y="80" width="150" height="20" rx="10" fill="#c9b8ae"/><rect x="44" y="114" width="122" height="40" fill="#d8c9c0"/><rect x="44" y="162" width="58" height="8" fill="#c9b8ae"/><rect x="44" y="176" width="90" height="8" fill="#c9b8ae"/></g>
    <path d="M188 150 h34 m-12 -12 l12 12 l-12 12" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <g transform="rotate(4 300 150)"><rect x="232" y="56" width="148" height="190" rx="14" fill="#fff"/><rect x="232" y="56" width="148" height="24" rx="12" fill="#0d0c22"/><circle cx="246" cy="68" r="4" fill="#ff6b4a"/><circle cx="258" cy="68" r="4" fill="#ffd166"/>
    <rect x="246" y="94" width="120" height="62" rx="10" fill="#2b30ff"/><circle cx="340" cy="114" r="14" fill="#ffd166"/><rect x="246" y="166" width="56" height="56" rx="10" fill="#eceaff"/><rect x="310" y="166" width="56" height="56" rx="10" fill="#eceaff"/><rect x="258" y="178" width="30" height="6" rx="3" fill="#2b30ff"/><rect x="322" y="178" width="30" height="6" rx="3" fill="#ff6b4a"/></g></svg>`,
  care: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#1f2a44"/><circle cx="330" cy="60" r="80" fill="#263457"/>
    <rect x="50" y="50" width="220" height="160" rx="12" fill="#fff"/><rect x="50" y="50" width="220" height="22" rx="11" fill="#0d0c22"/><circle cx="64" cy="61" r="4" fill="#ff6a3d"/><circle cx="76" cy="61" r="4" fill="#ffd166"/>
    <rect x="66" y="88" width="120" height="10" rx="5" fill="#0d0c22"/><rect x="66" y="106" width="170" height="7" rx="3.5" fill="#c9cbff"/><rect x="66" y="120" width="150" height="7" rx="3.5" fill="#c9cbff"/>
    <rect x="66" y="142" width="80" height="50" rx="8" fill="#eceaff"/><rect x="156" y="142" width="98" height="50" rx="8" fill="#ffe3d6"/>
    <g transform="translate(290 190) rotate(-35)"><rect x="-10" y="-60" width="20" height="80" rx="6" fill="#ffd166"/><path d="M-22 -60a22 22 0 1 1 44 0l-8 0v-12h-28v12z" fill="#ff9ec7"/></g>
    <circle cx="110" cy="250" r="14" fill="#5cf2a6"/><path d="M103 250l5 5 9-10" stroke="#1f2a44" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="134" y="244" width="110" height="12" rx="6" fill="#3a4a72"/></svg>`
};
export const work = [
  {t:'otemis', tag:'AI platform', h:'Otemis AI platform', p:'Built the Admin and Operator modules of the Otemis AI platform, with issue reporting, machine selection and shift-based data entry features with form validation — using AI-assisted development with Claude AI.', s:['React.js','JavaScript','HTML5','Tailwind CSS','Claude AI']},
  {t:'ice', tag:'Brand website', h:'Ice cream brand', p:'Built a responsive website for an ice cream brand.', s:['Responsive web design']},
  {t:'shinrai', tag:'Business website', h:'Shinrai', p:'Built a responsive website for Shinrai, a booking and consulting business.', s:['Responsive web design','Booking & consulting']},
  {t:'ai', tag:'WordPress', h:'AI-focused website', p:'Developed an AI-focused website in WordPress with Elementor, including Light/Dark mode theming.', s:['WordPress','Elementor','Light/Dark mode']},
  {t:'poc', tag:'Proof of concept', h:'React + Tailwind PoC', p:'Built a proof of concept (PoC) in React.js and Tailwind CSS with a component-based, mobile-first interface.', s:['React.js','Tailwind CSS','Mobile-first design']},
  {t:'revamp', tag:'Website revamp', h:'Company website revamp', p:'Revamped company websites with a modern, responsive UI, improving layout consistency and user experience across devices.', s:['Responsive web design']},
  {t:'care', tag:'Website care', h:'PHP & Zifo client websites', p:'Maintained PHP and Zifo client websites with daily updates and UI fixes.', s:['PHP','UI fixes','Daily updates']}
];
export const tools = [
  {h:'Languages', c:'#ff6b4a', i:['JavaScript (ES6+)','HTML5','CSS3','Sass/SCSS']},
  {h:'Frameworks and libraries', c:'#ffd166', i:['React.js','Angular','Ionic','jQuery']},
  {h:'UI development', c:'#8f93ff', i:['Tailwind CSS','Bootstrap','Angular Material','Responsive web design','Mobile-first design','Cross-browser compatibility']},
  {h:'CMS and e-commerce', c:'#5cf2a6', i:['WordPress','Elementor','Webflow','Shopify','BigCommerce']},
  {h:'Tools', c:'#ff9ec4', i:['Figma','Git','Chrome DevTools','VS Code','Claude AI']},
  {h:'Other', c:'#ffffff', i:['Search engine optimization (SEO)','Form validation','Light/Dark mode theming']}
];

export const jobs = [
  { when: 'April 2026 – Present', title: 'Senior Software Engineer Level II', points: [
    ['Built the Admin and Operator modules of the ', 'Otemis AI platform', ' using React.js, JavaScript, HTML5 and Tailwind CSS, with AI-assisted development using Claude AI.'],
    'Developed issue reporting, machine selection and shift-based data entry features with form validation.',
    'Built responsive websites for an ice cream brand and for Shinrai (booking and consulting).',
    'Maintained PHP and Zifo client websites with daily updates and UI fixes.'] },
  { when: 'July 2025 – April 2026', title: 'Senior UI Developer', points: [
    'Revamped company websites with a modern, responsive UI, improving layout consistency and user experience across devices.',
    'Built a proof of concept in React.js and Tailwind CSS with a component-based, mobile-first interface.',
    'Developed WordPress websites with Elementor, including an AI-focused website with Light/Dark mode theming.'] },
  { when: 'January 2024 – June 2025', title: 'UI Developer', points: [
    'Developed responsive web pages and UI features using HTML5, CSS3, Sass, JavaScript, jQuery, Bootstrap and Angular.',
    'Built responsive, cross-browser compatible interfaces with Tailwind CSS, including Light/Dark mode support.',
    'Customized WordPress themes and plugins, enhanced existing layouts and implemented new page designs.'] },
  { when: 'December 2022 – December 2023', title: 'Associate Developer', points: [
    'Built responsive interfaces with HTML, CSS and JavaScript, following structured, maintainable coding practices.',
    'Contributed to web and hybrid mobile application development using Angular and Ionic.',
    'Supported WordPress projects through theme customization and frontend enhancements.'] },
];

export const rungs = [['Associate', 28], ['UI Developer', 50], ['Senior UI', 74], ['SSE Level II', 100]];

export const stats = [
  [4, 0, 'years of frontend experience'],
  [3, 0, 'promotions at Vinsinfo'],
  [5, 0, 'CMS and e-commerce platforms'],
  [8.3, 1, 'CGPA, B.E. at Sona College'],
];

export const marquee = ['React.js', 'Angular', 'Tailwind CSS', 'JavaScript ES6+', 'WordPress', 'Shopify', 'Webflow', 'Sass', 'Ionic', 'Figma', 'Elementor', 'BigCommerce'];

export const code = [['k','const '],['p','ramya'],['',' = {\n  role: '],['s','"Frontend Developer"'],['',',\n  city: '],['s','"Chennai"'],['',',\n  stack: ['],['s','"React"'],['',', '],['s','"Angular"'],['',',\n          '],['s','"Tailwind"'],['','],\n  buildsWith: '],['s','"AI"'],['',',\n  loves: '],['s','"friendly UI"'],['','\n};']];

export const contact = {
  email: 'ramya.techinfo2617@gmail.com',
  phone: '+91 9047302245',
  tel: '+919047302245',
  city: 'Chennai, Tamil Nadu, India',
};

export const summary = 'Frontend Developer with 4 years of experience building responsive web applications, business websites and e-commerce platforms using React.js, Angular, JavaScript (ES6+), HTML5, CSS3 and Tailwind CSS. Skilled in WordPress, Elementor, Webflow and Shopify development, cross-browser compatibility and SEO best practices. Promoted from Associate Developer to Senior Software Engineer at the same company.';

export const education = { degree: 'Bachelor of Engineering', school: 'Sona College of Technology, Salem', when: 'August 2018 – June 2022', cgpa: '8.3 / 10.00' };

export const company = 'Vinsinfo Pvt Ltd, Chennai';
