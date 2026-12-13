import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  LayoutDashboard,
  FileSpreadsheet,
  CalendarCheck,
  Bus,
  ChefHat,
  Mail,
  Download,
  Settings,
  Database,
  GraduationCap,
  Search,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  X,
  HelpCircle,
  Maximize2,
  Copy,
  Check,
  FileDown,
  Zap,
  Table,
  ShieldCheck,
  Lock,
  Utensils,
  List,
  AlertTriangle,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import { MANUAL_CHAPTERS } from '../data/manualChapters.js';

// Mapowanie nazw ikon na komponenty Lucide
const ICON_MAP = {
  LayoutDashboard,
  FileSpreadsheet,
  CalendarCheck,
  Bus,
  ChefHat,
  Mail,
  Download,
  Settings,
  Database,
  GraduationCap
};

/**
 * Zamienia tekst nagłówka na czysty, jednoznaczny identyfikator HTML (obsługuje polskie znaki).
 */
function createSlugger() {
  const counts = {};
  const polishMap = {
    ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z'
  };

  return (rawText) => {
    const clean = rawText
      .replace(/\*\*|\*|`/g, '')
      .toLowerCase()
      .replace(/[ąćęłńóśźż]/g, (ch) => polishMap[ch] || ch)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'sekcja';

    if (counts[clean] === undefined) {
      counts[clean] = 0;
      return `sec-${clean}`;
    }
    counts[clean] += 1;
    return `sec-${clean}-${counts[clean]}`;
  };
}

/**
 * Wyciąga hierarchiczną listę zawartości (spis sekcji i podsekcji) dla bieżącego rozdziału.
 * Identyfikatory są generowane identycznie jak w komponencie FormattedContent.
 */
function extractChapterToc(chapter) {
  if (!chapter) return [];
  const items = [];
  const slugify = createSlugger();

  if (chapter.hasExcelTemplate) {
    items.push({
      id: 'wzor-arkusza-excel',
      label: 'Wzór arkusza Excel (.xlsx)',
      level: 1
    });
  }

  if (chapter.content) {
    const lines = chapter.content.split('\n');
    lines.forEach((line) => {
      const trimmed = line.trim();
      const match = trimmed.match(/^(#{3,4})\s+(.*)$/);
      if (match) {
        const level = match[1].length === 3 ? 1 : 2;
        const rawTitle = match[2].trim();
        const label = rawTitle.replace(/\*\*|\*|`/g, '');
        items.push({
          id: slugify(rawTitle),
          label,
          level
        });
      }
    });
  }

  if (chapter.steps && chapter.steps.length > 0) {
    items.push({
      id: 'instrukcja-krok-po-kroku',
      label: 'Instrukcja krok po kroku',
      level: 1
    });
  }

  if (chapter.faq && chapter.faq.length > 0) {
    items.push({
      id: 'czeste-pytania',
      label: 'Częste pytania',
      level: 1
    });
  }

  return items;
}

/**
 * Wielokrotnego użytku karta zrzutu ekranu (zachowuje oryginalne proporcje i powiększanie).
 */
