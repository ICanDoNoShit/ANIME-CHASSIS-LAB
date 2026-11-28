import React, { useState } from 'react';
import { Bone, PersonStanding, HelpCircle, ListOrdered, HeartPulse } from 'lucide-react';
import { RealAnatomyStudio } from './components/RealAnatomyStudio';
import { StepByStepBuilderStudio } from './components/StepByStepBuilderStudio';
import { OrgansStepStudio } from './components/OrgansStepStudio';
import { AnimeMannequinStudio } from './components/AnimeMannequinStudio';
import { DocumentationView } from './components/DocumentationView';
import { useLanguage } from './i18n/LanguageContext';

type AppTab = 'atlas' | 'builder' | 'organs' | 'mannequin' | 'docs';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('atlas');
  const { lang, setLang, isEn } = useLanguage();

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="brand">
          <div className="brand-badge">AC</div>
          <div>
            <div className="brand-title">ANIME CHASSIS LAB</div>
            <div className="brand-sub">
              {isEn
                ? 'Realistic 3D Atlas • Step-by-Step Builder • 3D Anime Mannequin'
                : 'Реалистичный 3D-Атлас • Пошаговая сборка узлов • 3D Аниме-Манекен'}
            </div>
          </div>
        </div>

        <nav className="nav-tabs" aria-label={isEn ? 'Sections' : 'Разделы'}>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'atlas' ? 'active' : ''}`}
            onClick={() => setActiveTab('atlas')}
          >
            <Bone size={15} />
            <span>{isEn ? 'Realistic 3D Atlas (Skeleton + Muscles)' : 'Реалистичный 3D-Манекен (Скелет + Мышцы)'}</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'builder' ? 'active' : ''}`}
            onClick={() => setActiveTab('builder')}
          >
            <ListOrdered size={15} />
            <span>{isEn ? 'Step-by-Step Builder' : 'Пошаговая сборка (Узлы)'}</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'organs' ? 'active' : ''}`}
            onClick={() => setActiveTab('organs')}
          >
            <HeartPulse size={15} />
            <span>{isEn ? 'Organs (Step-by-Step)' : 'Органы (Пошагово)'}</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'mannequin' ? 'active' : ''}`}
            onClick={() => setActiveTab('mannequin')}
          >
            <PersonStanding size={15} />
            <span>{isEn ? '3D Anime Mannequin' : '3D Аниме-Манекен'}</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'docs' ? 'active' : ''}`}
            onClick={() => setActiveTab('docs')}
          >
            <HelpCircle size={15} />
            <span>{isEn ? 'Guide' : 'Инструкция'}</span>
          </button>
        </nav>

        <select
          className="mobile-nav-select"
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value as AppTab)}
          aria-label={isEn ? 'Sections' : 'Разделы'}
        >
          <option value="atlas">
            {isEn ? 'Realistic 3D Atlas (Skeleton + Muscles)' : 'Реалистичный 3D-Манекен (Скелет + Мышцы)'}
          </option>
          <option value="builder">
            {isEn ? 'Step-by-Step Builder' : 'Пошаговая сборка (Узлы)'}
          </option>
          <option value="organs">
            {isEn ? 'Organs (Step-by-Step)' : 'Органы (Пошагово)'}
          </option>
          <option value="mannequin">
            {isEn ? '3D Anime Mannequin' : '3D Аниме-Манекен'}
          </option>
          <option value="docs">
            {isEn ? 'Guide' : 'Инструкция'}
          </option>
        </select>

        <div className="top-nav-actions">
          <a
            className="repo-link"
            href="https://github.com/ICanDoNoShit/ANIME-CHASSIS-LAB"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385 0.6 0.113 0.82-0.258 0.82-0.577 0-0.285-0.01-1.04-0.015-2.04-3.338 0.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-0.744 0.084-0.729 0.084-0.729 1.205 0.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495 0.998 0.108-0.776 0.417-1.305 0.76-1.605-2.665-0.3-5.466-1.332-5.466-5.93 0-1.31 0.465-2.38 1.235-3.22-0.135-0.303-0.54-1.523 0.105-3.176 0 0 1.005-0.322 3.3 1.23 0.96-0.267 1.98-0.399 3-0.405 1.02 0.006 2.04 0.138 3 0.405 2.28-1.552 3.285-1.23 3.285-1.23 0.645 1.653 0.24 2.873 0.12 3.176 0.765 0.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92 0.42 0.36 0.81 1.096 0.81 2.22 0 1.606-0.015 2.896-0.015 3.286 0 0.315 0.21 0.69 0.825 0.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span>GitHub</span>
          </a>

          <div className="lang-switch" role="group" aria-label={isEn ? 'Language' : 'Язык'}>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'ru' ? 'active' : ''}`}
              onClick={() => setLang('ru')}
            >
              RU
            </button>
          </div>
        </div>
      </header>

      <div className="main-area">
        {activeTab === 'atlas' && <RealAnatomyStudio />}
        {activeTab === 'builder' && <StepByStepBuilderStudio />}
        {activeTab === 'organs' && <OrgansStepStudio />}
        {activeTab === 'mannequin' && <AnimeMannequinStudio />}
        {activeTab === 'docs' && <DocumentationView />}
      </div>
    </div>
  );
};

export default App;
