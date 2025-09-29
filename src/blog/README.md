# 📝 Poradnik Tworzenia Postów Blogowych - Garage Rider

## 🎯 Przegląd systemu blogowego

System blogowy Garage Rider obsługuje posty w formacie Markdown z funkcjami multimedialnymi, kategoryzacją i wyszukiwaniem. Wszystkie posty znajdują się w folderze `src/blog/posts/`.

## 📁 Struktura systemu

```
src/blog/
├── posts/                    # Wszystkie posty blogowe (.md)
├── utils/
│   ├── blogLoader.js        # Ładowanie i wyszukiwanie postów
│   └── markdownParser.js    # Parser Markdown z multimediami
└── components/
    ├── BlogCard.js          # Karta postu na liście
    └── MediaComponents.js   # Komponenty multimedialne
```

## 🚀 Jak utworzyć nowy post

### Krok 1: Utwórz plik
W folderze `src/blog/posts/` utwórz nowy plik `.md` o nazwie:
- Format: `slug-postu.md` (bez polskich znaków, małe litery, myślniki)
- Przykład: `custom-chopper-2024.md`, `tuning-harley-poradnik.md`

### Krok 2: Dodaj frontmatter (metadane)
Na początku pliku umieść metadane w formacie YAML:

```yaml
---
title: "Tytuł Postu - Widoczny w Nagłówku"
slug: "url-slug-dla-postu"
excerpt: "Krótki opis postu (1-2 zdania) wyświetlany na karcie blogowej i w meta description"
category: "Custom Build"
date: "2024-09-29"
readTime: "8 min czytania"
featured: false
image: "/assets/images/blog-placeholder.svg"
author: "Garage Rider"
tags: "harley, custom, tuning, vintage"
---
```

### Krok 3: Napisz treść w Markdown

```markdown
# Główny Tytuł Postu

Wprowadzenie do postu - pierwszy akapit który zachęci czytelnika do dalszego czytania.

![Główne zdjęcie](/assets/images/blog/twoje-zdjecie.jpg)

## Pierwszy rozdział

Treść pierwszej sekcji z opisem, analizą lub instrukcjami.

### Podrozdział (opcjonalnie)

Bardziej szczegółowe informacje.

## Drugi rozdział

Kolejna sekcja postu...

## Podsumowanie

Wnioski i zakończenie postu.
```

## 📋 Dostępne kategorie

- **"Custom Build"** - Projekty przebudowy motocykli
- **"Poradnik"** - Instrukcje i porady techniczne  
- **"Historia"** - Historia marek, modeli, wydarzenia
- **"Tuning"** - Modyfikacje wydajności
- **"Lifestyle"** - Kultura motocyklowa, wydarzenia

## 🏷️ System tagów

Używaj tagów oddzielonych przecinkami:
```yaml
tags: "harley, sportster, restauracja, vintage, klasyk, custom, tuning"
```

Popularne tagi:
- Marki: `harley`, `indian`, `triumph`, `honda`
- Typy: `chopper`, `bobber`, `cafe-racer`, `touring`
- Technika: `silnik`, `lakiernictwo`, `elektrika`, `zawieszenie`
- Style: `vintage`, `custom`, `amerykański`, `retro`

## 🖼️ Komponenty multimedialne

### Pojedyncze zdjęcie
```markdown
![Opis zdjęcia](/assets/images/blog/nazwa-zdjecia.jpg)
```

### Galeria zdjęć
```markdown
<div class="image-gallery">
  <img src="/assets/images/blog/zdjecie1.jpg" alt="Opis pierwszego zdjęcia" />
  <img src="/assets/images/blog/zdjecie2.jpg" alt="Opis drugiego zdjęcia" />
  <img src="/assets/images/blog/zdjecie3.jpg" alt="Opis trzeciego zdjęcia" />
  <img src="/assets/images/blog/zdjecie4.jpg" alt="Opis czwartego zdjęcia" />
</div>
```

### Porównanie przed/po
```markdown
<div class="before-after">
  <img src="/assets/images/blog/motocykl-przed.jpg" alt="Motocykl przed restauracją" />
  <img src="/assets/images/blog/motocykl-po.jpg" alt="Motocykl po restauracji" />
</div>
```

### Video z podpisem
```markdown
<div class="video-container">
  <video controls poster="/assets/images/blog/video-poster.jpg">
    <source src="/assets/videos/blog/praca-silnika.mp4" type="video/mp4">
    Twoja przeglądarka nie obsługuje video HTML5.
  </video>
  <p class="media-caption">Praca silnika po tuningu - charakterystyczny dźwięk V-Twin</p>
</div>
```

### Audio (np. dźwięk silnika)
```markdown
<div class="audio-container">
  <audio controls>
    <source src="/assets/audio/blog/dzwiek-harley.mp3" type="audio/mpeg">
    <source src="/assets/audio/blog/dzwiek-harley.ogg" type="audio/ogg">
    Twoja przeglądarka nie obsługuje audio HTML5.
  </audio>
  <p class="media-caption">Charakterystyczny dźwięk Harley'a po modyfikacji wydechu</p>
</div>
```

## 📝 Szablon nowego postu

