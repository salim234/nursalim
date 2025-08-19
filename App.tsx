
import React, { useState, useEffect } from 'react';
import type { Project, Skill, Testimonial, Experience } from './types';
import { SKILLS, translations } from './i18n';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { useLanguage } from './contexts/LanguageContext';
import AIAssistant from './components/AIAssistant';

// --- Helper & UI Components ---

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = '' }) => {
  const addToRefs = useScrollAnimation<HTMLDivElement>();
  return (
    <section id={id} ref={addToRefs} className={`section-fade-in container mx-auto px-6 py-20 md:py-28 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        <span className="gradient-text">{title}</span>
      </h2>
      {children}
    </section>
  );
};

interface SkillCardProps {
  category: string;
  skills: Skill[];
}

const SkillCard: React.FC<SkillCardProps> = ({ category, skills }) => (
  <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-slate-700 shadow-lg hover:shadow-indigo-500/20 transition-shadow duration-300">
    <h3 className="text-xl font-semibold text-indigo-400 mb-4">{category}</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {skills.map((skill) => (
        <div key={skill.name} className="flex items-center space-x-3 bg-slate-900 p-2 rounded-md">
          {skill.icon}
          <span className="text-slate-300">{skill.name}</span>
        </div>
      ))}
    </div>
  </div>
);

interface ProjectCardProps {
  project: Project;
  onCardClick: (project: Project) => void;
  t: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onCardClick, t }) => (
  <div 
    className="bg-slate-800/50 group rounded-lg overflow-hidden border border-slate-700 transition-all duration-300 hover:border-indigo-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/20 cursor-pointer"
    onClick={() => onCardClick(project)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onCardClick(project)}
  >
    <div className="overflow-hidden h-48">
      <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-slate-100 mb-2">{project.title}</h3>
      <p className="text-slate-400 mb-4 text-sm">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map(tag => (
          <span key={tag} className="bg-indigo-900/50 text-indigo-300 text-xs font-medium px-2.5 py-1 rounded-full">{tag}</span>
        ))}
      </div>
       <div className="flex items-center justify-between mt-auto">
        <span className="text-indigo-400 font-semibold">{t.projects_view_details} <i className="fas fa-arrow-right ml-1"></i></span>
        {project.liveUrl && 
          <a 
            href={project.liveUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            onClick={(e) => e.stopPropagation()}
            className="text-slate-400 hover:text-indigo-300 transition-colors z-10 relative"
          >
            {t.projects_view_demo} <i className="fas fa-external-link-alt ml-1"></i>
          </a>
        }
      </div>
    </div>
  </div>
);

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => (
  <div className="bg-slate-800/50 p-8 rounded-lg border border-slate-700">
    <p className="text-slate-300 italic mb-6">"{testimonial.quote}"</p>
    <div className="text-right">
      <p className="font-bold text-indigo-400">{testimonial.name}</p>
      <p className="text-sm text-slate-500">{testimonial.title}</p>
    </div>
  </div>
);

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
    t: any;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, t }) => {
    if (!project) return null;

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
              onClose();
           }
        };
        window.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';

        return () => {
           window.removeEventListener('keydown', handleEsc);
           document.body.style.overflow = 'unset';
        };
    }, [onClose]);

    return (
        <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="modal-close-btn" aria-label={t.projects_modal_close}>&times;</button>
                <h3 id="modal-title" className="text-2xl md:text-3xl font-bold text-slate-100 mb-4 pr-10">{project.title}</h3>
                <img src={project.imageUrl} alt={project.title} className="w-full h-auto max-h-80 object-contain rounded-md mb-6 bg-slate-900/50" />
                <div className="text-slate-300 space-y-4 prose prose-invert max-w-none prose-p:text-slate-300 prose-ul:text-slate-300" dangerouslySetInnerHTML={{ __html: project.longDescription }}></div>
                 {project.liveUrl && (
                    <div className="mt-8">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-block bg-indigo-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors">
                            {t.projects_modal_visit_demo} <i className="fas fa-external-link-alt ml-2"></i>
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};


// --- Main App Component ---

export default function App() {
  const addToRefs = useScrollAnimation<HTMLElement>();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className="bg-slate-900 leading-relaxed text-slate-400 antialiased selection:bg-indigo-500 selection:text-white">
      <ul className="background-shapes">
        <li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li>
      </ul>
      
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-40 w-full bg-slate-900/75 backdrop-blur-sm border-b border-slate-800">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#" className="text-xl font-bold gradient-text">{t.nav_portfolio}</a>
            <div className="flex items-center space-x-8">
              <nav className="hidden md:flex space-x-8">
                {[
                  { key: 'tentang', label: t.nav_about }, 
                  { key: 'pengalaman', label: t.nav_experience },
                  { key: 'keahlian', label: t.nav_skills }, 
                  { key: 'proyek', label: t.nav_projects }, 
                  { key: 'kontak', label: t.nav_contact }
                ].map(item => (
                  <button key={item.key} onClick={() => scrollToSection(item.key)} className="capitalize text-slate-300 hover:text-indigo-400 transition-colors">
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="flex items-center space-x-2 border-l border-slate-700 pl-6">
                <button onClick={() => setLanguage('id')} className={`font-semibold transition-colors ${language === 'id' ? 'text-indigo-400' : 'text-slate-300 hover:text-indigo-400'}`}>ID</button>
                <span className="text-slate-600">/</span>
                <button onClick={() => setLanguage('en')} className={`font-semibold transition-colors ${language === 'en' ? 'text-indigo-400' : 'text-slate-300 hover:text-indigo-400'}`}>EN</button>
              </div>
            </div>
          </div>
        </header>
        
        <main>
          {/* Hero Section */}
          <section ref={addToRefs} id="hero" className="section-fade-in visible min-h-screen flex items-center container mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-100">
                {t.hero_title}
              </h1>
              <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold">
                <span className="gradient-text">{t.hero_subtitle}</span>
              </h2>
              <p className="mt-6 text-lg text-slate-400 max-w-xl">
                {t.hero_description}
              </p>
              <div className="mt-8 flex gap-4">
                <button onClick={() => scrollToSection('proyek')} className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors">
                  {t.hero_button_projects}
                </button>
                <button onClick={() => scrollToSection('kontak')} className="border border-indigo-500 text-indigo-400 font-semibold px-6 py-3 rounded-md hover:bg-indigo-500/10 transition-colors">
                  {t.hero_button_contact}
                </button>
              </div>
            </div>
          </section>

          {/* About Section */}
          <Section id="tentang" title={t.about_title}>
            <div className="grid md:grid-cols-5 gap-10 items-center">
              <div className="md:col-span-3 text-slate-300 space-y-4 text-base md:text-lg">
                  <p>{t.about_p1}</p>
                  <p>{t.about_p2}</p>
              </div>
              <div className="md:col-span-2 flex justify-center">
                  <img src="https://lh3.googleusercontent.com/d/1kfkkBKwevX7-7809gFv_Zv5c-weNeVgK" alt="Profile" className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-slate-700 shadow-lg"/>
              </div>
            </div>
          </Section>

          {/* Experience Section */}
          <Section id="pengalaman" title={t.experience_title}>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <p className="text-lg text-slate-300">{t.experience_description}</p>
            </div>
            <div className="timeline-container max-w-5xl mx-auto">
              {t.experience.map((exp: Experience, index: number) => (
                <div key={index} ref={addToRefs} className="timeline-item section-fade-in">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-period">{exp.period}</div>
                    <h3 className="timeline-title">{exp.role}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                    <ul className="timeline-description">
                      {exp.description.map((desc, i) => (
                        <li key={i}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </Section>
          
          {/* Skills Section */}
          <Section id="keahlian" title={t.skills_title}>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-lg text-slate-300">{t.skills_description}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <SkillCard category={t.skills_category_frontend} skills={SKILLS['frontend']} />
              <SkillCard category={t.skills_category_backend} skills={SKILLS['backend']} />
              <SkillCard category={t.skills_category_tools} skills={SKILLS['tools']} />
            </div>
          </Section>
          
          {/* Projects Section */}
          <Section id="proyek" title={t.projects_title}>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-lg text-slate-300">{t.projects_description}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {t.projects.map((project: Project) => (
                <ProjectCard key={project.title} project={project} onCardClick={setSelectedProject} t={t} />
              ))}
            </div>
          </Section>

          {/* Testimonials Section */}
          <Section id="testimonials" title={t.testimonials_title}>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="text-lg text-slate-300">{t.testimonials_description}</p>
            </div>
              <div className="grid lg:grid-cols-3 gap-8">
                  {t.testimonials.map((testimonial: Testimonial) => (
                      <TestimonialCard key={testimonial.name} testimonial={testimonial} />
                  ))}
              </div>
          </Section>
          
          {/* Contact Section */}
          <Section id="kontak" title={t.contact_title}>
            <div className="text-center max-w-2xl mx-auto">
              <p className="mb-8 text-lg text-slate-300">{t.contact_description}</p>
              <a href="https://wa.me/6282141097776" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-green-600 text-white font-semibold px-8 py-4 rounded-md hover:bg-green-700 transition-colors text-lg">
                  <i className="fab fa-whatsapp mr-3 text-xl"></i>
                  {t.contact_button}
              </a>
            </div>
          </Section>
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 border-t border-slate-800">
          <div className="container mx-auto px-6 py-6 text-center text-slate-500">
            <p>&copy; {new Date().getFullYear()} M NUR SALIM. {t.footer_copyright}</p>
            <p className="text-sm mt-1">{t.footer_built_with} <span className="text-red-500">&hearts;</span></p>
          </div>
        </footer>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} t={t} />
        <AIAssistant />
        
      </div>
    </div>
  );
}
