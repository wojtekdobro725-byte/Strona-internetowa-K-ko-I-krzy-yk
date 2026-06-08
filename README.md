# Kółko i Krzyżyk — Premium DTC Landing Page (Shopify OS 2.0)

High-converting, mobilny landing page dla produktu **Elektroniczna gra Kółko i Krzyżyk**.
Zbudowany jako zestaw edytowalnych sekcji **Shopify Online Store 2.0** (Liquid + TailwindCSS),
z natywnym koszykiem/checkoutem Shopify, dark mode, animacjami, SEO i structured data.

---

## Co jest w środku

```
sections/      14 sekcji OS 2.0 (hero, problem, korzyści, FAQ, sticky CTA, …)
snippets/      ttt-assets (zasoby), ttt-cta (przycisk + add-to-cart), ttt-seo (JSON-LD)
assets/        ttt.css (design system + dark mode), ttt.js (animacje, sticky)
templates/     product.kolko-i-krzyzyk.json + page.kolko-i-krzyzyk.json (gotowe układy)
tailwind.config.js   ścieżka produkcyjnej kompilacji Tailwind (opcjonalna)
```

Wszystkie pliki mają prefiks `ttt-`, więc bezpiecznie współistnieją z Twoim motywem.

---

## Instalacja (5 minut)

### Wariant A — Shopify CLI (zalecany)
```bash
shopify theme dev        # podgląd lokalny
# skopiuj zawartość sections/ snippets/ assets/ templates/ do swojego motywu
shopify theme push
```

### Wariant B — przez panel Shopify (bez CLI)
1. **Online Store → Themes → … → Edit code**.
2. Wgraj pliki do odpowiadających folderów (`sections`, `snippets`, `assets`, `templates`).
3. Przypisz produkt/stronę do nowego szablonu:
   - **Produkt** „Kółko i Krzyżyk" → w prawym panelu *Theme template* → wybierz **kolko-i-krzyzyk**.
   - albo utwórz **Page** i przypisz szablon **kolko-i-krzyzyk**.
4. Otwórz **Customize** → wszystkie sekcje są edytowalne w Theme Editor.

> **Polecane: szablon produktu.** Wtedy przyciski „Kup teraz" działają jako natywny
> *add-to-cart* (cena, wariant i checkout pobierane automatycznie ze Sklepu).
> Na szablonie *page* przyciski używają linku z ustawień sekcji (pole „Link CTA").

---

## Podłączenie Twojego sklepu

- **Adres sklepu:** podaj swój `xxx.myshopify.com` — używany jest do checkoutu Shopify (działa automatycznie po wgraniu do motywu).
- **Produkt:** użyj szablonu produktu → CTA i cena spinają się same.
- **Fallback (szablon page):** w polach „Link CTA" wstaw URL produktu lub permalink koszyka
  `/cart/{VARIANT_ID}:1`.
- Placeholdery (nazwa marki, cena, oceny, zdjęcia) podmienisz w **Theme Editor** — bez ruszania kodu.

---

## Co podmienić przed startem (placeholdery)

| Element | Gdzie |
|---|---|
| Nazwa marki / logo | Hero → „Nazwa marki" |
| Zdjęcia produktu | Hero / Rozwiązanie → „Zdjęcie produktu" (lub media produktu) |
| Cena / cena przed | automatycznie z produktu; fallback w Sticky CTA |
| Oceny i liczba recenzji | Hero, Opinie |
| Treści recenzji | Opinie (bloki) — dostosuj do realnych opinii |
| Link CTA (dla page) | Hero / Final CTA / Gift / Sticky |

> ⚠️ Recenzje w presetach są przykładowe. Aby były zgodne z prawem i wiarygodne,
> zastąp je **prawdziwymi** opiniami klientów (lub zintegruj appkę recenzji).

---

## SEO — ustaw w panelu (gotowe teksty)

Structured Data (Product + FAQ JSON-LD) generuje się automatycznie z sekcji.
Meta title/description i Open Graph ustaw w Shopify: **produkt/strona → Search engine listing → Edit**.

**SEO title (≤60 zn.):**
> Elektroniczna gra Kółko i Krzyżyk – logiczna gra Montessori

**Meta description (≤155 zn.):**
> Rozwijaj logikę dziecka bez ekranu. Przenośna elektroniczna gra Kółko i Krzyżyk od 3 lat. Wysyłka 24h, zwrot 30 dni. Idealny prezent!

**Open Graph** (Online Store → Preferences → social sharing image, lub obraz produktu) —
ustaw atrakcyjne zdjęcie produktu 1200×630.

---

## Dark mode, dostępność, wydajność

- **Dark mode:** automatyczny wg ustawień systemu (`prefers-color-scheme`), sterowany zmiennymi CSS.
- **Dostępność:** semantyczny HTML, `<details>` w FAQ (działa bez JS), focus states, kontrast AA, `prefers-reduced-motion`.
- **Wydajność:** hero `fetchpriority=high`, reszta obrazów `loading=lazy`, lekki vanilla JS, animacje tylko na `transform/opacity`.

---

## Produkcyjna kompilacja Tailwind (opcjonalnie)

Domyślnie używamy Tailwind Play CDN dla wygody edycji. Do produkcji skompiluj statyczny CSS —
instrukcja w `tailwind.config.js`. Następnie w `snippets/ttt-assets.liquid` podmień wstrzykiwanie
CDN na `{{ 'ttt.tailwind.css' | asset_url | stylesheet_tag }}`.

---

## Kolejność sekcji (sprawdzona pod konwersję)

Hero → Pas zaufania → Problem → Rozwiązanie → Korzyści → Jak działa →
Porównanie → Opinie → Prezent → Specyfikacja → FAQ → Gwarancja → Final CTA → Sticky CTA

Możesz dowolnie zmieniać kolejność i ukrywać sekcje w Theme Editor.
