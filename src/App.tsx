import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORY_IDS, LEGACY_CATEGORY_MAP, STRINGS, type Lang } from './i18n';
import { Markdown } from './markdown';
import {
  CATEGORY_ICONS, IconBackup, IconBold, IconCheck, IconChevron, IconClose, IconCode, IconDownload,
  IconEdit, IconEye, IconGlobe, IconHeading, IconItalic, IconLink, IconList, IconMoon, IconPin,
  IconPlus, IconQuote, IconSearch, IconSun, IconTask, IconTrash, IconUpload,
  IllustrationEmpty, IllustrationNoResults, LogoMark,
} from './icons';

/* ------------------------------ types & storage ------------------------------ */

interface Note {
  id: string;
  title: string;
  content: string;
  category: string; // CategoryId, or a legacy/custom name
  tags: string[];
  isPinned: boolean;
  createdAt: number;
  updatedAt: number;
}

type Theme = 'dark' | 'light';
interface Settings { lang: Lang; theme: Theme }

const NOTES_KEY = 'waraqah_notes'; // same key as v1.0 so existing notes are kept
const SETTINGS_KEY = 'waraqah_settings';

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function sanitizeNote(raw: any): Note | null {
  if (!raw || typeof raw !== 'object') return null;
  const now = Date.now();
  const category = typeof raw.category === 'string' ? raw.category : 'personal';
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : newId(),
    title: typeof raw.title === 'string' ? raw.title : '',
    content: typeof raw.content === 'string' ? raw.content : '',
    category: LEGACY_CATEGORY_MAP[category] ?? category,
    tags: Array.isArray(raw.tags) ? raw.tags.filter((t: unknown) => typeof t === 'string') : [],
    isPinned: !!raw.isPinned,
    createdAt: Number(raw.createdAt) || now,
    updatedAt: Number(raw.updatedAt) || now,
  };
}

function loadSettings(): Settings {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (s && (s.lang === 'ar' || s.lang === 'en')) {
      return { lang: s.lang, theme: s.theme === 'light' ? 'light' : 'dark' };
    }
  } catch { /* ignore */ }
  // First launch of v1.1: v1.0 users were Arabic-only, so keep Arabic for them.
  const hadNotes = !!localStorage.getItem(NOTES_KEY);
  const sys = (navigator.language || 'en').toLowerCase();
  return { lang: hadNotes || sys.startsWith('ar') ? 'ar' : 'en', theme: 'dark' };
}

function loadNotes(lang: Lang): Note[] {
  const saved = localStorage.getItem(NOTES_KEY);
  if (saved !== null) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed.map(sanitizeNote).filter(Boolean) as Note[];
    } catch { /* fall through to welcome note */ }
  }
  const t = STRINGS[lang];
  const now = Date.now();
  return [{
    id: newId(), title: t.welcomeTitle, content: t.welcomeContent, category: 'personal',
    tags: t.welcomeTags, isPinned: true, createdAt: now - 3600000, updatedAt: now,
  }];
}

function useWindowWidth() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

