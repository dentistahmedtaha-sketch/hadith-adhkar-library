# طَلّ · Tall

A Little Drop of Faith. The teaching library of Dr. Ahmed Taha. The name comes from Quran 2:265: «فَإِن لَّمْ يُصِبْهَا وَابِلٞ فَطَلّٞ», if no heavy rain falls, a light rain is enough.

A small offline-ready site with four libraries for students of Arabic and Islamic studies:

- **Short hadith** (`hadith/`): from Sahih al-Bukhari and Sahih Muslim.
- **Adhkar & duas** (`adhkar/`): from the Quran and the Sunnah, each with its grading and source.
- **Companions** (`sahaba/`): short stories of the Sahaba for children, each with its ayah or hadith and source.
- **Names of Allah** (`asma/`): the beautiful names of Allah from the Quran and the Sunnah, each with its meaning, source and an example from daily life.

The home page (`index.html`) links to all four. The site is an installable web app, so it can sit on your desktop or Dock like a program and keeps working without internet once it has been opened.

## بالمصري: إزاي تحط الأيقونة على اللابتوب

لازم الأول الموقع يكون شغال على GitHub Pages (الرابط بيبقى شكله `https://dentistahmedtaha-sketch.github.io/hadith-adhkar-library/`).

**Chrome أو Edge (ويندوز أو ماك):**
1. افتح رابط الموقع.
2. دوس على زرار **Install on this computer** في الصفحة، أو على أيقونة التثبيت اللي في آخر شريط العنوان (شاشة صغيرة عليها سهم).
3. دوس **Install**. هتلاقي أيقونة المكتبة على الديسكتوب وفي قايمة البرامج، وتقدر تثبّتها في الـ Taskbar.

**Safari على الماك:**
1. افتح رابط الموقع.
2. من القايمة اللي فوق: **File → Add to Dock**.
3. دوس **Add**. الأيقونة هتظهر في الـ Dock وفي Applications.

بعد أول مرة تفتحه، بيشتغل من غير نت. ولو حدّثنا المحتوى على GitHub، بيتحدّث لوحده أول ما تفتحه وإنت متصل.

## English: installing the desktop shortcut

The site needs to be live on GitHub Pages first (the address looks like `https://dentistahmedtaha-sketch.github.io/hadith-adhkar-library/`).

**Chrome or Edge (Windows or Mac):** open the site, then press **Install on this computer** on the home page, or the install icon at the right end of the address bar, then **Install**. The library gets its own desktop icon and Start menu or Launchpad entry.

**Safari on a Mac:** open the site, choose **File → Add to Dock**, then **Add**.

After the first visit it works offline. When the files here change, it picks up the new version the next time it opens online.

## Language button

Every page has a small **العربية / English** button (top corner, and in the top bar of an item page). In Arabic it turns the page right to left and shows the whole library in Arabic: the page's own words, and the content too. The hadith, ayat and adhkar always appear in their original Arabic wording from the source, never translated back. Titles, notes, explanations, the companions' stories, the meanings of the names, sources and grades have their own Arabic versions, written from the English and marked «في انتظار مراجعة د. أحمد طه» until Dr. Ahmed Taha has reviewed them. In English everything stays exactly as before. Share pictures follow the chosen language. The choice is remembered. The interface script is the block between `<!-- tall-lang:start -->` and `<!-- tall-lang:end -->` in each page; the Arabic content sits in each library's own script (`XA`, `DA`, `SA`, `AA`).

## Design: colours, motion and the day card

Each library has its own colour and icon: hadith deep green (a book), adhkar sky blue (prayer beads), companions olive (a palm tree), names of Allah gold (a lantern). The home page cards, each library's pages and its share pictures all use them. `app.js` holds the colours (`THEME`) and icons (`ICON`); only colours and decoration change, never the text.

The home page has a dew drop that falls from a leaf (tap it for a ripple), a sky that follows the visitor's time of day, and a "Hadith of the day / Dhikr of the day" card. Cards come in softly as you scroll, and a reading page's parts appear one after another. All motion stops when the device asks for reduced motion.

The day card reads `today.json`, which is built from the two library pages so every text is exactly what the library shows. After changing hadith or adhkar content, rebuild it with `node extract_day.js . today.json` (the script is kept with the project's working files) and raise `VERSION` in `sw.js`.

## What's in the repo

| Path | What it is |
| --- | --- |
| `index.html` | Home page linking to both libraries |
| `hadith/index.html` | The hadith library |
| `adhkar/index.html` | The adhkar and duas library |
| `sahaba/index.html` | The companions library |
| `asma/index.html` | The names of Allah library |
| `manifest.webmanifest` | App name, colors and icons for installing |
| `sw.js` | Service worker that keeps the pages and fonts for offline use |
| `app.js` | Registers the service worker, shows the install button, adds a Home button, and gives each library its colour, icon and motion |
| `today.json` | The hadith and dhikr for the home page's day card, built from the library pages |
| `icons/` | App icons: the 8-pointed zellige star in terracotta, cream and gold |

## Turning on GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save. On a free GitHub plan the repository must be public for Pages to work.

## Updating

To change content, edit `hadith/index.html` or `adhkar/index.html`. When you do, also raise `VERSION` in `sw.js` (for example `maktaba-v2`) so installed copies refresh their offline cache.
