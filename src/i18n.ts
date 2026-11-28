export type Lang = 'ar' | 'en';

export const CATEGORY_IDS = ['personal', 'work', 'ideas', 'projects', 'important'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

/** Notes saved by v1.0 stored the Arabic folder name; map it to a language-neutral id. */
export const LEGACY_CATEGORY_MAP: Record<string, CategoryId> = {
  'شخصي': 'personal',
  'العمل': 'work',
  'أفكار': 'ideas',
  'مشاريع': 'projects',
  'مهم': 'important',
};

export interface Strings {
  appTitle: string;
  offline: string;
  newNote: string;
  search: string;
  folders: string;
  all: string;
  categories: Record<CategoryId, string>;
  noNotes: string;
  noNotesHint: string;
  noResults: string;
  noResultsHint: string;
  emptyTitle: string;
  emptyHint: string;
  untitled: string;
  emptyPreview: string;
  titlePlaceholder: string;
  bodyPlaceholder: string;
  addTag: string;
  removeTag: string;
  publisher: string;
  words: string;
  chars: string;
  savedLocally: string;
  saving: string;
  saveError: string;
  updated: string;
  bold: string;
  italic: string;
  heading: string;
  task: string;
  list: string;
  link: string;
  quote: string;
  code: string;
  edit: string;
  preview: string;
  previewEmpty: string;
  pin: string;
  unpin: string;
  exportNote: string;
  exportTxt: string;
  exportMd: string;
  deleteNote: string;
  deleteTitle: string;
  deleteMsg: string;
  cancel: string;
  confirmDelete: string;
  backup: string;
  restore: string;
  backupDone: string;
  restoreDone: (n: number) => string;
  restoreFail: string;
  language: string;
  toDark: string;
  toLight: string;
  folder: string;
  welcomeTitle: string;
  welcomeContent: string;
  welcomeTags: string[];
}

export const STRINGS: Record<Lang, Strings> = {
  ar: {
    appTitle: 'WaraqahNote - ورقة نوت',
    offline: 'يعمل بدون إنترنت',
    newNote: 'ملاحظة جديدة',
    search: 'بحث في الملاحظات...',
    folders: 'المجلدات',
    all: 'الكل',
    categories: { personal: 'شخصي', work: 'العمل', ideas: 'أفكار', projects: 'مشاريع', important: 'مهم' },
    noNotes: 'لا توجد ملاحظات هنا',
    noNotesHint: 'أنشئ ملاحظة جديدة وابدأ الكتابة',
    noResults: 'لا توجد نتائج',
    noResultsHint: 'جرّب كلمات بحث مختلفة',
    emptyTitle: 'ابدأ ملاحظتك الأولى',
    emptyHint: 'اختر ملاحظة من القائمة أو أنشئ واحدة جديدة',
    untitled: 'بدون عنوان',
    emptyPreview: 'ملاحظة فارغة...',
    titlePlaceholder: 'عنوان الملاحظة...',
    bodyPlaceholder: 'ابدأ بكتابة أفكارك وملاحظاتك هنا بكل حرية...',
    addTag: '+ إضافة وسم',
    removeTag: 'إزالة الوسم',
    publisher: 'الناشر',
    words: 'الكلمات',
    chars: 'الأحرف',
    savedLocally: 'محفوظ على جهازك',
    saving: 'جارٍ الحفظ...',
    saveError: 'تعذّر الحفظ',
    updated: 'آخر تعديل',
    bold: 'عريض (Ctrl+B)',
    italic: 'مائل (Ctrl+I)',
    heading: 'عنوان',
    task: 'مهمة',
    list: 'قائمة',
    link: 'رابط',
    quote: 'اقتباس',
    code: 'كود',
    edit: 'تحرير',
    preview: 'معاينة',
    previewEmpty: 'لا يوجد محتوى للمعاينة',
    pin: 'تثبيت',
    unpin: 'إلغاء التثبيت',
    exportNote: 'تصدير',
    exportTxt: 'ملف نصي (.txt)',
    exportMd: 'ماركداون (.md)',
    deleteNote: 'حذف الملاحظة',
    deleteTitle: 'حذف الملاحظة؟',
    deleteMsg: 'سيتم حذف هذه الملاحظة نهائياً ولا يمكن التراجع عن ذلك.',
    cancel: 'إلغاء',
    confirmDelete: 'حذف',
    backup: 'نسخة احتياطية',
    restore: 'استعادة',
    backupDone: 'تم حفظ النسخة الاحتياطية',
    restoreDone: (n) => `تمت استعادة ${n} ملاحظة`,
    restoreFail: 'الملف غير صالح',
    language: 'اللغة',
    toDark: 'المظهر الداكن',
    toLight: 'المظهر الفاتح',
    folder: 'المجلد',
    welcomeTitle: 'مرحباً بك في WaraqahNote (ورقة نوت)',
    welcomeContent:
      '# أهلاً بك في ورقة نوت 📝\n\nتطبيق ملاحظات سريع لويندوز، يعمل محلياً 100% بدون الحاجة لإنترنت.\n\n### المميزات الرئيسية\n- ⚡ حفظ تلقائي فوري\n- 🔒 خصوصية كاملة: ملاحظاتك تبقى على جهازك\n- 🏷️ مجلدات ووسوم\n- 🔍 بحث لحظي\n- 🌍 واجهة عربية وإنجليزية\n- ✍️ دعم الماركداون وقوائم المهام\n\n### جرّب قائمة المهام\n- [ ] أنشئ ملاحظتك الأولى بزر (+) أو Ctrl+N\n- [ ] اضغط Ctrl+E للمعاينة ثم علّم هذه المهمة\n- [x] ثبّت ورقة نوت',
    welcomeTags: ['مهم', 'يومي'],
  },
  en: {
    appTitle: 'WaraqahNote',
    offline: 'Works offline',
    newNote: 'New note',
    search: 'Search notes...',
    folders: 'Folders',
    all: 'All',
    categories: { personal: 'Personal', work: 'Work', ideas: 'Ideas', projects: 'Projects', important: 'Important' },
    noNotes: 'No notes here',
    noNotesHint: 'Create a new note and start writing',
    noResults: 'No results',
    noResultsHint: 'Try different search words',
    emptyTitle: 'Start your first note',
    emptyHint: 'Pick a note from the list or create a new one',
    untitled: 'Untitled',
    emptyPreview: 'Empty note...',
    titlePlaceholder: 'Note title...',
    bodyPlaceholder: 'Start writing your thoughts and notes here...',
    addTag: '+ Add tag',
    removeTag: 'Remove tag',
    publisher: 'Publisher',
    words: 'Words',
    chars: 'Characters',
    savedLocally: 'Saved on your device',
    saving: 'Saving...',
    saveError: 'Could not save',
    updated: 'Last edited',
    bold: 'Bold (Ctrl+B)',
    italic: 'Italic (Ctrl+I)',
    heading: 'Heading',
    task: 'Task',
    list: 'List',
    link: 'Link',
    quote: 'Quote',
    code: 'Code',
    edit: 'Edit',
    preview: 'Preview',
    previewEmpty: 'Nothing to preview yet',
    pin: 'Pin',
    unpin: 'Unpin',
    exportNote: 'Export',
    exportTxt: 'Text file (.txt)',
    exportMd: 'Markdown (.md)',
    deleteNote: 'Delete note',
    deleteTitle: 'Delete this note?',
    deleteMsg: 'This note will be permanently deleted. This cannot be undone.',
    cancel: 'Cancel',
    confirmDelete: 'Delete',
    backup: 'Backup',
    restore: 'Restore',
    backupDone: 'Backup saved',
    restoreDone: (n) => `${n} ${n === 1 ? 'note' : 'notes'} restored`,
    restoreFail: 'Invalid backup file',
    language: 'Language',
    toDark: 'Dark theme',
    toLight: 'Light theme',
    folder: 'Folder',
    welcomeTitle: 'Welcome to WaraqahNote',
    welcomeContent:
      '# Welcome to WaraqahNote 📝\n\nA fast Windows notes app that works 100% locally, no internet needed.\n\n### Highlights\n- ⚡ Instant autosave\n- 🔒 Private: your notes stay on your device\n- 🏷️ Folders and tags\n- 🔍 Instant search\n- 🌍 Arabic and English interface\n- ✍️ Markdown and to-do lists\n\n### Try the checklist\n- [ ] Create your first note with (+) or Ctrl+N\n- [ ] Press Ctrl+E for preview, then tick this task\n- [x] Install WaraqahNote',
    welcomeTags: ['welcome', 'tips'],
  },
};