function download(filename: string, text: string, mime: string, bom = false) {
  const blob = new Blob([bom ? '\ufeff' + text : text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const safeFileName = (s: string) =>
  (s.replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80)) || 'WaraqahNote';

const plainPreview = (md: string) =>
  md.replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s*(#{1,6}|>|[-*]\s+\[[ xX]\]|[-*]|\d+[.)])\s+/gm, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);

/* ---------------------------------- App ---------------------------------- */

export default function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const { lang, theme } = settings;
  const t = STRINGS[lang];
  const isRTL = lang === 'ar';

  const [notes, setNotes] = useState<Note[]>(() => loadNotes(settings.lang));
  const [activeNoteId, setActiveNoteId] = useState<string>(() => notes[0]?.id ?? '');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'error'>('saved');
  const [toast, setToast] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const importRef = useRef<HTMLInputElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const notesRef = useRef(notes);
  notesRef.current = notes;

  const width = useWindowWidth();
  const compact = width < 1020;

  /* ---- language / theme side effects ---- */
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isRTL ? 'rtl' : 'ltr';
    root.dataset.theme = theme;
    document.title = t.appTitle;
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
  }, [settings, lang, theme, isRTL, t.appTitle]);

  /* ---- autosave (debounced) ---- */
  useEffect(() => {
    setSaveState('saving');
    const id = setTimeout(() => {
      try {
        localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
        setSaveState('saved');
      } catch {
        setSaveState('error');
      }
    }, 300);
    return () => clearTimeout(id);
  }, [notes]);

  useEffect(() => {
    const flush = () => {
      try { localStorage.setItem(NOTES_KEY, JSON.stringify(notesRef.current)); } catch { /* ignore */ }
    };
    window.addEventListener('beforeunload', flush);
    return () => window.removeEventListener('beforeunload', flush);
  }, []);

  /* ---- toast auto-hide ---- */
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(id);
  }, [toast]);

  /* ---- close export menu on outside click ---- */
  useEffect(() => {
    if (!exportOpen) return;
    const on = (e: MouseEvent) => {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) setExportOpen(false);
    };
    window.addEventListener('mousedown', on);
    return () => window.removeEventListener('mousedown', on);
  }, [exportOpen]);

  const activeNote = notes.find(n => n.id === activeNoteId) ?? null;
  const catLabel = (id: string) => (t.categories as Record<string, string>)[id] ?? id;

  /* ---- note operations ---- */
  const createNewNote = useCallback(() => {
    const now = Date.now();
    const note: Note = {
      id: newId(), title: '', content: '',
      category: selectedCategory === 'all' ? 'personal' : selectedCategory,
      tags: [], isPinned: false, createdAt: now, updatedAt: now,
    };
    setNotes(prev => [note, ...prev]);
    setActiveNoteId(note.id);
    setSearchQuery('');
    setPreviewMode(false);
    setTimeout(() => titleRef.current?.focus(), 30);
  }, [selectedCategory]);

  const updateActiveNote = (fields: Partial<Note>) => {
    setNotes(prev => prev.map(n => (n.id === activeNoteId ? { ...n, ...fields, updatedAt: Date.now() } : n)));
  };

  const togglePin = (id: string) => {
    setNotes(prev => prev.map(n => (n.id === id ? { ...n, isPinned: !n.isPinned } : n)));
  };

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes
      .filter(n => {
        const inCat = selectedCategory === 'all' || n.category === selectedCategory;
        const inSearch = !q ||
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some(tag => tag.toLowerCase().includes(q));
        return inCat && inSearch;
      })
      .sort((a, b) => {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [notes, selectedCategory, searchQuery]);

  const confirmDelete = () => {
    const id = pendingDelete;
    if (!id) return;
    const next = filteredNotes.filter(n => n.id !== id)[0];
    setNotes(prev => prev.filter(n => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(next?.id ?? '');
    setPendingDelete(null);
  };

  const selectCategory = (id: string) => {
    setSelectedCategory(id);
    const first = notes
      .filter(n => id === 'all' || n.category === id)
      .sort((a, b) => (a.isPinned !== b.isPinned ? (a.isPinned ? -1 : 1) : b.updatedAt - a.updatedAt))[0];
    if (!activeNote || (id !== 'all' && activeNote.category !== id)) setActiveNoteId(first?.id ?? '');
  };

  /* ---- tags ---- */
  const addTag = (raw: string) => {
    const clean = raw.trim().replace(/^#/, '').replace(/[,،]/g, '').trim();
    if (!clean || !activeNote) { setTagInput(''); return; }
    if (!activeNote.tags.includes(clean)) updateActiveNote({ tags: [...activeNote.tags, clean] });
    setTagInput('');
  };
  const removeTag = (tag: string) => {
    if (activeNote) updateActiveNote({ tags: activeNote.tags.filter(x => x !== tag) });
  };

  /* ---- editor helpers ---- */
  const restoreSelection = (start: number, end: number) => {
    setTimeout(() => {
      const ta = textareaRef.current;
      if (!ta) return;
      ta.focus();
      ta.setSelectionRange(start, end);
    }, 0);
  };

  const wrapSelection = (before: string, after: string = before) => {
    const ta = textareaRef.current;
    if (!ta || !activeNote) return;
    const { selectionStart: s, selectionEnd: e } = ta;
    const text = activeNote.content;
    updateActiveNote({ content: text.slice(0, s) + before + text.slice(s, e) + after + text.slice(e) });
    restoreSelection(s + before.length, e + before.length);
  };

  const prefixLine = (prefix: string) => {
    const ta = textareaRef.current;
    if (!ta || !activeNote) return;
    const text = activeNote.content;
    const s = ta.selectionStart;
    const lineStart = text.lastIndexOf('\n', s - 1) + 1;
    updateActiveNote({ content: text.slice(0, lineStart) + prefix + text.slice(lineStart) });
    restoreSelection(s + prefix.length, ta.selectionEnd + prefix.length);
  };

  const onEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
      const k = e.key.toLowerCase();
      if (k === 'b') { e.preventDefault(); wrapSelection('**'); return; }
      if (k === 'i') { e.preventDefault(); wrapSelection('*'); return; }
    }
    // keep lists going when pressing Enter
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.nativeEvent.isComposing && activeNote) {
      const ta = e.currentTarget;
      if (ta.selectionStart !== ta.selectionEnd) return;
      const pos = ta.selectionStart;
      const text = activeNote.content;
      const lineStart = text.lastIndexOf('\n', pos - 1) + 1;
      const line = text.slice(lineStart, pos);
      const m = /^(\s*)(- \[[ xX]\] |[-*] |(\d+)([.)]) )/.exec(line);
      if (m) {
        e.preventDefault();
        if (line.trim() === m[2].trim()) {
          // empty list item -> end the list
          updateActiveNote({ content: text.slice(0, lineStart) + text.slice(pos) });
          restoreSelection(lineStart, lineStart);
          return;
        }
        let marker = m[2];
        if (m[3]) marker = `${Number(m[3]) + 1}${m[4]} `;
        else if (/\[[ xX]\]/.test(marker)) marker = '- [ ] ';
        const insert = '\n' + m[1] + marker;
        updateActiveNote({ content: text.slice(0, pos) + insert + text.slice(pos) });
        restoreSelection(pos + insert.length, pos + insert.length);
      }
    }
  };

  const toggleTaskAtLine = (lineIndex: number) => {
    if (!activeNote) return;
    const lines = activeNote.content.replace(/\r\n?/g, '\n').split('\n');
    const l = lines[lineIndex];
    if (l === undefined) return;
    lines[lineIndex] = /\[ \]/.test(l) ? l.replace('[ ]', '[x]') : l.replace(/\[[xX]\]/, '[ ]');
    updateActiveNote({ content: lines.join('\n') });
  };

  /* ---- export / backup / restore ---- */
  const exportNote = (kind: 'txt' | 'md') => {
    if (!activeNote) return;
    const title = activeNote.title || t.untitled;
    if (kind === 'txt') {
      download(`${safeFileName(title)}.txt`, `${title}\n\n${activeNote.content}`, 'text/plain', true);
    } else {
      const hasHeading = /^\s*#\s/.test(activeNote.content);
      download(`${safeFileName(title)}.md`, hasHeading ? activeNote.content : `# ${title}\n\n${activeNote.content}`, 'text/markdown');
    }
    setExportOpen(false);
  };

  const backupAll = () => {
    const payload = { app: 'WaraqahNote', version: 2, exportedAt: new Date().toISOString(), notes };
    download(`WaraqahNote-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), 'application/json');
    setToast(t.backupDone);
  };

  const restoreFromFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const list = Array.isArray(data) ? data : data?.notes;
      if (!Array.isArray(list)) throw new Error('bad format');
      const incoming = list.map(sanitizeNote).filter(Boolean) as Note[];
      if (incoming.length === 0) throw new Error('empty');
      setNotes(prev => {
        const map = new Map(prev.map(n => [n.id, n]));
        incoming.forEach(n => {
          const existing = map.get(n.id);
          if (!existing || n.updatedAt > existing.updatedAt) map.set(n.id, n);
        });
        return Array.from(map.values());
      });
      setToast(t.restoreDone(incoming.length));
    } catch {
      setToast(t.restoreFail);
    }
    if (importRef.current) importRef.current.value = '';
  };

  /* ---- global shortcuts ---- */
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setExportOpen(false); setPendingDelete(null); return; }
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      const k = e.key.toLowerCase();
      if (k === 'n') { e.preventDefault(); createNewNote(); }
      else if (k === 'f') { e.preventDefault(); searchRef.current?.focus(); searchRef.current?.select(); }
      else if (k === 'e') { e.preventDefault(); setPreviewMode(p => !p); }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [createNewNote]);

  /* ---- derived ---- */
  const wordCount = activeNote ? activeNote.content.trim().split(/\s+/).filter(Boolean).length : 0;
  const charCount = activeNote ? activeNote.content.length : 0;
  const numFmt = useMemo(() => new Intl.NumberFormat(isRTL ? 'ar-EG-u-nu-latn' : 'en-US'), [isRTL]);
  const dateFmt = useMemo(
    () => new Intl.DateTimeFormat(isRTL ? 'ar-u-ca-gregory-nu-latn' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    [isRTL]
  );
  const dateTimeFmt = useMemo(
    () => new Intl.DateTimeFormat(isRTL ? 'ar-u-ca-gregory-nu-latn' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' }),
    [isRTL]
  );

  const iconBtn =
    'p-1.5 rounded-lg text-muted hover:bg-hover hover:text-fg transition disabled:hover:bg-transparent disabled:hover:text-muted';

  /* ---------------------------------- UI ---------------------------------- */

  return (
    <div className="h-full w-full flex flex-col bg-app text-fg select-none overflow-hidden">
      {/* ===== top bar ===== */}
      <header className="h-12 shrink-0 border-b border-line bg-panel flex items-center justify-between px-3">
        <div className="flex items-center gap-2.5">
          <LogoMark size={28} />
          <span className="font-bold text-[15px] tracking-wide">WaraqahNote</span>
          {!compact && (
            <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-accent-soft text-accent font-medium">
              {t.offline}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div role="group" aria-label={t.language} className="flex items-center gap-0.5 p-0.5 rounded-lg bg-panel-2 border border-line">
            <IconGlobe size={14} className="mx-1 text-muted" />
            {(['ar', 'en'] as Lang[]).map(l => (
              <button
                key={l}
                aria-pressed={lang === l}
                onClick={() => setSettings(s => ({ ...s, lang: l }))}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  lang === l ? 'bg-accent-strong text-white shadow-sm' : 'text-muted hover:text-fg'
                }`}
              >
                {l === 'ar' ? 'عربي' : 'EN'}
              </button>
            ))}
          </div>
          <button
            onClick={() => setSettings(s => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))}
            className={`${iconBtn} border border-line`}
            title={theme === 'dark' ? t.toLight : t.toDark}
            aria-label={theme === 'dark' ? t.toLight : t.toDark}
          >
            {theme === 'dark' ? <IconSun size={17} /> : <IconMoon size={17} />}
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* ===== sidebar ===== */}
        <aside className={`${compact ? 'w-[60px]' : 'w-56'} shrink-0 border-e border-line bg-panel/60 p-2.5 flex flex-col justify-between`}>
          <div className="space-y-4">
            <button
              onClick={createNewNote}
              title={`${t.newNote} (Ctrl+N)`}
              aria-label={t.newNote}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-accent-strong hover:brightness-110 text-white font-semibold text-[13px] shadow-lg shadow-black/10 transition active:scale-[0.98]"
            >
              <IconPlus size={17} strokeWidth={2.2} />
              {!compact && (
                <>
                  <span>{t.newNote}</span>
                  <kbd className="ms-auto text-[10px] bg-black/20 px-1.5 py-0.5 rounded font-sans">Ctrl+N</kbd>
                </>
              )}
            </button>

            <nav aria-label={t.folders}>
              {!compact && <p className="text-[11px] font-semibold text-muted mb-2 px-2">{t.folders}</p>}
              <div className="space-y-0.5">
                {(['all', ...CATEGORY_IDS] as string[]).map(id => {
                  const count = id === 'all' ? notes.length : notes.filter(n => n.category === id).length;
                  const active = selectedCategory === id;
                  const Icon = CATEGORY_ICONS[id];
                  const label = id === 'all' ? t.all : catLabel(id);
                  return (
                    <button
                      key={id}
                      onClick={() => selectCategory(id)}
                      title={label}
                      aria-current={active ? 'true' : undefined}
                      className={`w-full flex items-center ${compact ? 'justify-center' : 'justify-between'} px-2.5 py-2 rounded-lg text-[13px] transition ${
                        active ? 'bg-accent-soft text-accent font-semibold' : 'text-muted hover:bg-hover hover:text-fg'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={17} />
                        {!compact && <span>{label}</span>}
                      </span>
                      {!compact && (
                        <span className={`text-[10.5px] px-1.5 rounded-full min-w-5 text-center ${active ? 'bg-accent-soft' : 'bg-hover'}`}>
                          {numFmt.format(count)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          <div className="space-y-2">
            <div className={`flex ${compact ? 'flex-col' : ''} gap-1.5`}>
              <button onClick={backupAll} title={t.backup} aria-label={t.backup}
                className={`${iconBtn} flex-1 flex items-center justify-center gap-1.5 text-[11.5px] border border-line`}>
                <IconBackup size={15} />{!compact && <span>{t.backup}</span>}
              </button>
              <button onClick={() => importRef.current?.click()} title={t.restore} aria-label={t.restore}
                className={`${iconBtn} flex-1 flex items-center justify-center gap-1.5 text-[11.5px] border border-line`}>
                <IconUpload size={15} />{!compact && <span>{t.restore}</span>}
              </button>
              <input ref={importRef} type="file" accept="application/json,.json" hidden
                onChange={e => restoreFromFile(e.target.files?.[0])} />
            </div>
            {!compact && (
              <div className="pt-2 border-t border-line text-[11px] text-muted flex items-center justify-between">
                <span>{t.publisher}: Radwan Almsora</span>
                <span dir="ltr">v{__APP_VERSION__}</span>
              </div>
            )}
          </div>
        </aside>

        {/* ===== notes list ===== */}
        <section className={`${compact ? 'w-60' : 'w-72'} shrink-0 border-e border-line bg-panel/30 flex flex-col`}>
          <div className="p-2.5 border-b border-line">
            <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-line bg-panel text-[13px] focus-within:border-accent transition">
              <IconSearch size={15} className="text-muted shrink-0" />
              <input
                ref={searchRef}
                type="text"
                dir="auto"
                placeholder={t.search}
                aria-label={t.search}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none w-full placeholder:text-muted select-text"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-muted hover:text-fg" aria-label={t.cancel}>
                  <IconClose size={14} />
                </button>
              )}
            </label>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
            {filteredNotes.length === 0 ? (
              <div className="text-center pt-10 px-4 wn-fade">
                {searchQuery
                  ? <IllustrationNoResults className="w-36 mx-auto mb-3" />
                  : <IllustrationEmpty className="w-40 mx-auto mb-3" />}
                <p className="text-sm font-semibold">{searchQuery ? t.noResults : t.noNotes}</p>
                <p className="text-xs text-muted mt-1">{searchQuery ? t.noResultsHint : t.noNotesHint}</p>
              </div>
            ) : (
              filteredNotes.map(note => {
                const active = note.id === activeNote?.id;
                const preview = plainPreview(note.content);
                return (
                  <div
                    key={note.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveNoteId(note.id)}
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveNoteId(note.id); } }}
                    className={`group relative p-3 rounded-xl border text-start cursor-pointer transition ${
                      active ? 'bg-panel border-accent/50 shadow-sm' : 'border-transparent hover:bg-hover'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 dir="auto" className="font-semibold text-[13px] truncate">{note.title || t.untitled}</h4>
                      <div className="flex items-center gap-1 shrink-0">
                        {note.isPinned && <IconPin size={13} className="text-warn" />}
                        <button
                          onClick={e => { e.stopPropagation(); setPendingDelete(note.id); }}
                          className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-0.5 text-muted hover:text-danger transition"
                          title={t.deleteNote}
                          aria-label={t.deleteNote}
                        >
                          <IconTrash size={14} />
                        </button>
                      </div>
                    </div>
                    <p dir="auto" className="text-xs text-muted line-clamp-2 leading-relaxed min-h-[2.2em]">
                      {preview || t.emptyPreview}
                    </p>
                    <div className="flex items-center justify-between mt-2 text-[10.5px] text-muted">
                      <span>{dateFmt.format(note.updatedAt)}</span>
                      <span className="px-2 py-0.5 rounded-full bg-accent-soft text-accent">{catLabel(note.category)}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* ===== editor ===== */}
        {activeNote ? (
          <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-app">
            <div className="h-12 shrink-0 border-b border-line bg-panel/60 flex items-center justify-between px-3 gap-2">
              <div className="flex items-center gap-0.5">
                <button className={iconBtn} disabled={previewMode} onClick={() => wrapSelection('**')} title={t.bold} aria-label={t.bold}><IconBold size={16} /></button>
                <button className={iconBtn} disabled={previewMode} onClick={() => wrapSelection('*')} title={t.italic} aria-label={t.italic}><IconItalic size={16} /></button>
                <button className={iconBtn} disabled={previewMode} onClick={() => prefixLine('# ')} title={t.heading} aria-label={t.heading}><IconHeading size={16} /></button>
                <span className="w-px h-5 bg-line mx-1" />
                <button className={iconBtn} disabled={previewMode} onClick={() => prefixLine('- [ ] ')} title={t.task} aria-label={t.task}><IconTask size={16} /></button>
                <button className={iconBtn} disabled={previewMode} onClick={() => prefixLine('- ')} title={t.list} aria-label={t.list}><IconList size={16} /></button>
                {!compact && (
                  <>
                    <button className={iconBtn} disabled={previewMode} onClick={() => prefixLine('> ')} title={t.quote} aria-label={t.quote}><IconQuote size={16} /></button>
                    <button className={iconBtn} disabled={previewMode} onClick={() => wrapSelection('`')} title={t.code} aria-label={t.code}><IconCode size={16} /></button>
                    <button className={iconBtn} disabled={previewMode} onClick={() => wrapSelection('[', '](https://)')} title={t.link} aria-label={t.link}><IconLink size={16} /></button>
                  </>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setPreviewMode(p => !p)}
                  className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition ${
                    previewMode ? 'border-accent/50 text-accent bg-accent-soft' : 'border-line text-muted hover:bg-hover hover:text-fg'
                  }`}
                  title={`${previewMode ? t.edit : t.preview} (Ctrl+E)`}
                  aria-pressed={previewMode}
                >
                  {previewMode ? <IconEdit size={15} /> : <IconEye size={15} />}
                  {!compact && <span>{previewMode ? t.edit : t.preview}</span>}
                </button>
                <button
                  onClick={() => togglePin(activeNote.id)}
                  className={`p-1.5 rounded-lg border transition ${
                    activeNote.isPinned ? 'border-warn/50 text-warn bg-warn/10' : 'border-line text-muted hover:bg-hover hover:text-fg'
                  }`}
                  title={activeNote.isPinned ? t.unpin : t.pin}
                  aria-label={activeNote.isPinned ? t.unpin : t.pin}
                  aria-pressed={activeNote.isPinned}
                >
                  <IconPin size={16} />
                </button>
                <div className="relative" ref={exportRef}>
                  <button
                    onClick={() => setExportOpen(o => !o)}
                    className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border border-line text-muted hover:bg-hover hover:text-fg transition"
                    aria-haspopup="menu" aria-expanded={exportOpen}
                  >
                    <IconDownload size={15} />
                    {!compact && <span>{t.exportNote}</span>}
                    <IconChevron size={13} />
                  </button>
                  {exportOpen && (
                    <div role="menu" className="wn-pop absolute end-0 top-full mt-1.5 w-44 rounded-xl border border-line bg-panel shadow-xl shadow-black/20 p-1 z-20">
                      <button role="menuitem" onClick={() => exportNote('txt')} className="w-full text-start text-xs px-3 py-2 rounded-lg hover:bg-hover">{t.exportTxt}</button>
                      <button role="menuitem" onClick={() => exportNote('md')} className="w-full text-start text-xs px-3 py-2 rounded-lg hover:bg-hover">{t.exportMd}</button>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setPendingDelete(activeNote.id)}
                  className="p-1.5 rounded-lg border border-line text-muted hover:text-danger hover:border-danger/50 transition"
                  title={t.deleteNote} aria-label={t.deleteNote}
                >
                  <IconTrash size={16} />
                </button>
              </div>
            </div>

            <div className="px-6 pt-5 pb-3 border-b border-line space-y-3">
              <input
                ref={titleRef}
                type="text"
                dir="auto"
                value={activeNote.title}
                onChange={e => updateActiveNote({ title: e.target.value })}
                placeholder={t.titlePlaceholder}
                aria-label={t.titlePlaceholder}
                className="w-full text-2xl font-bold bg-transparent outline-none placeholder:text-muted/60 select-text"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <select
                  value={activeNote.category}
                  onChange={e => updateActiveNote({ category: e.target.value })}
                  aria-label={t.folder}
                  className="bg-panel border border-line rounded-lg px-2.5 py-1.5 outline-none text-xs focus:border-accent"
                >
                  {!(CATEGORY_IDS as readonly string[]).includes(activeNote.category) && (
                    <option value={activeNote.category}>{activeNote.category}</option>
                  )}
                  {CATEGORY_IDS.map(c => <option key={c} value={c}>{catLabel(c)}</option>)}
                </select>

                {activeNote.tags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => removeTag(tag)}
                    title={t.removeTag}
                    className="group flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-soft text-accent hover:bg-danger/10 hover:text-danger transition"
                  >
                    <span dir="auto">#{tag}</span>
                    <IconClose size={11} className="opacity-60 group-hover:opacity-100" />
                  </button>
                ))}

                <form onSubmit={e => { e.preventDefault(); addTag(tagInput); }}>
                  <input
                    type="text"
                    dir="auto"
                    placeholder={t.addTag}
                    aria-label={t.addTag}
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={e => { if (e.key === ',' || e.key === '،') { e.preventDefault(); addTag(tagInput); } }}
                    className="bg-transparent border-b border-dashed border-line text-muted px-1 py-1 outline-none text-xs w-24 focus:w-32 focus:border-accent transition-all select-text"
                  />
                </form>
              </div>
            </div>

            <div className="flex-1 overflow-hidden">
              {previewMode ? (
                <div className="h-full overflow-y-auto px-6 py-5">
                  {activeNote.content.trim()
                    ? <Markdown source={activeNote.content} onToggleTask={toggleTaskAtLine} />
                    : <p className="text-muted text-sm">{t.previewEmpty}</p>}
                </div>
              ) : (
                <textarea
                  ref={textareaRef}
                  dir="auto"
                  value={activeNote.content}
                  onChange={e => updateActiveNote({ content: e.target.value })}
                  onKeyDown={onEditorKeyDown}
                  placeholder={t.bodyPlaceholder}
                  aria-label={t.bodyPlaceholder}
                  className="w-full h-full px-6 py-5 bg-transparent outline-none resize-none leading-[1.9] text-[15px] placeholder:text-muted/60 select-text"
                />
              )}
            </div>

            <footer className="h-8 shrink-0 border-t border-line bg-panel/60 px-6 flex items-center justify-between text-[11px] text-muted">
              <div className="flex items-center gap-4">
                <span>{t.words}: {numFmt.format(wordCount)}</span>
                <span>{t.chars}: {numFmt.format(charCount)}</span>
                {!compact && <span>{t.updated}: {dateTimeFmt.format(activeNote.updatedAt)}</span>}
              </div>
              <div className={`flex items-center gap-1.5 ${saveState === 'error' ? 'text-danger' : saveState === 'saved' ? 'text-accent' : ''}`}>
                {saveState === 'saved' && <IconCheck size={13} />}
                <span>{saveState === 'saved' ? t.savedLocally : saveState === 'saving' ? t.saving : t.saveError}</span>
              </div>
            </footer>
          </main>
        ) : (
          <main className="flex-1 flex flex-col items-center justify-center text-center px-6 wn-fade">
            <IllustrationEmpty className="w-64 mb-4" />
            <h2 className="text-lg font-bold">{t.emptyTitle}</h2>
            <p className="text-sm text-muted mt-1 mb-5">{t.emptyHint}</p>
            <button
              onClick={createNewNote}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-strong text-white text-sm font-semibold hover:brightness-110 transition active:scale-[0.98]"
            >
              <IconPlus size={17} strokeWidth={2.2} />{t.newNote}
            </button>
          </main>
        )}
      </div>

      {/* ===== delete confirmation ===== */}
      {pendingDelete && (
        <div className="wn-fade fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onMouseDown={() => setPendingDelete(null)}>
          <div
            role="alertdialog" aria-modal="true" aria-labelledby="del-title"
            className="wn-pop w-full max-w-sm rounded-2xl border border-line bg-panel p-5 shadow-2xl"
            onMouseDown={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="w-9 h-9 rounded-full bg-danger/15 text-danger flex items-center justify-center"><IconTrash size={18} /></span>
              <h3 id="del-title" className="font-bold">{t.deleteTitle}</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed">{t.deleteMsg}</p>
            <div className="flex justify-end gap-2 mt-5">
              <button autoFocus onClick={() => setPendingDelete(null)} className="px-4 py-2 rounded-lg text-sm border border-line hover:bg-hover transition">{t.cancel}</button>
              <button onClick={confirmDelete} className="px-4 py-2 rounded-lg text-sm font-semibold bg-danger text-white hover:brightness-110 transition">{t.confirmDelete}</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== toast ===== */}
      {toast && (
        <div role="status" className="wn-pop fixed bottom-12 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-panel border border-line shadow-xl text-sm flex items-center gap-2">
          <IconCheck size={15} className="text-accent" />{toast}
        </div>
      )}
    </div>
  );
}
