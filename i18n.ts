
import React from 'react';
import type { Project, Skill, Testimonial, Experience } from './types';

export const SKILLS: { [key: string]: Skill[] } = {
  'frontend': [
    { name: 'HTML', icon: React.createElement('i', { className: "fab fa-html5 text-2xl text-orange-500" }) },
    { name: 'React', icon: React.createElement('i', { className: "fab fa-react text-2xl text-cyan-400" }) },
    { name: 'TypeScript', icon: React.createElement('i', { className: "fas fa-code text-2xl text-blue-500" }) },
    { name: 'Tailwind CSS', icon: React.createElement('i', { className: "fas fa-paint-brush text-2xl text-teal-400" }) },
    { name: 'Next.js', icon: React.createElement('i', { className: "fas fa-arrow-right text-2xl text-gray-300" }) },
  ],
  'backend': [
    { name: 'Node.js', icon: React.createElement('i', { className: "fab fa-node-js text-2xl text-green-500" }) },
    { name: 'PHP', icon: React.createElement('i', { className: "fab fa-php text-2xl text-indigo-400" }) },
    { name: 'Supabase', icon: React.createElement('i', { className: "fas fa-database text-2xl text-emerald-400" }) },
    { name: 'MySQL', icon: React.createElement('i', { className: "fas fa-database text-2xl text-blue-400" }) },
  ],
  'tools': [
    { name: 'Git & GitHub', icon: React.createElement('i', { className: "fab fa-github text-2xl text-gray-300" }) },
    { name: 'Adobe Photoshop', icon: React.createElement('i', { className: "fas fa-palette text-2xl text-blue-500" }) },
    { name: 'CorelDRAW', icon: React.createElement('i', { className: "fas fa-vector-square text-2xl text-green-600" }) },
  ]
};

