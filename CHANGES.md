# PopcornHUB v2.2

## New in v2.2 (speed + friendliness; no visual or behaviour redesign)
- **Home loads faster**: the four Home rows (Trending Today / This Week, Popular Movies, Popular TV) are
  requested at the same time instead of one after another. The last successful answer is remembered
  (localStorage, 12 h), so a returning visitor sees the rows and hero immediately while fresh data loads
  in the background. The hero is only rebuilt if the top 5 changed.
- **Try again button** when a Home row cannot be loaded (before, it was only a message).
- **Service worker**: app files are served from the saved copy at once and refreshed in the background
  (stale-while-revalidate). The page itself still goes network-first, but falls back to the saved copy after
  3.5 s on a very slow connection. Old caches are still removed when the version changes.
- **Hero**: side thumbnails use small (w185) images, the next backdrop is pre-loaded, and the rotation
  pauses while the tab is hidden.
- **Cards**: a row/grid is inserted into the page in one step instead of card by card.
- **Smaller images** (same file names/formats): platform logos 512 px -> 192 px, header logo 828 px -> 480 px,
  icon.png 512 px -> 256 px. Manifest/PWA icons were not touched.
- `preconnect` to api.themoviedb.org and cdnjs, page description, and a noscript message.
- Player, embed servers, ad-blocker guide, keyboard navigation, watchlist and history logic: untouched.

# PopcornHUB v2.1

## New in v2.1
- **Watchlist button icon**: while the WATCHLIST button is hot (hovered or selected, desktop / TV mode),
  its icon (the check of a saved title, or the plus) turns black like the text. It returns to its colour
  when the button is no longer hot. Phones are unchanged. (There is no Watchlist button on the player
  page, so this applies to the home hero and the detail page.)
- **Page fade**: switching between Home, Movies, TV Series, Catalogs and Watchlist now fades (the new page
  fades in while a see-through copy of the old page fades out in place), however you switch (top bar,
  bottom bar, drawer, keyboard, back). The nav buttons themselves are unchanged and the switch is still
  instant behind the scenes (history, highlights and loading are untouched). Detail, player and search
  pages keep their normal behaviour. Motion levels: full = cross-fade, lite = fade-in only, off = no fade
  (also when the device asks for reduced motion).

# PopcornHUB v2.0

## New in v2.0
- **WATCH NOW / WATCHLIST pair** (home hero and detail page), desktop and TV mode (screens 768px and
  wider): one button of the pair is "hot" (primary colour, scaled up): the one under the mouse or
  selected with the keyboard / remote, otherwise WATCH NOW (it looks hovered by default). The other one
  is gray (a saved WATCHLIST keeps its secondary look until it becomes hot). Both shrink a little while
  pressed. WATCH NOW has a ring when selected with the keyboard (its colour cannot change).
  The earlier TV-mode-only rule (gray WATCH NOW at rest) was replaced by this one.
- Phones (narrower than 768px): unchanged.
- Version numbering: after 1.9 the next version is 2.0 (instead of 1.10).

# PopcornHUB v1.9

## New in v1.9
- **Home page**: a soft linear shadow hangs under the sticky top bar (dark at the top, invisible at the
  bottom). It only shows while the Home page is showing, so it never darkens the sticky title bars of the
  other pages, and it sits behind the bar's own menus.
- **Player page lists**: the Season list gets a left/right shadow and the Episode list a top/bottom
  shadow. A side only shows while there is more to scroll in that direction; nothing shows when the list
  does not scroll. The shadows ignore the pointer (clicks and drags go through), and they update by
  themselves when seasons/episodes load or the window is resized.
- **TV mode only**: PLAY NOW (home and detail page) wears the WATCHLIST button's colours and turns
  primary, still scaling, when it is hovered or selected. WATCHLIST is unchanged.
- The Ad blocker window was not changed.

# PopcornHUB v1.8

## New in v1.8
- **Sticky title bars** (Movies, TV Series, Catalogs, Watchlist, platform catalogs, search): a soft linear
  shadow hangs below them (dark at the top, invisible at the bottom). It never blocks clicks.
- **Detail page on landscape phones**: the poster now has an explicit width and height (2:3) and the first
  grid column has exactly that width. Before, the layout relied on aspect-ratio + an "auto" column, which
  Safari on iPhone resolves differently (wide empty gap between the poster and the details, details pushed
  to the corner). The compact layout also applies to wide-but-short phones (e.g. iPhone 14/15 Pro Max,
  Android phones at 900px+), which used to get the desktop layout with a huge poster.