```markdown
---
title: "Nazwa Projektu - Krótki Opis"
slug: "url-friendly-nazwa"
excerpt: "Zachęcający opis w 1-2 zdaniach. Co czytelnik znajdzie w tym poście?"
category: "Custom Build"
date: "2024-09-29"
readTime: "10 min czytania"
featured: false
image: "/assets/images/blog-placeholder.svg"
author: "Garage Rider"
tags: "marka, model, typ-pracy, styl"
---

# Tytuł Projektu - Szczegółowy Opis

Wprowadzenie - dlaczego ten projekt jest interesujący? Co było wyzwaniem? Jakie efekty osiągnięto?

![Główne zdjęcie projektu](/assets/images/blog/projekt-main.jpg)

## Stan początkowy

Opis motocykla przed rozpoczęciem prac:
- Marka i model
- Rok produkcji
- Stan techniczny
- Główne problemy

<div class="before-after">
  <img src="/assets/images/blog/przed-praca.jpg" alt="Stan przed rozpoczęciem prac" />
  <img src="/assets/images/blog/po-pracy.jpg" alt="Efekt końcowy" />
</div>

## Plan przebudowy

Lista planowanych modyfikacji:
1. Element pierwszy
2. Element drugi
3. Element trzeci

## Proces realizacji

### Demontaż i ocena

Szczegółowy opis pierwszego etapu prac...

![Proces demontażu](/assets/images/blog/demontaz.jpg)

### Prace nad silnikiem

Opis prac nad jednostką napędową...

### Lakiernictwo i wykończenie

Opis prac estetycznych...

<div class="image-gallery">
  <img src="/assets/images/blog/lakiernictwo-1.jpg" alt="Przygotowanie powierzchni" />
  <img src="/assets/images/blog/lakiernictwo-2.jpg" alt="Aplikacja podstawy" />
  <img src="/assets/images/blog/lakiernictwo-3.jpg" alt="Lakier nawierzchniowy" />
  <img src="/assets/images/blog/lakiernictwo-4.jpg" alt="Efekt końcowy" />
</div>

## Efekt końcowy

Opis ukończonego projektu, osiągnięte cele, wnioski.

## Specyfikacja techniczna

- **Silnik**: Szczegóły
- **Moc**: XXX KM
- **Zawieszenie**: Typ i marka
- **Hamulce**: Specyfikacja
- **Felgi**: Rozmiar i typ
- **Opony**: Rozmiar i marka

## Koszty projektu

Orientacyjne koszty (opcjonalnie):
- Części: XXX zł
- Robocizna: XXX zł
- Lakiernictwo: XXX zł
- **Łącznie**: XXX zł

## Wnioski i porady

Co się sprawdziło, czego należy unikać, porady dla innych budowniczych.

---

*Masz pytania o ten projekt? Skontaktuj się przez [formularz kontaktowy](/contact) lub znajdź nas na social mediach.*
```

## 🔧 Wskazówki techniczne

### Nazewnictwo plików
- **Slug**: Używaj tylko małych liter, cyfr i myślników
- **Zdjęcia**: Format `projekt-nazwa-typ.jpg`
- **Video**: Format `projekt-nazwa.mp4`

### Optymalizacja zdjęć
- **Rozdzielczość**: Max 1920x1080px dla głównych zdjęć
- **Format**: JPG dla zdjęć, PNG dla grafik z transparentnym tłem
- **Kompresja**: Balansuj jakość i rozmiar pliku
- **Alt text**: Zawsze dodawaj opisowy alt text

### SEO i czytelność
- **Tytuł**: 50-60 znaków
- **Excerpt**: 120-160 znaków
- **Nagłówki**: Używaj hierarchii H1 > H2 > H3
- **Długość**: Optimum 800-2000 słów

## 📈 System automatyczny

Po utworzeniu pliku `.md`:
1. **Automatyczne wykrywanie** - System automatycznie wykryje nowy post
2. **Generowanie listy** - Post pojawi się na stronie `/blog`
3. **Routing** - Będzie dostępny pod adresem `/blog/slug-postu`
4. **Wyszukiwanie** - Będzie indeksowany w wyszukiwarce
5. **Kategorie** - Pojawi się w odpowiedniej kategorii

## ❗ Najczęstsze błędy

1. **Błędny frontmatter** - Sprawdź składnię YAML
2. **Brakujący slug** - Musi być unikalny
3. **Złe ścieżki zdjęć** - Sprawdź czy pliki istnieją
4. **Niepoprawna data** - Format: YYYY-MM-DD
5. **Brak kategorii** - Użyj jednej z dostępnych

## 🔄 Testowanie

Po utworzeniu postu:
1. Uruchom `npm run build` 
2. Sprawdź `http://localhost:3000/blog`
3. Wejdź na konkretny post `/blog/slug-postu`
4. Przetestuj na mobile

---

## 📞 Potrzebujesz pomocy?

- **Dokumentacja Markdown**: [Podstawy składni](https://www.markdownguide.org/basic-syntax/)
- **Komponenty**: Zobacz istniejące posty jako przykłady
- **Problemy**: Sprawdź konsolę przeglądarki dla błędów

---

*Ostatnia aktualizacja: 29 września 2024*
*System blogowy: v1.0 - Garage Rider App*