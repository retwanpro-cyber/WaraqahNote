# WaraqahNote 1.1.0 — Store update notes / ملاحظات تحديث المتجر

## What's new (English, paste into Store "What's new")
- Full Arabic and English interface with instant language switch (RTL/LTR handled automatically)
- Redesigned look: new app icon, custom icon set, refreshed light and dark themes
- Markdown preview with clickable task checkboxes (Ctrl+E)
- Smart lists: pressing Enter continues bullet, numbered and task lists
- Export a note as .txt or .md; backup and restore all notes as one file
- Delete confirmation, saved language/theme, better search (Ctrl+F)
- Stronger security (sandboxed window, no Node.js access in the UI)

## الجديد (عربي)
- واجهة كاملة بالعربية والإنجليزية مع تبديل فوري للغة
- تصميم جديد: أيقونة جديدة ومجموعة أيقونات مخصصة ومظهر فاتح وداكن محسّن
- معاينة الماركداون مع مربعات مهام قابلة للنقر (Ctrl+E)
- إكمال القوائم تلقائياً عند الضغط على Enter
- تصدير الملاحظة بصيغة txt أو md، ونسخ احتياطي واستعادة لكل الملاحظات
- تأكيد قبل الحذف، وحفظ اللغة والمظهر، وبحث أفضل (Ctrl+F)
- أمان أقوى للتطبيق

## Before submitting
1. `npm install && npm run build` then `npm run electron:dev` — click through every screen in AR and EN, light and dark.
2. Push to GitHub; the workflow produces the .appx artifact (version 1.1.0.0, higher than 1.0.0.0).
3. In Partner Center: new submission -> upload the .appx -> add Arabic (ar-SA) listing text and new screenshots.
4. Existing notes are kept: same storage key, old Arabic folder names are migrated automatically.
