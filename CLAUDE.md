# CLAUDE.md — wytyczne projektu

## Czym jest ten projekt
Premium, wysoko-konwertujący landing page (DTC) dla produktu **Elektroniczna gra
Kółko i Krzyżyk**, zbudowany jako sekcje **Shopify Online Store 2.0** (Liquid + Tailwind).
Cel nadrzędny: **maksymalizacja współczynnika konwersji** przy zachowaniu Apple-level UX.

## Architektura
- `sections/ttt-*.liquid` — niezależne, edytowalne sekcje OS 2.0 (każda z `{% schema %}` + presets).
- `snippets/ttt-assets.liquid` — idempotentne ładowanie CSS/JS/Tailwind (flaga `window.__tttAssets`).
- `snippets/ttt-cta.liquid` — uniwersalny przycisk; na szablonie produktu renderuje natywny add-to-cart.
- `snippets/ttt-seo.liquid` — JSON-LD Product (dane z produktu lub fallback z ustawień).
- `assets/ttt.css` — design system: tokeny w `:root`, dark mode przez `prefers-color-scheme`.
- `assets/ttt.js` — vanilla JS: scroll reveal, sticky CTA, smooth scroll; re-init na `shopify:section:load`.
- `templates/*.kolko-i-krzyzyk.json` — gotowe układy (product + page).

## Konwencje
- Prefiks `ttt-` dla WSZYSTKICH plików, klas CSS i id — izolacja od motywu klienta.
- Kolory WYŁĄCZNIE przez zmienne CSS (`var(--ttt-*)`) — dark mode w jednym miejscu.
- Layout/odstępy: klasy `.ttt-*` z `ttt.css` (działają nawet bez Tailwind CDN). Tailwind = warstwa kosmetyczna.
- Każda nowa sekcja MUSI: renderować `{% render 'ttt-assets' %}`, mieć `presets` (dodawalna w edytorze),
  używać `.ttt-reveal` dla animacji wejścia, i być w pełni edytowalna (text/blocks).
- Treści po polsku, ton: ciepły, rodzinny, premium — bez krzykliwego „SALE!!!".

## CRO / zasady
- Jedno dominujące CTA na ekran; cena widoczna stale (sticky na mobile).
- Obiekcje zbijane wprost (np. „baterie nie w zestawie" w FAQ i specyfikacji — buduje zaufanie).
- Dowód społeczny rozłożony po stronie, nie skupiony w jednym miejscu.

## Czego nie robić
- Nie nadpisywać `layout/theme.liquid` ani globalnych plików motywu.
- Nie wstawiać fałszywych liczb jako twardo zakodowanych „faktów" — to placeholdery do podmiany.
- Nie ładować Tailwind CDN wielokrotnie (chroni flaga w `ttt-assets`).