const PROJECTS_ID: Project[] = [
  {
    title: 'Sistem Informasi Desa Digital Palangsari',
    description: 'Aplikasi manajemen desa terintegrasi yang mencakup administrasi kependudukan, layanan surat-menyurat online, dan penyebaran informasi publik. Dibuat untuk meningkatkan efisiensi pelayanan dan transparansi pemerintah desa.',
    longDescription: `<p class="mb-4">Sistem Informasi Desa Digital (SID) Palangsari adalah sebuah platform komprehensif yang dirancang untuk merevolusi cara pemerintah desa mengelola administrasi dan berinteraksi dengan warganya. Proyek ini lahir dari kebutuhan nyata untuk meningkatkan efisiensi, transparansi, dan aksesibilitas layanan publik di tingkat desa, yang seringkali masih bergantung pada proses manual dan birokrasi yang panjang.</p><p class="mb-4"><strong>Fitur Utama:</strong></p><ul class="list-disc list-inside mb-4 space-y-2"><li><strong>Dashboard Analitik:</strong> Memberikan gambaran real-time tentang data vital desa, seperti demografi penduduk, total aset, dan status pembangunan.</li><li><strong>Administrasi Kependudukan:</strong> Modul lengkap untuk mengelola data penduduk, kartu keluarga, kelahiran, kematian, dan migrasi.</li><li><strong>Layanan Surat Online:</strong> Warga dapat mengajukan permohonan berbagai jenis surat secara online, mengurangi kebutuhan untuk datang langsung ke kantor desa.</li><li><strong>Manajemen Keuangan & Aset:</strong> Fitur untuk mencatat dan melaporkan anggaran desa, realisasi belanja, serta inventaris aset desa.</li></ul><p class="mb-4"><strong>Arsitektur & Teknologi:</strong> Aplikasi ini dibangun menggunakan Next.js di sisi frontend, Supabase sebagai Backend-as-a-Service (BaaS), dan dirancang dengan Tailwind CSS untuk menciptakan desain yang bersih, modern, dan responsif.</p>`,
    tags: ['React', 'Next.js', 'Supabase', 'Tailwind CSS'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1fhPy8YlMklccrlgpOd0WodfnCjNkv5PZ',
  },
  {
    title: 'Aplikasi Payroll Koperasi Susu Bice',
    description: 'Aplikasi payroll untuk manajemen pembayaran setoran susu dari anggota ke koperasi. Mengotomatisasi perhitungan, pencatatan, dan pelaporan pembayaran.',
    longDescription: `<p class="mb-4">Aplikasi Payroll Koperasi Susu Bice adalah solusi digital yang dirancang untuk mengatasi tantangan administrasi pembayaran dalam ekosistem koperasi. Proses manual sebelumnya rentan terhadap kesalahan, memakan waktu, dan kurang transparan.</p><p class="mb-4"><strong>Fitur Utama:</strong></p><ul class="list-disc list-inside mb-4 space-y-2"><li><strong>Manajemen Anggota:</strong> Sistem terpusat untuk mengelola data seluruh anggota koperasi.</li><li><strong>Pencatatan Setoran Harian:</strong> Petugas dapat dengan mudah mencatat jumlah setoran susu harian dari setiap anggota.</li><li><strong>Kalkulasi Payroll Otomatis:</strong> Aplikasi secara otomatis menghitung total pembayaran untuk setiap anggota berdasarkan jumlah setoran.</li><li><strong>Laporan & Riwayat:</strong> Menghasilkan laporan pembayaran yang detail untuk transparansi dan keperluan audit.</li></ul><p class="mb-4"><strong>Arsitektur & Teknologi:</strong> Aplikasi ini dibangun dengan antarmuka frontend menggunakan React, backend yang ditenagai oleh Node.js, dan database MySQL. Solusi ini secara drastis mengurangi beban kerja administratif dan meningkatkan akurasi.</p>`,
    tags: ['React', 'Node.js', 'Payroll', 'Koperasi'],
    imageUrl: 'https://lh3.googleusercontent.com/d/14eTvxmAcGjlkp__jjEw6Y0BN04HZu4S6',
  },
  {
    title: 'Panduan Praktis Desa (Panduprades)',
    description: 'Platform e-learning yang dirancang khusus untuk meningkatkan kapasitas dan kompetensi perangkat desa melalui modul pembelajaran interaktif dan materi yang relevan.',
    longDescription: `<p class="mb-4">Panduprades (Panduan Praktis Desa) adalah sebuah platform e-learning inovatif yang didedikasikan untuk peningkatan kapasitas aparatur pemerintah desa. Platform ini menyediakan sumber belajar yang terstruktur, mudah diakses, dan relevan.</p><p class="mb-4"><strong>Fitur Utama:</strong></p><ul class="list-disc list-inside mb-4 space-y-2"><li><strong>Modul Pembelajaran Terstruktur:</strong> Materi disajikan dalam bentuk modul-modul yang fokus pada topik spesifik seperti manajemen keuangan desa dan perencanaan pembangunan.</li><li><strong>Konten Interaktif:</strong> Pembelajaran diperkaya dengan kuis, studi kasus, dan video penjelasan.</li><li><strong>Pelacakan Kemajuan Belajar:</strong> Setiap pengguna memiliki dasbor pribadi untuk memantau kemajuan belajar mereka.</li><li><strong>Perpustakaan Digital:</strong> Pusat sumber daya yang berisi kumpulan peraturan terbaru, template dokumen, dan panduan praktis.</li></ul><p class="mb-4"><strong>Arsitektur & Teknologi:</strong> Dibangun dengan React dan TypeScript, Panduprades menawarkan antarmuka yang bersih dan sangat responsif. Platform ini dirancang sebagai Progressive Web App (PWA) untuk memungkinkan akses offline.</p>`,
    tags: ['React', 'TypeScript', 'E-learning', 'Pemerintahan Desa'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1t1ba9skNnTRmQS4F10QkykStzgAR5CmZ',
    liveUrl: 'https://panduprades.vercel.app/',
  }
];

const PROJECTS_EN: Project[] = [
  {
    title: 'Palangsari Digital Village Information System',
    description: 'An integrated village management application covering population administration, online correspondence services, and public information dissemination. Created to improve service efficiency and transparency of village government.',
    longDescription: `<p class="mb-4">The Palangsari Digital Village Information System (SID) is a comprehensive platform designed to revolutionize how the village government manages administration and interacts with its citizens. This project was born from a real need to improve the efficiency, transparency, and accessibility of public services at the village level, which often still rely on manual processes and lengthy bureaucracy.</p><p class="mb-4"><strong>Key Features:</strong></p><ul class="list-disc list-inside mb-4 space-y-2"><li><strong>Analytical Dashboard:</strong> Provides a real-time overview of vital village data, such as population demographics, total assets, and development status.</li><li><strong>Population Administration:</strong> A complete module for managing resident data, family cards, births, deaths, and migrations.</li><li><strong>Online Letter Services:</strong> Residents can apply for various types of letters online, reducing the need to visit the village office in person.</li><li><strong>Financial & Asset Management:</strong> Features for recording and reporting the village budget, expenditure realization, and village asset inventory.</li></ul><p class="mb-4"><strong>Architecture & Technology:</strong> The application is built using Next.js on the frontend, Supabase as a Backend-as-a-Service (BaaS), and designed with Tailwind CSS to create a clean, modern, and responsive design.</p>`,
    tags: ['React', 'Next.js', 'Supabase', 'Tailwind CSS'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1fhPy8YlMklccrlgpOd0WodfnCjNkv5PZ',
  },
  {
    title: 'Bice Milk Cooperative Payroll Application',
    description: 'A payroll application for managing milk deposit payments from members to the cooperative. It automates the calculation, recording, and reporting of payments.',
    longDescription: `<p class="mb-4">The Bice Milk Cooperative Payroll Application is a digital solution designed to address the challenges of payment administration in a cooperative ecosystem. The previous manual process was prone to errors, time-consuming, and lacked transparency.</p><p class="mb-4"><strong>Key Features:</strong></p><ul class="list-disc list-inside mb-4 space-y-2"><li><strong>Member Management:</strong> A centralized system for managing all cooperative member data.</li><li><strong>Daily Deposit Logging:</strong> Officers can easily record the daily amount of milk deposited by each member.</li><li><strong>Automatic Payroll Calculation:</strong> The application automatically calculates the total payment for each member based on their deposits.</li><li><strong>Reports & History:</strong> Generates detailed payment reports for transparency and auditing purposes.</li></ul><p class="mb-4"><strong>Architecture & Technology:</strong> This application is built with a React frontend, a Node.js powered backend, and a MySQL database. This solution drastically reduces the administrative workload and increases accuracy.</p>`,
    tags: ['React', 'Node.js', 'Payroll', 'Cooperative'],
    imageUrl: 'https://lh3.googleusercontent.com/d/14eTvxmAcGjlkp__jjEw6Y0BN04HZu4S6',
  },
  {
    title: 'Practical Village Guide (Panduprades)',
    description: 'An e-learning platform specifically designed to enhance the capacity and competence of village officials through interactive learning modules and relevant materials.',
    longDescription: `<p class="mb-4">Panduprades (Practical Village Guide) is an innovative e-learning platform dedicated to increasing the capacity of village government officials. The platform provides structured, accessible, and relevant learning resources.</p><p class="mb-4"><strong>Key Features:</strong></p><ul class="list-disc list-inside mb-4 space-y-2"><li><strong>Structured Learning Modules:</strong> Material is presented in modules focused on specific topics like village financial management and development planning.</li><li><strong>Interactive Content:</strong> Learning is enriched with quizzes, case studies, and video explanations.</li><li><strong>Progress Tracking:</strong> Each user has a personal dashboard to monitor their learning progress.</li><li><strong>Digital Library:</strong> A resource center containing the latest regulations, document templates, and practical guides.</li></ul><p class="mb-4"><strong>Architecture & Technology:</strong> Built with React and TypeScript, Panduprades offers a clean and highly responsive interface. The platform is designed as a Progressive Web App (PWA) to allow for offline access.</p>`,
    tags: ['React', 'TypeScript', 'E-learning', 'Village Governance'],
    imageUrl: 'https://lh3.googleusercontent.com/d/1t1ba9skNnTRmQS4F10QkykStzgAR5CmZ',
    liveUrl: 'https://panduprades.vercel.app/',
  }
];

const EXPERIENCE_ID: Experience[] = [
    {
        role: "Senior Frontend Engineer",
        company: "Innovatech Solutions Inc.",
        period: "Jan 2022 - Sekarang",
        description: [
            "Memimpin pengembangan platform e-commerce dengan lalu lintas tinggi menggunakan Next.js, menghasilkan peningkatan waktu muat halaman sebesar 40%.",
            "Merancang dan mengimplementasikan pustaka komponen di Storybook, meningkatkan kecepatan pengembangan sebesar 30%.",
            "Membimbing developer junior, melakukan tinjauan kode, dan menetapkan praktik terbaik frontend.",
        ],
    },
    {
        role: "Frontend Developer",
        company: "DigitalCrafters Co.",
        period: "Jun 2019 - Des 2021",
        description: [
            "Mengembangkan dan memelihara aplikasi web yang berhadapan dengan klien menggunakan React dan TypeScript.",
            "Berkolaborasi dengan desainer UI/UX untuk menerjemahkan mockup menjadi antarmuka pengguna yang responsif dan interaktif.",
            "Mengintegrasikan RESTful API dan mengoptimalkan kinerja aplikasi, mengurangi waktu respons API sebesar 20%.",
        ],
    },
    {
        role: "Junior Web Developer",
        company: "WebWeavers Agency",
        period: "Jul 2017 - Mei 2019",
        description: [
            "Membangun dan menata situs web untuk bisnis kecil hingga menengah menggunakan HTML, CSS, dan JavaScript.",
            "Membantu developer senior dalam membangun fitur untuk aplikasi yang lebih besar.",
            "Memperoleh pengetahuan dasar dalam pengembangan web dan metodologi agile.",
        ],
    },
];

const EXPERIENCE_EN: Experience[] = [
    {
        role: "Senior Frontend Engineer",
        company: "Innovatech Solutions Inc.",
        period: "Jan 2022 - Present",
        description: [
            "Led the development of a high-traffic e-commerce platform using Next.js, resulting in a 40% improvement in page load times.",
            "Architected and implemented a component library in Storybook, increasing development speed by 30%.",
            "Mentored junior developers, conducted code reviews, and established frontend best practices.",
        ],
    },
    {
        role: "Frontend Developer",
        company: "DigitalCrafters Co.",
        period: "Jun 2019 - Dec 2021",
        description: [
            "Developed and maintained client-facing web applications using React and TypeScript.",
            "Collaborated with UI/UX designers to translate mockups into responsive and interactive user interfaces.",
            "Integrated RESTful APIs and optimized application performance, reducing API response times by 20%.",
        ],
    },
    {
        role: "Junior Web Developer",
        company: "WebWeavers Agency",
        period: "Jul 2017 - May 2019",
        description: [
            "Built and styled websites for small to medium-sized businesses using HTML, CSS, and JavaScript.",
            "Assisted senior developers in building features for larger applications.",
            "Gained foundational knowledge in web development and agile methodologies.",
        ],
    },
];


const TESTIMONIALS_ID: Testimonial[] = [
  {
    quote: "Keahliannya dalam React dan UI/UX membawa aplikasi desa kami ke level berikutnya. Hasilnya tidak hanya fungsional tapi juga mudah digunakan oleh warga.",
    name: "Budi Santoso",
    title: "Kepala Desa Makmur Jaya"
  },
  {
    quote: "Developer yang sangat berbakat. Beliau dengan cepat memahami kebutuhan bisnis kami dan memberikan solusi aplikasi kasir yang sangat membantu usaha kami. Sangat direkomendasikan.",
    name: "Siti Aminah",
    title: "Pemilik UMKM Batik Ceria"
  },
  {
    quote: "Perhatiannya terhadap detail dan komitmen pada kualitas luar biasa. Website pariwisata yang dibuatnya berhasil meningkatkan jumlah pengunjung ke desa kami. Profesional sejati.",
    name: "Agus Wijaya",
    title: "Ketua Kelompok Sadar Wisata"
  }
];

const TESTIMONIALS_EN: Testimonial[] = [
  {
    quote: "His expertise in React and UI/UX took our village application to the next level. The result is not only functional but also easy for residents to use.",
    name: "Budi Santoso",
    title: "Head of Makmur Jaya Village"
  },
  {
    quote: "A very talented developer. He quickly understood our business needs and delivered a cashier application solution that greatly helped our business. Highly recommended.",
    name: "Siti Aminah",
    title: "Owner of Batik Ceria MSME"
  },
  {
    quote: "His attention to detail and commitment to quality are outstanding. The tourism website he created successfully increased the number of visitors to our village. A true professional.",
    name: "Agus Wijaya",
    title: "Chairman of the Tourism Awareness Group"
  }
];

export const translations = {
  en: {
    nav_portfolio: "MyPortfolio",
    nav_about: "About",
    nav_experience: "Experience",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_title: "Senior Frontend Engineer",
    hero_subtitle: "Crafting High-Performance, User-Centric Web Experiences",
    hero_description: "I design and build high-performance web applications that not only meet the highest technical standards but also deliver tangible business impact. With deep expertise in React, TypeScript, and modern frontend architecture, I transform complex ideas into intuitive, responsive, and scalable digital experiences.",
    hero_button_projects: "View Projects",
    hero_button_contact: "Contact Me",
    about_title: "About Me",
    about_p1: "My mission is to bridge the gap between business needs and technical execution. I translate product vision into clean, tested, and maintainable code, ensuring every feature delivers maximum value to end-users and stakeholders.",
    about_p2: "My approach is rooted in best practices: writing clean, maintainable code, adhering to agile methodologies, and fostering collaborative environments. I am a proponent of continuous learning and am always exploring emerging technologies to refine my craft and deliver cutting-edge solutions.",
    experience_title: "Work Experience",
    experience_description: "A timeline of my professional journey, highlighting key roles and accomplishments that have shaped my career as a frontend engineer.",
    skills_title: "Technical Expertise",
    skills_description: "My expertise centers on the modern JavaScript ecosystem. I don't just follow trends, but strategically adopt the most effective technologies to create robust, secure, and high-performance solutions. From complex state management to CI/CD pipelines, I manage the entire frontend development lifecycle.",
    skills_category_frontend: "Frontend",
    skills_category_backend: "Backend & Database",
    skills_category_tools: "Tools & Design",
    projects_title: "Featured Projects",
    projects_description: "Each project in this portfolio is a case study in problem-solving. From complex enterprise applications to platforms serving thousands of users, I demonstrate the ability to design architecture, develop features, and optimize performance to achieve specific business goals.",
    projects_view_details: "View Details",
    projects_view_demo: "Demo",
    projects_modal_close: "Close modal",
    projects_modal_visit_demo: "Visit Demo",
    testimonials_title: "Professional Endorsements",
    testimonials_description: "Technology is built by people, for people. These testimonials reflect my ability to collaborate effectively in a team, communicate clearly with non-technical stakeholders, and build partnerships based on trust and outstanding results.",
    contact_title: "Get in Touch",
    contact_description: "I am always interested in connecting with professionals and organizations that are driving innovation. If you have a challenging project or are looking for an engineer who can elevate your team, let's start a conversation. I am ready to discuss how we can create value together.",
    contact_button: "Send Message via WhatsApp",
    footer_copyright: "All Rights Reserved.",
    footer_built_with: "Designed & Built with",
    ai_assistant_title: "AI Portfolio Assistant",
    ai_assistant_welcome: "Hello! I'm an AI assistant. Feel free to ask me anything about this portfolio, the projects, or the skills mentioned.",
    ai_assistant_placeholder: "Ask about a project...",
    ai_assistant_error: "Sorry, I'm having a little trouble connecting right now. Please try again in a moment.",
    projects: PROJECTS_EN,
    experience: EXPERIENCE_EN,
    testimonials: TESTIMONIALS_EN,
  },
  id: {
    nav_portfolio: "Portofolioku",
    nav_about: "Tentang",
    nav_experience: "Pengalaman",
    nav_skills: "Keahlian",
    nav_projects: "Proyek",
    nav_contact: "Kontak",
    hero_title: "Senior Frontend Engineer",
    hero_subtitle: "Menciptakan Pengalaman Web Berkinerja Tinggi dan Berpusat pada Pengguna",
    hero_description: "Saya merancang dan membangun aplikasi web berperforma tinggi yang tidak hanya memenuhi standar teknis tertinggi, tetapi juga memberikan dampak bisnis yang nyata. Dengan keahlian mendalam di React, TypeScript, dan arsitektur frontend modern, saya mengubah ide kompleks menjadi pengalaman digital yang intuitif, responsif, dan mudah diskalakan.",
    hero_button_projects: "Lihat Proyek",
    hero_button_contact: "Hubungi Saya",
    about_title: "Tentang Saya",
    about_p1: "Misi saya adalah menjembatani kesenjangan antara kebutuhan bisnis dan eksekusi teknis. Saya menerjemahkan visi produk menjadi kode yang bersih, teruji, dan dapat dipelihara, memastikan setiap fitur memberikan nilai maksimal bagi pengguna akhir dan pemangku kepentingan.",
    about_p2: "Pendekatan saya berakar pada praktik terbaik: menulis kode yang bersih dan dapat dipelihara, mematuhi metodologi agile, dan membina lingkungan yang kolaboratif. Saya adalah pendukung pembelajaran berkelanjutan dan selalu mengeksplorasi teknologi baru untuk menyempurnakan keahlian saya dan memberikan solusi terdepan.",
    experience_title: "Pengalaman Kerja",
    experience_description: "Sebuah linimasa perjalanan profesional saya, menyoroti peran kunci dan pencapaian yang telah membentuk karir saya sebagai seorang frontend engineer.",
    skills_title: "Keahlian Teknis",
    skills_description: "Keahlian saya berpusat pada ekosistem JavaScript modern. Saya tidak hanya mengikuti tren, tetapi secara strategis mengadopsi teknologi yang paling efektif untuk menciptakan solusi yang kuat, aman, dan berkinerja tinggi. Dari state management yang kompleks hingga pipeline CI/CD, saya mengelola seluruh siklus hidup pengembangan frontend.",
    skills_category_frontend: 'Frontend',
    skills_category_backend: 'Backend & Basis Data',
    skills_category_tools: 'Peralatan & Desain',
    projects_title: "Proyek Unggulan",
    projects_description: "Setiap proyek dalam portofolio ini adalah studi kasus dalam pemecahan masalah. Dari aplikasi enterprise yang kompleks hingga platform yang melayani ribuan pengguna, saya menunjukkan kemampuan untuk merancang arsitektur, mengembangkan fitur, dan mengoptimalkan kinerja untuk mencapai tujuan bisnis yang spesifik.",
    projects_view_details: "Lihat Detail",
    projects_view_demo: "Demo",
    projects_modal_close: "Tutup modal",
    projects_modal_visit_demo: "Kunjungi Demo",
    testimonials_title: "Rekomendasi Profesional",
    testimonials_description: "Teknologi dibangun oleh manusia, untuk manusia. Testimoni ini adalah cerminan dari kemampuan saya untuk berkolaborasi secara efektif dalam tim, berkomunikasi secara jernih dengan pemangku kepentingan non-teknis, dan membangun kemitraan yang didasarkan pada kepercayaan dan hasil yang luar biasa.",
    contact_title: "Hubungi Saya",
    contact_description: "Saya selalu tertarik untuk terhubung dengan para profesional dan organisasi yang mendorong inovasi. Jika Anda memiliki proyek yang menantang atau mencari seorang engineer yang dapat meningkatkan tim Anda, mari kita mulai percakapan. Saya siap untuk membahas bagaimana kita dapat menciptakan nilai bersama.",
    contact_button: "Kirim Pesan via WhatsApp",
    footer_copyright: "Hak Cipta Dilindungi.",
    footer_built_with: "Didesain & Dibangun dengan",
    ai_assistant_title: "Asisten Portofolio AI",
    ai_assistant_welcome: "Halo! Saya adalah asisten AI. Silakan tanyakan apa saja tentang portofolio ini, proyek, atau keahlian yang disebutkan.",
    ai_assistant_placeholder: "Tanya tentang proyek...",
    ai_assistant_error: "Maaf, saya sedang mengalami sedikit kendala. Silakan coba lagi beberapa saat.",
    projects: PROJECTS_ID,
    experience: EXPERIENCE_ID,
    testimonials: TESTIMONIALS_ID,
  }
};

export const getPortfolioDataContext = (language: 'id' | 'en'): string => {
  const t = translations[language];
  
  const skillsContext = `
    Technical Skills:
    - Frontend: ${SKILLS.frontend.map(s => s.name).join(', ')}
    - Backend & Database: ${SKILLS.backend.map(s => s.name).join(', ')}
    - Tools & Design: ${SKILLS.tools.map(s => s.name).join(', ')}
  `;

  const experienceContext = t.experience.map(exp => `
    Work Experience:
    - Role: ${exp.role} at ${exp.company}
    - Period: ${exp.period}
    - Key Responsibilities: ${exp.description.join('; ')}
  `).join('\n');

  const projectsContext = t.projects.map(p => `
    Project: ${p.title}
    Description: ${p.description}
    Full Details: ${p.longDescription.replace(/<[^>]*>/g, '')}
    Technologies: ${p.tags.join(', ')}
    ${p.liveUrl ? `Live Demo: ${p.liveUrl}` : ''}
  `).join('\n');

  const testimonialsContext = t.testimonials.map(testimonial => `
    Testimonial from ${testimonial.name} (${testimonial.title}): "${testimonial.quote}"
  `).join('\n');

  const aboutContext = `
    About Me:
    ${t.about_p1}
    ${t.about_p2}
  `;

  return `
    You are a helpful AI assistant for a personal portfolio website.
    Your name is Salim's AI Assistant.
    Your purpose is to answer questions from visitors about the portfolio's owner, their skills, projects, and professional experience based ONLY on the context provided below.
    Be friendly, professional, and concise. Do not make up information.
    If a question is outside the scope of the provided context (e.g., asking for personal contact information other than the provided contact method, or asking about unrelated topics), politely decline to answer and state that you can only answer questions about the portfolio.
    The portfolio owner's name is M NUR SALIM.

    CONTEXT:
    ---
    ${aboutContext}
    ---
    ${skillsContext}
    ---
    WORK EXPERIENCE:
    ${experienceContext}
    ---
    PROJECTS:
    ${projectsContext}
    ---
    TESTIMONIALS:
    ${testimonialsContext}
    ---
  `;
};
