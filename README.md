# 🏍️ Garage Rider - American Dream Custom Motorcycles

![Garage Rider](public/images/garaz.webp)

**Garage Rider** to aplikacja webowa dedykowana pasji do amerykańskich motocykli i custom buildów inspirowanych kulturą lat 50. Prezentuje warsztat Mike'a - mechanika z dziada-pradziada, który przywraca do życia legendy amerykańskiego motocyklizmu.

## 🌟 Cechy aplikacji

- **Server-Side Rendering (SSR)** - Szybkie ładowanie i lepsze SEO
- **Responsive Design** - Dostosowana do wszystkich urządzeń
- **Americana Styling** - Inspirowana amerykańską kulturą lat 50.
- **Smooth Animations** - Animacje AOS (Animate On Scroll)
- **Custom Typography** - Fonty Google Fonts (Bebas Neue, Oswald, Roboto Slab)

## 🎨 Paleta kolorów

Aplikacja wykorzystuje autentyczną paletę kolorów inspirowaną amerykańskimi samochodami z lat 50.:

- **Candy Apple Red** (#d2001f) - Główny kolor akcentowy
- **Pearl White** (#f8f6f0) - Tło główne
- **Midnight Blue** (#1a1a2e) - Ciemne akcenty
- **Chrome Silver** (#c0c0c0) - Metaliczne elementy
- **Vintage Gold** (#d4af37) - Złote akcenty

## 🛠️ Technologie

### Frontend
- **React 18** - Biblioteka UI
- **React Router Dom** - Routing
- **AOS (Animate On Scroll)** - Animacje
- **Font Awesome** - Ikony

### Build Tools
- **Webpack 5** - Bundler
- **Babel** - Transpiler JavaScript
- **CSS3** - Stylowanie z custom properties

### Backend
- **Node.js** - Runtime środowisko
- **Express.js** - Serwer HTTP
- **React Server-Side Rendering** - SSR

## 📁 Struktura projektu

```
garage-rider-app/
├── public/                 # Pliki statyczne
│   ├── images/            # Obrazy
│   └── index.html         # HTML template
├── src/                   # Kod źródłowy
│   ├── components/        # Komponenty React
│   │   ├── Footer.js
│   │   ├── Head.js
│   │   ├── Layout.js
│   │   └── Navigation.js
│   ├── pages/            # Strony aplikacji
│   │   ├── About.js
│   │   ├── Blog.js
│   │   ├── Contact.js
│   │   ├── Gallery.js
│   │   └── Home.js
│   ├── assets/           # Zasoby statyczne
│   │   ├── css/
│   │   ├── images/
│   │   └── js/
│   ├── App.js            # Główny komponent
│   ├── client.js         # Entry point klienta
│   └── server.js         # Entry point SSR
├── server/               # Serwer Express
│   └── index.js
└── webpack configs       # Konfiguracja Webpack
```

## 🚀 Instalacja i uruchomienie

### Wymagania
- Node.js (wersja 16 lub wyższa)
- npm lub yarn

### Kroki instalacji

1. **Sklonuj repozytorium**
```bash
git clone https://github.com/Gunio2322/Garage-Rider-App.git
cd Garage-Rider-App
```

2. **Zainstaluj zależności**
```bash
npm install
```

3. **Zbuduj aplikację**
```bash
npm run build
```

4. **Uruchom serwer**
```bash
npm start
```

Aplikacja będzie dostępna pod adresem: `http://localhost:3000`

## 📋 Dostępne skrypty

```bash
# Budowanie aplikacji klienckiej
npm run build:client

# Budowanie SSR
npm run build:ssr

# Pełne budowanie (klient + SSR)
npm run build

# Uruchomienie serwera produkcyjnego
npm run server

# Pełny cykl: build + start
npm start
```

## 🎯 Funkcjonalności

### Strona główna
- Hero section z motywem amerykańskich motocykli
- Sekcja prezentująca specjalizacje warsztatu
- Galeria projektów
- Sekcja kontaktowa

### O mnie
- Historia Mike'a i jego pasji
- Specjalizacje warsztatu
- Statystyki doświadczenia
- Zdjęcia z warsztatu

### Galeria
- Prezentacja wykonanych projektów
- Custom builds i restauracje
- Zdjęcia before/after

### Blog
- Artykuły o motocyklach
- Porady techniczne
- Historia amerykańskiego motocyklizmu

### Kontakt
- Formularz kontaktowy
- Informacje o warsztacie
- Mapa lokalizacji

## 🎨 Customizacja

### Kolory
Zmień zmienne CSS w `src/assets/css/style.css`:
```css
:root {
    --candy-apple-red: #d2001f;
    --pearl-white: #f8f6f0;
    --midnight-blue: #1a1a2e;
    /* ... */
}
```

### Fonty
Aplikacja używa Google Fonts:
- **Bebas Neue** - Nagłówki displayowe
- **Oswald** - Nagłówki sekcji
- **Roboto Slab** - Tekst podstawowy

## 📱 Responsywność

Aplikacja jest w pełni responsywna i dostosowana do:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (do 767px)

## 🔧 Konfiguracja Webpack

Projekt używa 4 konfiguracji Webpack:
- `webpack.config.js` - Główna konfiguracja
- `webpack.client.js` - Build kliencki
- `webpack.server.js` - Build serwerowy
- `webpack.ssr.js` - Server-Side Rendering

## 🤝 Wkład w rozwój

1. Fork projektu
2. Stwórz branch dla nowej funkcjonalności (`git checkout -b feature/AmazingFeature`)
3. Commit zmiany (`git commit -m 'Add some AmazingFeature'`)
4. Push do branch (`git push origin feature/AmazingFeature`)
5. Otwórz Pull Request

## 📄 Licencja

Ten projekt jest licencjonowany na licencji MIT - zobacz plik [LICENSE](LICENSE) dla szczegółów.

## 👨‍💻 Autor

**Mike** - Mechanik z pasją do amerykańskich motocykli
- GitHub: [@Gunio2322](https://github.com/Gunio2322)
- Projekt: [Garage Rider App](https://github.com/Gunio2322/Garage-Rider-App)

## 🙏 Podziękowania

- Inspiracja: Amerykańska kultura motocyklowa lat 50.
- Fonty: Google Fonts
- Ikony: Font Awesome
- Animacje: AOS Library

---

*"Każdy motocykl ma swoją historię, a ja pomagam jej się narodzić."* - Mariusz, Garage Rider