- **Install help for Firefox (Android)**: step 2 is now "Tap Add to Home screen" (with a tip that some
  versions show "Install" instead).

# PopcornHUB v1.7

## New in v1.7
- **Watchlist selection bar**
  - Desktop: sits right after the Export / Import buttons (same row).
  - Phones: a secondary-colour bar inside the "My Watchlist" sticky heading, so it stays visible while
    scrolling: [X] "N Selected" ......... [trash].
  - If you unselect everything while it is open, the mode stays on: the text becomes "Select items to
    Remove" and the trash icon is hidden until something is selected again. X / Cancel / Esc leave the mode.
  - The confirmation window now says "item(s)" instead of "title(s)".
- **TV mode**: the "Keyboard shortcuts" link (and its divider) in the footer is hidden; it comes back when
  TV mode is turned off.
- **Player page**: the Continue bar now sits in its own parent strip that hangs from the sticky bar (it
  sticks with it): a linear "shadow" gradient (dark on top, invisible at the bottom) with the Continue
  bar centered on it. The strip fades and hides together with the Continue bar.

# PopcornHUB v1.6

## New in v1.6
- **Home hero**: the "TRENDING NOW" badge now has exactly the look of the Rating badge on the detail
  page (dark background, primary text and border).
- **Player page**: the Continue bar sits below "See more details" and "Prev. | Next", centered. Its own
  look is unchanged. (The logic that decides when it appears or disappears was not touched.)
- **Install App**: when the app is already installed the button stays dimmed ("Installed") and is no
  longer clickable or hoverable, so no window opens.
- **Watchlist mass selection**: press and hold a card (or press S on it) to start. The trash icons become
  boxes (checked = secondary colour). The bar at the right of Export / Import shows "N selected",
  Select all, a delete button and Cancel. Delete asks for confirmation in the same window used for a
  single removal. Tap / Enter / Space toggles a card; Delete removes; Esc cancels. The mode ends when
  nothing is left selected, when you leave the page, or when a filter hides every selected title.

# PopcornHUB v1.5

## New in v1.5
- **Footer**: "Keyboard shortcuts | TV mode" are hidden on phones (the version text stays).
- **Install App**: one click opens the browser's own install confirmation (Chrome, Edge, Samsung
  Internet, Opera ...). No question about which browser. If the browser cannot show it, a short
  instruction window appears with steps for that browser (iPhone/iPad, Android Firefox / Samsung /
  other, desktop Chrome/Edge, Safari on Mac, desktop Firefox, in-app browsers). It uses the same
  look as the other windows. When the app is already installed the button is dimmed ("Installed")
  and shows a short "Already installed" note.
- **Install button** has the same look and hover animation as the Ad blocker button.
- The Ad blocker button / window were not changed.

# PopcornHUB v1.4

## New in v1.4
- **Smooth movement**: the page scrolls smoothly to the selected item. The motion level is picked
  automatically (`<html data-motion>`: full / lite / off): lite = no smooth scrolling (TV browsers, weak
  devices, or when scrolling turns out choppy), off = no animations ("reduce motion" setting).
  Force it with `?motion=full|lite|off`.
- **Back**: Esc / Backspace go back on the detail and player pages (ignored while typing or when a
  window/menu is open).
- **Shortcuts**: `/` search, `Home` top of page, `B` add/remove Watchlist (selected card, or the open
  detail page), `?` help window (also in the footer: "Keyboard shortcuts").
- **Full title**: a small label shows the whole title of a card selected with the keyboard.
- **Older browsers**: the keyboard highlight no longer needs `:focus-visible`. app.js marks the selected
  item with `data-kbd-focus` (+ `data-kbd-ring`); focus-mirror.css and focus-triggers.js are generated.
- **TV mode** (bigger text, thicker highlight): footer button / help window, `?tv=1` / `?tv=0`, or
  automatic in known TV browsers.
- **Detail page**: "Official Trailer" and "Cast" headings use the same green-bar style as
  "You Might Also Like".
- **Mobile player**: the sticky title/actions bar no longer overlaps the bottom of the player.
- **Search box**: when it is empty the selection passes through with Left/Right; once you type,
  Left/Right edit the text (and leave the box only at the very start/end of the text).

# PopcornHUB v1.3

