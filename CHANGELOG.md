# Changelog

## Unreleased

## 2.6.0

### Also

- **The whole keyboard**: reach any button with Tab, press it with Space or Enter. Tab stays inside the open window, and closing a window or a menu puts you back where you were.
- Screen readers know the list and the timeline: which subtitle is selected, its number, time and text. ↑ ↓ go from one to the next.
- Fields are easier to see, above all the one you're typing in.
- Tooltips show with the keyboard too, when you stop on an icon.
- **Enhanced accessibility** (Settings › General): bolder outlines and fields, more tooltips, and no single-key shortcuts (S, M, B…), for voice control or to avoid slips.
- Screen readers are told the subtitles' language, so they can read them in the right voice.
- Long jobs no longer talk over your screen reader: it says what's running, and reads the progress when you ask.
- ← → go from one tab to the next in Settings.
- Less motion when your system asks for it.
- Fix: ⌥T no longer jumps to the messages while one is showing.

## 2.5.0

### New

- **Try the demo**: a short film and its subtitles, a few mistakes included, open in one click, from the start screen or the Tools menu. Nothing to prepare.
- A welcome window until your first project, with the film that shows the app around. The name in the top bar opens it again.

### Also

- On a small screen, the Tools menu scrolls instead of running off the bottom.

## 2.4.1

- Fix: while subtitles are created from the audio, the progress no longer stretches over the list and pushes the first subtitles down.

## 2.4.0

### New

- **Subtle Studio**: the app has a new name. Same address, same files, your projects stay.
- **¡Hola!** The app speaks **Spanish**, as well as English and French (Settings › General › App › Language, or your browser's language).

## 2.3.0

### New tools

- **Selections** (top bar, beside Bookmarks): save the selected subtitles under a name (a scene, a character's lines, the ones to check) and select them again in one click. Kept with the project.

### Also

- Links to Subtle show a preview picture in messages and social apps.

## 2.2.0

### New tools

- **Balance lines** (Tools › Text): one line when the text fits, else two, cut where a subtitler would: after a comma, before "and", never after "the". Check quality's fix of long lines and machine translations now cut the same way.
- **Space out subtitles** (Tools › Timing): no overlaps, and a gap before the next subtitle. Only ends move, previewed on the timeline.

### Better tools

- Check quality: **Adjust** opens a problem's own tool on the subtitles that have it, to tune it before applying. **Fix** still does it in one click.

### Also

- While translating, Sync by ear, Sync from two times and Convert frame rate show the lines in the language you're editing.
- Settings › Credits shows the build's commit next to the version, for bug reports.

## 2.1.0

### New tools

- **Sign the subtitles**: your credit lines, after the start, after the last subtitle or over the end credits (found in the film when they roll on black). Several blocks, each with its own look, kept for the next files.
- **Remove colours**, and in Check quality, coloured text is now a problem for Netflix and Prime Video (white text only), fixed in one click.
- **Sync from a reference file**: well-timed subtitles of the same film give the offset, the frame rate, then each subtitle's edges.
- **Align on the dialogue**: each start and end moves to the speech it touches, within the distance you allow, previewed before you apply.
- **Check the translation with AI**: each translation next to its original and its scene note: meaning, left out, consistency.
- **Retranslate the selection with AI**, with an instruction of your own; the subtitles around it are sent as context.
- **Start a translation from a file**: a translation of the same film, lined up on the original by time.
- **Subtitles from a .zip**: one file opens directly, several are offered like an MKV's tracks.

### Better tools

- Shift times, Lengthen short subtitles, Sync from two times, Find and replace, Remove HI tags and Fix punctuation are side panels with a live preview: the film, the list and the selection stay usable.
- Sync by ear laid out the way it's used: the dialogue scrolling past the playhead, a big Here button, the loop, the end checked on the 5th line from the end.
- Convert frame rate: choices as cards you can preview; a 29.97, 30 or 50 fps video offers the conversions to the film inside it.
- Shorten with AI starts like Review with AI: what will be sent and roughly how many tokens, before anything is sent.
- Split cuts the text as far in as the playhead is, after a sentence end or a comma.

### Editing

- **Pro mode** (Settings › General › App): subtitle colours and bold, kept in every format (SRT, VTT, ASS, TTML).
- ⌘A selects every subtitle; ⇧-drag across the timeline selects a run of subtitles, and scrolls near the edges.
- ⌥ is dialogue everywhere: ⌥↑ ↓ go to lines of dialogue, ⇧ to bookmarks, ⌥⇧ to scene notes. ⌥-click on the dialogue waveform makes an empty subtitle on that line (a trial).
- Our own tooltips, larger and quicker, with shortcuts shown as key caps.
- Two sounds, when a long job is done and with each message (Settings › General › App › Play sounds).

### Also

- Settings › Credits: the open source projects Subtle uses, and a link to its source code.
- Phones get a clean "open Subtle on a computer" page.
- Fixes: seeking never goes past the end of the film; speech to text really detects the language; AI prompts name languages in English.
