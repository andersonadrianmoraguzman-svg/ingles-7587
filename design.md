# Inglés en Ruta — visual system
Use the attached image for its overall rhythm: a restrained centered forest-green hero, lime primary action, light secondary action, warm off-white editorial sections and dark green accents. All content and art direction are original to this course.

- Forest #0a221b, deep pine #071b14, lime #d1fa63, bone #f7f7ef, ink #14251c. Warm gallery panels and photographic freight snapshots counterbalance the dark hero. Use subtle topographic lines and two soft green glows.
- Manrope, fallback to system sans. Display 64/1.05 at desktop, 44 on compact screens; normal tracking tightened. Body 15–17px; caps labels 10–12px with wider spacing.
- Desktop 1152px content cap and 24px gutters. Centered hero, three feature markers, then responsive three/two/one card gallery. Buttons use a 10px radius. Cards feature 3:1 photo crops, small labeled status badges, concise copy and a single action.
- Web package only. The homepage (`pages/index.tsx`) holds the course list, phrasebook, progress and accessible lesson panel (`components/lesson-panel.tsx`). All lesson content lives in `lib/course.ts`; CSS in `styles.css`. No application API or database tables: progress is stored per browser. Learners can listen, repeat, review translations, complete short quizzes and resume their route.

## General beginner English revision
The home course now covers everyday English from scratch. Replace freight photo cards with large typographic vocabulary tiles in soft editorial greens and neutrals. Keep the forest/lime palette and layouts from the original reference. Each lesson starts with a short rule in Spanish, then narrated contextual examples with usage notes, then three practice questions. A new storage key keeps earlier course completion distinct.

## Expanded curriculum
Seven additional lesson tiles cover animals, colors, fruits, food, and present, past and future. The Vocabulary navigation anchor opens a bilingual library with category filters, incremental results and voice playback for vocabulary where the browser has an English voice. A scrollable semantic table compares the three verb forms without changing course progress storage.

## Translator
A forest/lime bilingual scratchpad follows the vocabulary section. Two side-by-side text areas stack on mobile. Controls swap languages, copy the result, and clear the text. A lazily loaded web worker runs public quantized translation models locally, with download and translation status. No route, secrets, quotas, or database are added.