function ScreenshotCard({ screenshot, sizeClass, onZoom }) {
  return (
    <div
      className={`border border-slate-300 rounded-2xl overflow-hidden shadow-card bg-white transition-all group ${sizeClass}`}
    >
      {/* Pasek okna aplikacji Windows */}
      <div className="bg-slate-800 text-slate-200 px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between text-xs sm:text-sm select-none border-b border-slate-700">
        <div className="flex items-center gap-2 sm:gap-3 font-medium truncate">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
          </div>
          <span className="truncate font-semibold text-white text-xs sm:text-sm">
            Dinner App • {screenshot.caption}
          </span>
        </div>

        <button
          onClick={() => onZoom(screenshot.src)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-school-600 hover:bg-school-500 active:bg-school-700 px-2.5 sm:px-3 py-1.5 rounded-lg shadow-sm transition-all shrink-0 ml-2 cursor-pointer"
          title="Powiększ na pełny ekran"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Powiększ</span>
        </button>
      </div>

      {/* Zrzut ekranu w pełnej ostrości */}
      <div
        onClick={() => onZoom(screenshot.src)}
        className="cursor-zoom-in bg-slate-50 flex items-center justify-center relative overflow-hidden"
        title="Kliknij, aby otworzyć zrzut ekranu w pełnej wielkości"
      >
        <img
          src={encodeURI(screenshot.src)}
          alt={screenshot.caption}
          className="w-full h-auto block object-contain transition-transform duration-200 group-hover:scale-[1.005]"
          loading="lazy"
        />
      </div>
    </div>
  );
}

/**
 * Parser treści dokumentacji obsługujący nagłówki z kotwicami (###, ####),
 * tabele Markdown, ramki wskazówek i ostrzeżeń, zagnieżdżone listy oraz osadzone zrzuty ekranu.
 */
function FormattedContent({ rawContent, inlineScreenshots, onZoom }) {
  if (!rawContent) return null;

  const slugify = createSlugger();

  const parseInline = (text) => {
    const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
    const elements = [];
    let lastIdx = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        elements.push(text.substring(lastIdx, match.index));
      }

      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        elements.push(
          <strong key={match.index} className="font-bold text-slate-900">
            {parseInline(token.slice(2, -2))}
          </strong>
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        elements.push(
          <em key={match.index} className="italic text-slate-700 font-medium">
            {parseInline(token.slice(1, -1))}
          </em>
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        elements.push(
          <code
            key={match.index}
            className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200/90 text-school-800 font-mono text-[0.82em] break-words"
          >
            {token.slice(1, -1)}
          </code>
        );
      }
      lastIdx = match.index + token.length;
    }

    if (lastIdx < text.length) {
      elements.push(text.substring(lastIdx));
    }

    return elements.length > 0 ? elements : text;
  };

  const lines = rawContent.split('\n');
  const renderedBlocks = [];

  let currentList = [];
  let currentListType = null; // 'numbered' | 'bullet'
  let currentTable = [];
  let currentQuote = [];

  const flushList = () => {
    if (currentList.length > 0) {
      if (currentListType === 'numbered') {
        renderedBlocks.push(
          <ol key={`list-${renderedBlocks.length}`} className="my-3.5 space-y-2">
            {currentList}
          </ol>
        );
      } else {
        renderedBlocks.push(
          <ul key={`list-${renderedBlocks.length}`} className="my-3 space-y-1.5">
            {currentList}
          </ul>
        );
      }
      currentList = [];
      currentListType = null;
    }
  };

  const flushTable = () => {
    if (currentTable.length === 0) return;

    const parsedRows = currentTable
      .map((rowLine) =>
        rowLine
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim())
      )
      .filter((cells) => !cells.every((c) => c.length > 0 && [...c].every((ch) => ch === '-' || ch === ':' || ch === ' ')));

    if (parsedRows.length > 0) {
      const [headerRow, ...bodyRows] = parsedRows;
      renderedBlocks.push(
        <div
          key={`table-${renderedBlocks.length}`}
          className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                {headerRow.map((cell, cIdx) => (
                  <th key={cIdx} className="px-3.5 py-2.5 font-bold text-xs sm:text-sm">
                    {parseInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {bodyRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 align-top leading-relaxed">
                      {parseInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    currentTable = [];
  };

  const flushQuote = () => {
    if (currentQuote.length === 0) return;

    const firstLine = currentQuote[0] || '';
    const isWarning = firstLine.startsWith('⚠️');
    const isTip = firstLine.startsWith('💡');

    const cleanLines = currentQuote.map((l, idx) => {
      if (idx === 0 && (isWarning || isTip)) {
        return l.replace(/^(⚠️|💡)\s*/, '');
      }
      return l;
    });

    renderedBlocks.push(
      <div
        key={`quote-${renderedBlocks.length}`}
        className={`my-4 p-4 rounded-xl border-l-4 text-sm sm:text-[15px] leading-relaxed flex items-start gap-3 ${
          isWarning
            ? 'bg-amber-50/90 border-amber-500 text-amber-950'
            : 'bg-school-50/70 border-school-500 text-slate-800'
        }`}
      >
        {isWarning ? (
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        ) : (
          <Lightbulb className="w-5 h-5 text-school-600 shrink-0 mt-0.5" />
        )}
        <div className="space-y-1.5 flex-1">
          {cleanLines.map((qLine, qIdx) => (
            <p key={qIdx}>{parseInline(qLine)}</p>
          ))}
        </div>
      </div>
    );

    currentQuote = [];
  };

  const flushAll = () => {
    flushList();
    flushTable();
    flushQuote();
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushAll();
      return;
    }

    // Tabela Markdown: | kol1 | kol2 |
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushList();
      flushQuote();
      currentTable.push(trimmed);
      return;
    } else if (currentTable.length > 0) {
      flushTable();
    }

    // Ramka wskazówki / ostrzeżenia: > tekst
    const quoteMatch = trimmed.match(/^>\s*(.*)$/);
    if (quoteMatch) {
      flushList();
      currentQuote.push(quoteMatch[1]);
      return;
    } else if (currentQuote.length > 0) {
      flushQuote();
    }

    // Osadzony zrzut ekranu w treści sekcji: [[screenshot:klucz]]
    const shotMatch = trimmed.match(/^\[\[screenshot:([a-zA-Z0-9_-]+)\]\]$/);
    if (shotMatch && inlineScreenshots && inlineScreenshots[shotMatch[1]]) {
      flushAll();
      const shot = inlineScreenshots[shotMatch[1]];
      const sizeClass =
        shot.size === 'small'
          ? 'max-w-[560px] mx-auto'
          : shot.size === 'medium'
          ? 'max-w-[760px] mx-auto'
          : 'max-w-full';
      renderedBlocks.push(
        <div key={`shot-${idx}`} className="my-6">
          <ScreenshotCard screenshot={shot} sizeClass={sizeClass} onZoom={onZoom} />
        </div>
      );
      return;
    }

    // Pozioma linia
    if (trimmed === '---' || trimmed === '***') {
      flushAll();
      renderedBlocks.push(<hr key={`hr-${idx}`} className="my-6 border-slate-200" />);
      return;
    }

    // Nagłówki ### (sekcja główna) i #### (podsekcja)
    const headerMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (headerMatch) {
      flushAll();
      const level = headerMatch[1].length;
      const rawTitle = headerMatch[2].trim();
      const headingId = level >= 3 ? slugify(rawTitle) : undefined;

      if (level <= 3) {
        renderedBlocks.push(
          <h3
            key={`h-${idx}`}
            id={headingId}
            className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mt-8 first:mt-2 mb-3 pb-2 border-b border-slate-100 scroll-mt-24"
          >
            {parseInline(rawTitle)}
          </h3>
        );
      } else {
        renderedBlocks.push(
          <h4
            key={`h-${idx}`}
            id={headingId}
            className="text-base sm:text-[17px] font-bold text-slate-900 tracking-tight mt-5 mb-2 scroll-mt-24"
          >
            {parseInline(rawTitle)}
          </h4>
        );
      }
      return;
    }

    // Lista numerowana: 1. 2. 3.
    const numMatch = rawLine.match(/^(\s*)(\d+)\.\s+(.*)$/);
    // Lista punktowana (z obsługą wcięcia dla podpunktów)
    const bulletMatch = rawLine.match(/^(\s*)[-*]\s+(.*)$/);

    if (numMatch) {
      const isNestedNum = numMatch[1].length >= 2;
      if (currentListType !== 'numbered') {
        flushList();
        currentListType = 'numbered';
      }
      currentList.push(
        <li
          key={`num-${idx}`}
          className={`flex items-start gap-3 text-slate-700 ${
            isNestedNum
              ? 'ml-6 pl-3 py-1.5 bg-slate-50/60 rounded-lg border border-slate-200/60'
              : 'bg-slate-50/80 p-3 rounded-xl border border-slate-200/70'
          }`}
        >
          <span
            className={`rounded-lg font-bold flex items-center justify-center shrink-0 text-xs mt-0.5 ${
              isNestedNum
                ? 'w-5 h-5 bg-school-100 text-school-800'
                : 'w-6 h-6 bg-school-600 text-white'
            }`}
          >
            {numMatch[2]}
          </span>
          <div className="flex-1 text-sm sm:text-[15px] leading-relaxed">
            {parseInline(numMatch[3])}
          </div>
        </li>
      );
    } else if (bulletMatch) {
      const isNested = bulletMatch[1].length >= 2;
      if (currentListType !== 'bullet') {
        flushList();
        currentListType = 'bullet';
      }
      currentList.push(
        <li
          key={`bullet-${idx}`}
          className={`flex items-start gap-2.5 text-slate-700 ${isNested ? 'pl-7' : 'pl-2'}`}
        >
          <span
            className={`shrink-0 rounded-full mt-2 ${
              isNested ? 'w-1.5 h-1.5 bg-slate-400' : 'w-2 h-2 bg-school-500'
            }`}
          ></span>
          <div className="flex-1 text-sm sm:text-[15px] leading-relaxed">
            {parseInline(bulletMatch[2])}
          </div>
        </li>
      );
    } else {
      flushAll();
      renderedBlocks.push(
        <p key={`p-${idx}`} className="text-slate-700 text-sm sm:text-[15.5px] leading-relaxed my-2.5">
          {parseInline(trimmed)}
        </p>
      );
    }
  });

  flushAll();

  return <div>{renderedBlocks}</div>;
}

export default function ManualGuide({ onDownloadClick }) {
  const [activeChapterId, setActiveChapterId] = useState(MANUAL_CHAPTERS[0].id);
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [zoomImage, setZoomImage] = useState(null);
  const [copyStatus, setCopyStatus] = useState(null);
  const [aiDocCopyState, setAiDocCopyState] = useState('idle'); // 'idle' | 'loading' | 'copied' | 'error'
  const aiDocCacheRef = useRef(null);
  const aiDocResetTimerRef = useRef(null);
  const [activeSectionId, setActiveSectionId] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [pendingScrollId, setPendingScrollId] = useState(null);
  const isManualScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  const sampleRows = [
    { klasa: '1A', nazwisko: 'Kowalski Jan', mama: '501100200', tata: '501300400', email: 'jan.kowalski@szkola.pl', meals: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
    { klasa: '1A', nazwisko: 'Nowak Zofia', mama: '601111222', tata: '', email: 'zofia.nowak@szkola.pl', meals: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0] },
    { klasa: '1B', nazwisko: 'Wiśniewski Adam', mama: '701888999', tata: '701222333', email: 'adam.wisniewski@szkola.pl', meals: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1] }
  ];

  const handleCopyHeaders = () => {
    const r1 = ['', '', '', '', '', 'Poniedziałek', '', 'Wtorek', '', 'Środa', '', 'Czwartek', '', 'Piątek', ''].join('\t');
    const r2 = ['klasa', 'nazwisko i imię', 'numer do mamy', 'numer do taty', 'adres e-mail', 'zupa', 'II danie', 'zupa', 'II danie', 'zupa', 'II danie', 'zupa', 'II danie', 'zupa', 'II danie'].join('\t');
    const textToCopy = `${r1}\n${r2}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopyStatus(true);
      setTimeout(() => setCopyStatus(false), 3500);
    }).catch((err) => {
      console.error('Błąd kopiowania do schowka', err);
    });
  };

  const handleCopyAiDoc = async () => {
    try {
      setAiDocCopyState('loading');
      let text = aiDocCacheRef.current;
      if (!text) {
        const res = await fetch('/Dinner_App_Dokumentacja.md');
        if (!res.ok) throw new Error('Fetch failed');
        text = await res.text();
        aiDocCacheRef.current = text;
      }

      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('Fallback copy failed');
      }

      setAiDocCopyState('copied');
      if (aiDocResetTimerRef.current) clearTimeout(aiDocResetTimerRef.current);
      aiDocResetTimerRef.current = setTimeout(() => setAiDocCopyState('idle'), 4500);
    } catch (err) {
      console.error('Błąd kopiowania dokumentacji dla AI:', err);
      setAiDocCopyState('error');
      if (aiDocResetTimerRef.current) clearTimeout(aiDocResetTimerRef.current);
      aiDocResetTimerRef.current = setTimeout(() => setAiDocCopyState('idle'), 4000);
    }
  };

  // Klawisz ESC zamyka powiększony zrzut ekranu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setZoomImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prekalkulowany spis zawartości dla wszystkich rozdziałów (używany w wyszukiwarce i w prawym pasku)
  const chapterTocMap = useMemo(() => {
    const map = {};
    MANUAL_CHAPTERS.forEach((chap) => {
      map[chap.id] = extractChapterToc(chap);
    });
    return map;
  }, []);

  // Pełnotekstowe wyszukiwanie po tytułach, sekcjach, treści, krokach i FAQ
  const searchResults = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      return MANUAL_CHAPTERS.map((chap) => ({ chapter: chap, matchedSections: [] }));
    }

    return MANUAL_CHAPTERS.reduce((acc, chap) => {
      const toc = chapterTocMap[chap.id] || [];
      const matchedSections = toc.filter((item) => item.label.toLowerCase().includes(term));

      const matchesChapter =
        chap.title.toLowerCase().includes(term) ||
        chap.description.toLowerCase().includes(term) ||
        chap.category.toLowerCase().includes(term) ||
        (chap.content && chap.content.toLowerCase().includes(term)) ||
        (chap.steps && chap.steps.some((s) => s.toLowerCase().includes(term))) ||
        (chap.faq && chap.faq.some((f) => f.q.toLowerCase().includes(term) || f.a.toLowerCase().includes(term))) ||
        matchedSections.length > 0;

      if (matchesChapter) {
        acc.push({
          chapter: chap,
          matchedSections: matchedSections.slice(0, 3)
        });
      }
      return acc;
    }, []);
  }, [searchTerm, chapterTocMap]);

  const activeChapter = MANUAL_CHAPTERS.find((c) => c.id === activeChapterId) || MANUAL_CHAPTERS[0];
  const activeChapterIndex = MANUAL_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const activeToc = chapterTocMap[activeChapter.id] || [];

  const prevChapter = activeChapterIndex > 0 ? MANUAL_CHAPTERS[activeChapterIndex - 1] : null;
  const nextChapter = activeChapterIndex < MANUAL_CHAPTERS.length - 1 ? MANUAL_CHAPTERS[activeChapterIndex + 1] : null;

  const scrollToElementId = (elementId) => {
    const el = document.getElementById(elementId);
    if (!el) return;

    isManualScrollingRef.current = true;
    setActiveSectionId(elementId);

    const yOffset = -96;
    const top = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset + yOffset);
    window.scrollTo({ top, behavior: 'smooth' });

    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 650);
  };

  // Obsługa przewinięcia do wybranej sekcji po przełączeniu rozdziału (np. z wyszukiwarki)
  useEffect(() => {
    if (!pendingScrollId) return;
    const timer = setTimeout(() => {
      scrollToElementId(pendingScrollId);
      setPendingScrollId(null);
    }, 60);
    return () => clearTimeout(timer);
  }, [activeChapterId, pendingScrollId]);

  // Reset aktywnej sekcji przy zmianie rozdziału
  useEffect(() => {
    if (activeToc.length > 0) {
      setActiveSectionId(activeToc[0].id);
    } else {
      setActiveSectionId('');
    }
    setMobileTocOpen(false);
  }, [activeChapterId, activeToc]);

  // Śledzenie przewijania (scrollspy) dla prawego paska „Zawartość”
  useEffect(() => {
    if (activeToc.length === 0) return;

    const handleScroll = () => {
      if (isManualScrollingRef.current) return;

      const offset = 135;
      let currentId = activeToc[0].id;

      for (let i = 0; i < activeToc.length; i += 1) {
        const el = document.getElementById(activeToc[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            currentId = activeToc[i].id;
          }
        }
      }

      // Jeśli użytkownik zjechał na sam dół strony, podświetl ostatnią sekcję
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        currentId = activeToc[activeToc.length - 1].id;
      }

      setActiveSectionId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeToc]);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (aiDocResetTimerRef.current) clearTimeout(aiDocResetTimerRef.current);
    };
  }, []);

  const handleSelectChapter = (id, targetSectionId = null) => {
    setActiveChapterId(id);
    setOpenFaqIndex(null);

    if (targetSectionId) {
      if (id === activeChapterId) {
        scrollToElementId(targetSectionId);
      } else {
        setPendingScrollId(targetSectionId);
      }
      return;
    }

    const contentEl = document.getElementById('chapter-content-top');
    if (contentEl) {
      const yOffset = -90;
      window.scrollTo({
        top: Math.max(0, contentEl.getBoundingClientRect().top + window.pageYOffset + yOffset),
        behavior: 'smooth'
      });
    }
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const ActiveIcon = ICON_MAP[activeChapter.iconName] || BookOpen;

  return (
    <div className="py-6 md:py-8 bg-slate-50 min-h-screen">
      <div className="max-w-[1580px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Zwarta belka nagłówkowa dokumentacji + pasek pobierania/kopiowania dla AI */}
        <div className="mb-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-school-600 text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Dokumentacja programu Dinner App
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Wybierz temat po lewej albo wpisz szukane słowo (np. „szablon”, „kopia”, „wycieczka”, „dieta”).
                </p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-bold text-slate-600 border border-slate-200 shrink-0">
              Rozdział {activeChapter.number} z {MANUAL_CHAPTERS.length}
            </span>
          </div>

          {/* Pasek: pełna dokumentacja w pliku .md gotowa dla czatów AI (ChatGPT, Gemini, Copilot) */}
          <div className="px-4 py-3 sm:px-5 bg-school-50/60 border-t border-school-100/90 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-school-100 text-school-700 flex items-center justify-center shrink-0 mt-0.5 border border-school-200/70">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-xs sm:text-[13px] leading-relaxed text-slate-700">
                <span className="font-bold text-slate-900">
                  Szybka pomoc z asystentem AI (ChatGPT, Gemini, Copilot):{' '}
                </span>
                Pobierz plik z całą instrukcją lub skopiuj jej tekst i wklej do czatu AI, a potem zapytaj po polsku (np. <em>„jak odwołać obiady dla klasy 4B na wycieczkę?”</em>). Dzięki temu czat od razu zna wszystkie przyciski programu i krok po kroku podpowie, co kliknąć — bez szukania i bez zgadywania.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="/Dinner_App_Dokumentacja.md"
                download="Dinner_App_Dokumentacja.md"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-school-600 hover:bg-school-700 active:bg-school-800 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                title="Pobierz pełną dokumentację programu w jednym pliku tekstowym (.md), który można załączyć w czacie AI"
              >
                <FileDown className="w-4 h-4 shrink-0" />
                <span>Pobierz instrukcję (.md)</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAiDoc}
                disabled={aiDocCopyState === 'loading'}
                className={`inline-flex items-center justify-center gap-1.5 w-[164px] px-3.5 py-2 rounded-xl border text-xs font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap ${
                  aiDocCopyState === 'copied'
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold'
                    : aiDocCopyState === 'error'
                    ? 'bg-rose-50 border-rose-300 text-rose-800'
                    : 'bg-white border-school-200 text-school-800 hover:bg-school-100/60 hover:border-school-300'
                }`}
                title="Skopiuj całą treść instrukcji do schowka, aby od razu wkleić ją (Ctrl+V) w oknie czatu AI"
              >
                {aiDocCopyState === 'copied' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Skopiowano</span>
                  </>
                ) : aiDocCopyState === 'loading' ? (
                  <>
                    <Copy className="w-4 h-4 text-school-500 shrink-0" />
                    <span>Kopiowanie…</span>
                  </>
                ) : aiDocCopyState === 'error' ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>Błąd kopiowania</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-school-600 shrink-0" />
                    <span>Kopiuj treść dla AI</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 3-kolumnowy układ dokumentacji: Spis rozdziałów (lewo) + Treść (środek) + Zawartość rozdziału (prawo) */}
        <div className="flex flex-col lg:flex-row items-start gap-6 xl:gap-7">

          {/* ======================================================== */}
          {/* LEWA KOLUMNA: SPIS ROZDZIAŁÓW I WYSZUKIWARKA             */}
          {/* ======================================================== */}
          <aside className="w-full lg:w-[255px] xl:w-[270px] shrink-0 lg:sticky lg:top-20">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden">

              {/* Nagłówek i pole wyszukiwania */}
              <div className="p-3.5 border-b border-slate-100 bg-slate-50/70">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-school-700 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-school-600" />
                    Rozdziały
                  </span>
                  <span className="text-[11px] font-bold bg-school-100 text-school-800 px-2 py-0.5 rounded-full">
                    {MANUAL_CHAPTERS.length} tematów
                  </span>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Szukaj funkcji w podręczniku..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-7 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-school-500/20 focus:border-school-500 transition-all"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 text-sm font-bold leading-none"
                      aria-label="Wyczyść wyszukiwanie"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* Lista rozdziałów */}
              <nav className="p-1.5 space-y-0.5 max-h-[340px] lg:max-h-[calc(100vh-225px)] overflow-y-auto">
                {searchResults.length === 0 ? (
                  <div className="p-5 text-center text-xs text-slate-500">
                    Nie znaleziono hasła „{searchTerm}”. Spróbuj wpisać inne słowo.
                  </div>
                ) : (
                  searchResults.map(({ chapter: chap, matchedSections }) => {
                    const isActive = chap.id === activeChapter.id;

                    return (
                      <div key={chap.id}>
                        <button
                          onClick={() => handleSelectChapter(chap.id)}
                          className={`w-full text-left p-2 rounded-xl transition-all duration-150 flex items-start gap-2.5 group relative ${
                            isActive
                              ? 'bg-school-50 text-school-900 font-bold border border-school-200/90 shadow-sm'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-school-600 rounded-r-full"></span>
                          )}

                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[11px] font-bold transition-colors ${
                              isActive
                                ? 'bg-school-600 text-white'
                                : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                            }`}
                          >
                            {chap.number}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 leading-tight">
                              {chap.category}
                            </div>
                            <div className="text-[13px] leading-snug font-semibold text-slate-800">
                              {chap.shortTitle || chap.title}
                            </div>
                          </div>
                        </button>

                        {/* Bezpośrednie skróty do znalezionych sekcji przy aktywnym wyszukiwaniu */}
                        {searchTerm.trim() && matchedSections.length > 0 && (
                          <div className="ml-9 mr-1.5 mt-1 mb-1.5 pl-2.5 border-l-2 border-school-200 space-y-1">
                            {matchedSections.map((sec) => (
                              <button
                                key={sec.id}
                                onClick={() => handleSelectChapter(chap.id, sec.id)}
                                className="block w-full text-left text-[11.5px] text-school-700 hover:text-school-900 hover:underline leading-snug py-0.5 truncate"
                                title={sec.label}
                              >
                                → {sec.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </nav>

              {/* Stopka z kontaktem do pomocy */}
              <div className="px-3.5 py-3 border-t border-slate-100 bg-slate-50/50 text-[11.5px] text-slate-600 flex items-center justify-between gap-2">
                <span className="font-medium shrink-0">Pomoc:</span>
                <a
                  href="mailto:ewidencja.obiadow@gmail.com"
                  className="font-semibold text-school-700 hover:underline flex items-center gap-1 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-school-600 shrink-0" />
                  <span className="truncate">ewidencja.obiadow@gmail.com</span>
                </a>
              </div>
            </div>
          </aside>

          {/* ======================================================== */}
          {/* ŚRODKOWA KOLUMNA: TREŚĆ ROZDZIAŁU I ZRZUTY EKRANU        */}
          {/* ======================================================== */}
          <main className="flex-1 min-w-0 w-full">
            <article
              id="chapter-content-top"
              className="card-clean bg-white p-5 sm:p-8 lg:p-9 border-slate-200 shadow-soft scroll-mt-24"
            >
              {/* Nagłówek rozdziału */}
              <header className="border-b border-slate-100 pb-5 mb-7">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-school-100 text-school-800">
                    Rozdział {activeChapter.number}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {activeChapter.category}
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-school-50 text-school-700 flex items-center justify-center shrink-0 border border-school-100">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                      {activeChapter.title}
                    </h2>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {activeChapter.description}
                    </p>
                  </div>
                </div>
              </header>

              {/* Kompaktowa „Zawartość” dla ekranów mniejszych niż xl (mobile / tablet / mały laptop) */}
              {activeToc.length > 0 && (
                <div className="xl:hidden mb-7 rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden">
                  <button
                    onClick={() => setMobileTocOpen((prev) => !prev)}
                    className="w-full px-4 py-3 flex items-center justify-between text-sm font-bold text-slate-800 hover:bg-slate-100/70 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <List className="w-4 h-4 text-school-600" />
                      Zawartość tego rozdziału
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                        mobileTocOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {mobileTocOpen && (
                    <nav className="px-4 pb-3.5 pt-1 border-t border-slate-200/80">
                      <ul className="border-l-2 border-slate-200 space-y-1">
                        {activeToc.map((item) => {
                          const isCurrent = activeSectionId === item.id;
                          return (
                            <li key={item.id}>
                              <button
                                onClick={() => {
                                  setMobileTocOpen(false);
                                  scrollToElementId(item.id);
                                }}
                                className={`block w-full text-left py-1 transition-colors leading-snug ${
                                  item.level === 2 ? 'pl-7 text-[13px]' : 'pl-3.5 text-sm'
                                } ${
                                  isCurrent
                                    ? 'border-l-[3px] border-school-600 -ml-[2px] text-school-700 font-bold'
                                    : 'text-slate-600 hover:text-school-700'
                                }`}
                              >
                                {item.label}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </nav>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* ZRZUTY EKRANU (NIEZMIENIONE SKALOWANIE I PROPORCJE)      */}
              {/* ======================================================== */}
              {activeChapter.screenshots && activeChapter.screenshots.length > 0 && (
                <div
                  className={`mb-9 ${
                    activeChapter.screenshotLayout === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 items-start -mx-1 sm:-mx-3 lg:-mx-5'
                      : 'space-y-6'
                  }`}
                >
                  {activeChapter.screenshots.map((s, idx) => {
                    const isGrid = activeChapter.screenshotLayout === 'grid';
                    const sizeMode = s.size || activeChapter.screenshotSize || 'full';
                    const sizeContainerClass = isGrid
                      ? 'w-full'
                      : sizeMode === 'small'
                      ? 'max-w-[560px] mx-auto'
                      : sizeMode === 'medium'
                      ? 'max-w-[760px] mx-auto'
                      : 'max-w-full';

                    return (
                      <ScreenshotCard
                        key={idx}
                        screenshot={s}
                        sizeClass={sizeContainerClass}
                        onZoom={setZoomImage}
                      />
                    );
                  })}
                </div>
              )}

              {/* ======================================================== */}
              {/* MODUŁ INTERAKTYWNY DLA ROZDZIAŁU 03 (SZABLON EXCEL .XLSX) */}
              {/* ======================================================== */}
              {activeChapter.hasExcelTemplate && (
                <section
                  id="wzor-arkusza-excel"
                  className="mb-10 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-2 border-emerald-300/80 rounded-2xl p-5 sm:p-6 shadow-sm scroll-mt-24"
                >
                  <div className="flex flex-col 2xl:flex-row 2xl:items-center justify-between gap-4 pb-5 border-b border-emerald-200/80">
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                        <FileSpreadsheet className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            Gotowy plik .xlsx
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            15 kolumn • Poniedziałek – Piątek
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                          Wzór arkusza do importu uczniów i posiłków
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          Pobierz gotowy plik Excel z prawidłowymi nagłówkami lub skopiuj układ kolumn do schowka i wklej (Ctrl+V) w pustym arkuszu.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <a
                        href="/wzor_importu_uczniow.xlsx"
                        download="wzor_importu_uczniow.xlsx"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-all shrink-0 cursor-pointer"
                      >
                        <FileDown className="w-4 h-4" />
                        <span>Pobierz wzór (.xlsx)</span>
                      </a>

                      <button
                        onClick={handleCopyHeaders}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                          copyStatus
                            ? 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold shadow-sm'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 shadow-sm'
                        }`}
                        title="Kopiuje 2 wiersze nagłówków tabeli – po wklejeniu (Ctrl+V) w komórce A1 w Excelu kolumny A–O ułożą się automatycznie"
                      >
                        {copyStatus ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Skopiowano nagłówki!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-slate-500 shrink-0" />
                            <span>Kopiuj nagłówki (Ctrl+V)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {copyStatus && (
                    <div className="mt-4 p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>
                        Skopiowano nagłówki arkusza. Otwórz Excel, kliknij komórkę <strong>A1</strong> i wciśnij <strong>Ctrl+V</strong> – 15 kolumn ułoży się automatycznie.
                      </span>
                    </div>
                  )}

                  {/* Podgląd struktury tabeli (15 kolumn) */}
                  <div className="mt-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Table className="w-3.5 h-3.5 text-emerald-600" />
                        Podgląd układu arkusza (15 kolumn: A – O)
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Wiersze 1–2: Nagłówki • Od wiersza 3: Dane uczniów
                      </span>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-sm text-xs">
                      <table className="min-w-[920px] w-full border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-center select-none">
                            <th colSpan="5" className="px-3 py-2 border-r border-slate-300 text-left bg-slate-50 text-slate-600 font-semibold text-[11px] uppercase tracking-wider">
                              1. Dane osobowe i kontaktowe (A – E)
                            </th>
                            <th colSpan="2" className="px-2 py-1.5 border-r border-slate-200 bg-amber-50 text-amber-900 font-bold">Poniedziałek</th>
                            <th colSpan="2" className="px-2 py-1.5 border-r border-slate-200 bg-blue-50 text-blue-900 font-bold">Wtorek</th>
                            <th colSpan="2" className="px-2 py-1.5 border-r border-slate-200 bg-emerald-50 text-emerald-900 font-bold">Środa</th>
                            <th colSpan="2" className="px-2 py-1.5 border-r border-slate-200 bg-purple-50 text-purple-900 font-bold">Czwartek</th>
                            <th colSpan="2" className="px-2 py-1.5 bg-rose-50 text-rose-900 font-bold">Piątek</th>
                          </tr>
                          <tr className="bg-slate-50 font-bold text-slate-800 border-b border-slate-200 text-left select-none">
                            <th className="px-2.5 py-2 border-r border-slate-200 text-slate-900 font-bold">A: klasa</th>
                            <th className="px-3 py-2 border-r border-slate-200 text-slate-900 font-bold">B: nazwisko i imię</th>
                            <th className="px-2.5 py-2 border-r border-slate-200 text-slate-600">C: tel. mamy</th>
                            <th className="px-2.5 py-2 border-r border-slate-200 text-slate-600">D: tel. taty</th>
                            <th className="px-3 py-2 border-r-2 border-slate-300 text-slate-600">E: adres e-mail</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-amber-50/40 text-amber-950">zupa</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-amber-50/40 text-amber-950">II danie</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-blue-50/40 text-blue-950">zupa</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-blue-50/40 text-blue-950">II danie</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-emerald-50/40 text-emerald-950">zupa</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-emerald-50/40 text-emerald-950">II danie</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-purple-50/40 text-purple-950">zupa</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-purple-50/40 text-purple-950">II danie</th>
                            <th className="px-2 py-2 border-r border-slate-200 text-center bg-rose-50/40 text-rose-950">zupa</th>
                            <th className="px-2 py-2 text-center bg-rose-50/40 text-rose-950">II danie</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-700">
                          {sampleRows.map((r, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                              <td className="px-2.5 py-2 border-r border-slate-200 font-bold text-slate-900 bg-slate-50/50">{r.klasa}</td>
                              <td className="px-3 py-2 border-r border-slate-200 font-medium text-slate-800">{r.nazwisko}</td>
                              <td className="px-2.5 py-2 border-r border-slate-200 text-slate-500 font-mono text-[11px]">{r.mama}</td>
                              <td className="px-2.5 py-2 border-r border-slate-200 text-slate-500 font-mono text-[11px]">{r.tata || '—'}</td>
                              <td className="px-3 py-2 border-r-2 border-slate-300 text-slate-600 truncate max-w-[150px]">{r.email}</td>
                              {r.meals.map((m, mIdx) => (
                                <td
                                  key={mIdx}
                                  className={`px-2 py-2 text-center border-r border-slate-200 font-bold ${
                                    m === 1 ? 'text-emerald-700 bg-emerald-50/60' : 'text-slate-300'
                                  }`}
                                >
                                  {m}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Skrócone przypomnienie o opcjach bezpieczeństwa */}
                  <div className="mt-4 p-3.5 rounded-xl bg-emerald-50/90 border border-emerald-200/90 text-emerald-950 flex items-center gap-3 text-xs sm:text-sm">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <strong className="font-bold">Domyślne bezpieczeństwo:</strong> Puste komórki w pliku Excel <strong>nie wyzerują zapisanych obiadów</strong> ani nie usuną wpisanych wcześniej telefonów i adresów e-mail.
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-200/90 text-amber-950 flex items-start gap-2.5">
                      <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed">
                        <strong className="font-bold block mb-0.5">Tylko istniejący uczniowie</strong>
                        Aktualizuje wyłącznie osoby już zapisane w programie i pomija nowe nazwiska z pliku.
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-blue-50/90 border border-blue-200/90 text-blue-950 flex items-start gap-2.5">
                      <Lock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed">
                        <strong className="font-bold block mb-0.5">Tylko dodawaj nowe dane</strong>
                        Nie nadpisuje już wpisanych klas, telefonów, e-maili ani obiadów – uzupełnia tylko braki.
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-purple-50/90 border border-purple-200/90 text-purple-950 flex items-start gap-2.5">
                      <Utensils className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed">
                        <strong className="font-bold block mb-0.5">Puste komórki jako 0</strong>
                        Traktuje puste pola posiłków jako brak obiadu. <strong>Wyłącz przy imporcie samych kontaktów!</strong>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* ======================================================== */}
              {/* TREŚĆ DOKUMENTACJI ROZDZIAŁU                             */}
              {/* ======================================================== */}
              <div className="mb-10 text-slate-800">
                <FormattedContent
                  rawContent={activeChapter.content}
                  inlineScreenshots={activeChapter.inlineScreenshots}
                  onZoom={setZoomImage}
                />
              </div>

              {/* ======================================================== */}
              {/* INSTRUKCJA KROK PO KROKU                                 */}
              {/* ======================================================== */}
              <section
                id="instrukcja-krok-po-kroku"
                className="bg-school-50/70 border border-school-200/80 rounded-2xl p-5 sm:p-6 mb-10 scroll-mt-24"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-school-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-school-600" />
                  Instrukcja krok po kroku
                </h3>

                <div className="space-y-2.5">
                  {activeChapter.steps.map((st, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-school-100 text-sm sm:text-[15px] text-slate-800"
                    >
                      <span className="w-6 h-6 rounded-lg bg-school-600 text-white font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">
                        {i + 1}
                      </span>
                      <p className="leading-relaxed font-medium">{st}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ======================================================== */}
              {/* CZĘSTE PYTANIA (FAQ) DLA WYBRANEGO ROZDZIAŁU             */}
              {/* ======================================================== */}
              <section id="czeste-pytania" className="pt-7 border-t border-slate-200 scroll-mt-24">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-school-100 text-school-700 flex items-center justify-center shrink-0">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Częste pytania: {activeChapter.shortTitle || activeChapter.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mb-4">
                  Kliknij pytanie, aby rozwinąć odpowiedź:
                </p>

                <div className="space-y-2.5">
                  {activeChapter.faq.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-slate-200 rounded-xl overflow-hidden transition-all bg-white"
                      >
                        <button
                          onClick={() => toggleFaq(idx)}
                          className="w-full px-4 sm:px-5 py-3.5 text-left font-bold text-slate-900 text-sm sm:text-[15px] flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-school-600' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-4 sm:px-5 pb-4 pt-2 text-sm text-slate-700 leading-relaxed bg-slate-50/70 border-t border-slate-100">
                            <p>{item.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Nawigacja dolna między rozdziałami */}
              <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                {prevChapter ? (
                  <button
                    onClick={() => handleSelectChapter(prevChapter.id)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Poprzedni: {prevChapter.shortTitle || prevChapter.title}</span>
                  </button>
                ) : (
                  <div />
                )}

                {nextChapter && (
                  <button
                    onClick={() => handleSelectChapter(nextChapter.id)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-school-600 text-white hover:bg-school-700 text-sm font-bold shadow-sm transition-all ml-auto"
                  >
                    <span>Następny: {nextChapter.shortTitle || nextChapter.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          </main>

          {/* ======================================================== */}
          {/* PRAWA KOLUMNA: PASEK „ZAWARTOŚĆ” (SPIS BIEŻĄCEGO ROZDZIAŁU) */}
          {/* ======================================================== */}
          <aside className="hidden xl:block w-[225px] 2xl:w-[245px] shrink-0 sticky top-24 max-h-[calc(100vh-115px)] overflow-y-auto">
            <div className="pl-1 pr-2 py-1">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm mb-3.5 pl-1">
                <List className="w-4 h-4 text-slate-600 shrink-0" />
                <span>Zawartość</span>
              </div>

              <nav aria-label="Zawartość bieżącego rozdziału">
                <ul className="border-l-2 border-slate-200 space-y-1">
                  {activeToc.map((item) => {
                    const isCurrent = activeSectionId === item.id;
                    const isSubItem = item.level === 2;

                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => scrollToElementId(item.id)}
                          className={`block w-full text-left leading-snug transition-all duration-150 ${
                            isSubItem ? 'pl-7 py-1 text-[13px]' : 'pl-4 py-1.5 text-[13.5px]'
                          } ${
                            isCurrent
                              ? 'border-l-[3px] border-school-600 -ml-[2px] text-school-700 font-bold'
                              : 'border-l-[3px] border-transparent -ml-[2px] text-slate-600 hover:text-school-700 hover:border-school-300 font-normal'
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </div>

      {/* ======================================================== */}
      {/* PEŁNOEKRANOWY LIGHTBOX DO PRZEGLĄDANIA ZRZUTÓW EKRANU    */}
      {/* ======================================================== */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md p-3 sm:p-6 flex flex-col items-center justify-between animate-fadeIn select-none"
          onClick={() => setZoomImage(null)}
        >
          <div className="w-full max-w-7xl flex items-center justify-between text-white pb-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-semibold text-slate-300">
                Podgląd zrzutu ekranu w pełnej rozdzielczości
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">
                • Naciśnij ESC lub kliknij poza obrazkiem, aby zamknąć
              </span>
            </div>

            <button
              onClick={() => setZoomImage(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors"
              aria-label="Zamknij podgląd"
            >
              <X className="w-4 h-4" />
              <span>Zamknij</span>
            </button>
          </div>

          <div
            className="flex-1 w-full max-w-7xl flex items-center justify-center overflow-auto p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={encodeURI(zoomImage)}
              alt="Powiększony zrzut ekranu"
              className="max-w-full max-h-[86vh] w-auto h-auto object-contain rounded-2xl shadow-2xl border border-slate-700/80 bg-white"
            />
          </div>

          <div className="w-full max-w-7xl text-center pt-2">
            <p className="text-xs text-slate-400">
              Użyj kółka myszy lub gestu powiększenia w przeglądarce, jeśli potrzebujesz jeszcze większego zbliżenia na poszczególne kolumny.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