## New in v1.3
- **Keyboard navigation by GROUPS** (see KBD_GROUPS in app.js). Arrow keys move freely inside the
  current group; only at the edge of a group do Up/Down go to the previous/next group. Left/Right never
  leave a group. Silent stops (top bar, promo banner, player, trailer, cast) have no highlight.
  Each group remembers the last selected item. Groups per page:
  - Home: top bar > hero (WATCH NOW, WATCHLIST, side carousel; dots skipped) > promo banner > rows
  - Movies / TV / Catalogs / Watchlist: top bar > title bar (back button) > cards > SEE MORE
  - Detail: top bar > back > PLAY NOW + WATCHLIST > trailer > cast
  - Player: top bar > player > See more details + Prev./Next > servers > seasons > episodes >
    You might also like > SEE MORE
- **Detail page**: no more Show/Hide cast. The cast ("Cast", small landscape cards) loads automatically
  under the Official Trailer.
- **PLAY NOW / WATCHLIST** (home hero and detail page): hover/selection now scales the button up
  instead of changing its colour.
- **Player**: new "Prev. | Next" (secondary colour, gray divider). The hover/selection backdrop on
  "See more details", "Prev." and "Next" is gray, chamfered and a bit smaller (mouse hover too).
- Fix: a selected (lifted) card no longer makes the arrow keys jump to the card beside it.

# PopcornHUB v1.2

## New in v1.2
- **Top navigation tabs**: no outline/ring when selected. The icon (only the icon) grows a little on
  hover/keyboard selection; the text size stays the same.
- **Bottom nav Home**: highlights like Search/Menu/Top (text turns white) instead of a ring.
- **Top bar selection**: reaching the top with the arrow keys first selects the bar itself, silently
  (no highlight, no animation). Left/Right then light up a button (first press = the current page's
  tab), Down returns to where you came from. The very first arrow press on a page never lands there.
- **Detail page**: "Show cast"/"Hide cast" is now a text button under the overview (secondary colour
  when open). The cast list ("Cast") sits under PLAY NOW / WATCHLIST with small landscape cards
  (photo left, name + character right). PLAY NOW highlights in the secondary colour.
- **Player page** ("See more details", "Next") and the "Show cast" button: keyboard selection shows a
  gray, lightly chamfered backdrop behind the text instead of an outline.

# PopcornHUB v1.1

## New in v1.1
- **Recent searches** list closes by itself when the keyboard selection leaves the search box / list.
- **Carousel**: the dots are skipped by arrow keys. Landing on a side thumbnail switches the hero
  image right away (no Enter needed).
- **Top navigation** (Home, Movies, TV Series, Catalogs, Watchlist): landing on a tab opens that page
  after a short 0.3 s pause, so quickly passing over tabs does not load them. Scanning tabs uses a
  single Back-history entry. Mouse clicks and Enter work as before.
- **Player page**: "See more details" and "Next" now show a clear primary-colour ring when selected.
- **Detail page**: new CAST button -> "Cast & Characters" section (top 18 actors, photo, name, character;
  TV shows list characters across all seasons). Loaded from TMDB only when pressed.

# PopcornHUB v1.0

First numbered version (built on the earlier "v57" cleanup). Untouched on purpose: the player,
the embed servers and the ad-blocker guide.

## New in v1.0
- **Version label**: "PopcornHUB v1.0 © 2026. Free streaming platform." in a footer at the end of
  every page and in the mobile drawer. Version number comes from `APP_VERSION` in app.js.
- **Arrow-key navigation**: Up/Down/Left/Right move to the nearest item in that direction, Enter
  selects. Tab still works. Left/Right stay with the caret while typing; <select> keeps its own
  arrow behaviour. Modals and the open mobile drawer keep arrows inside themselves.
  Hero thumbnails and platform cards are now keyboard-reachable too.
- **Focus look (no outlines)**: a focused item shows its own hover design (cards lift + green border
  + glow, buttons change colour). Items with no hover design (e.g. the logo) and the current
  page's nav button get a primary-colour box-shadow ring (`--kbd-ring` in styles.css).

## Carried over from the cleanup
- Optional TMDB proxy (`TMDB_PROXY_URL`, worker/tmdb-proxy.js), compiled Tailwind, poster srcset,
  search cancel, recent searches, watchlist export/import, service worker/manifest fixes,
  reduced-motion support.

## Build step (only when you change styles.css or add new Tailwind classes)
    npm install        # once
    npm run build:css  # rebuilds tailwind.css AND focus-mirror.css (generated, don't edit by hand)

## Bumping the version (e.g. 1.2)
Change it in 3 places: `APP_VERSION` in app.js, `APP_VERSION` in service-worker.js, and the three
`?v=` numbers in index.html.
