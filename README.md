# Ewidencja Obiadów Szkolnych (Dinner App) – Serwis Internetowy & Dokumentacja

Nowoczesna, przejrzysta strona internetowa i pełna dokumentacja aplikacji desktopowej **Dinner App (Ewidencja Obiadów Szkolnych)** przeznaczonej dla polskich szkół, przedszkoli, intendentów, kierowników stołówek oraz księgowości placówek oświatowych.

- **Oficjalna strona projektu:** [https://ewidencja-obiadow.pl](https://ewidencja-obiadow.pl)
- **Aktualna wersja aplikacji do pobrania:** `8.7` (Windows 10 / 11)

---

## 🌟 Główne Funkcjonalności Serwisu

1. **Strona Główna (`/`)**:
   - Prezentacja korzyści i rozwiązań codziennych problemów stołówki szkolnej.
   - Sekcja najczęściej zadawanych pytań (FAQ).
   - Bezpieczny formularz kontaktowy zintegrowany z bazą SQLite i powiadomieniami SMTP.
   - Modal pobierania najnowszej wersji instalatora Windows (`.exe`) z przekierowaniem na GitHub Releases i licznikiem pobrań.

2. **Dokumentacja / Podręcznik Użytkownika (`/podrecznik`)**:
   - **11 szczegółowych rozdziałów** napisanych prostym językiem dokumentacji, wzbogaconych o tabele, ramki wskazówek/ostrzeżeń, instrukcje krok po kroku, FAQ oraz zrzuty ekranu z podglądem pełnoekranowym (Lightbox) — w tym opis Edytora szablonów e-mail, 13 znaczników automatycznych z podpowiedziami `Tab`, wielu adresów e-mail (`;`), kopii zapasowych SQLite, lokalizacji `%USERPROFILE%\Dinner_App\` oraz szyfrowania haseł Windows DPAPI.
   - **3-kolumnowy układ dokumentacji**: lewy spis rozdziałów z pełnotekstową wyszukiwarką (i skrótami wprost do znalezionych sekcji), środkowa treść oraz prawy przyklejony pasek **„Zawartość”** (ze wciętymi podsekcjami i podświetlaniem aktywnej sekcji podczas przewijania).
   - **Gotowa instrukcja dla asystentów AI (`Dinner_App_Dokumentacja.md`)**: w górnej belce Podręcznika dostępny jest przycisk pobrania pełnej dokumentacji w jednym pliku `.md` oraz przycisk kopiowania całej treści do schowka jednym kliknięciem (gotowe do wklejenia w ChatGPT, Gemini, Claude czy Copilot).
   - Interaktywny moduł wzoru arkusza Excel (15 kolumn A–O) z pobieraniem `wzor_importu_uczniow.xlsx` i kopiowaniem nagłówków.

3. **Zakładka „Zostaw opinię” (`/opinia`)**:
   - Osadzone formularze Google Forms wewnątrz strony (ogólna opinia o aplikacji oraz zgłaszanie ulepszeń).
   - Jasny boks bezpośredniego kontaktu z funkcją szybkiego kopiowania adresu e-mail (`ewidencja.obiadow@gmail.com`) do schowka.

4. **Polityka prywatności (`/polityka-prywatnosci`)**:
   - Dedykowana podstrona dostępna pod bezpośrednim adresem URL (wymagana do publikacji w **Microsoft Store** i przejrzysta pod kątem **RODO** dla placówek oświatowych).
   - Obejmuje pełne 8 sekcji: dane kontaktowe, brak zbierania danych/telemetrii/reklam, zakres danych lokalnych, przechowywanie i szyfrowanie Windows DPAPI, opcjonalne połączenia sieciowe (SMTP/IMAP, Microsoft Graph API, PostgreSQL, Outlook), RODO i ochronę danych dzieci, kontrolę nad danymi i ich usuwanie oraz zasady aktualizacji dokumentu.

5. **Powiadomienia E-mail (SMTP)**:
   - Asynchroniczna wysyłka powiadomień e-mail po nadesłaniu zapytania z formularza kontaktowego.

---

## 🏗️ Architektura i Technologie

- **Frontend**:
  - React 18 (JSX) + Vite 6
  - Tailwind CSS 3 + niestandardowa paleta barw (`school` `#4F46E5`)
  - Lucide React (ikony wektorowe)
  - Bezpośredni routing ścieżek SPA (`/`, `/podrecznik`, `/opinia`, `/polityka-prywatnosci`) z obsługą historii przeglądarki
- **Backend**:
  - Python 3.9+ / FastAPI + Uvicorn (ASGI)
  - Pydantic v2 (walidacja danych)
  - SQLite (lokalna baza zapytań kontaktowych i statystyk pobrań)
  - Smtplib (wysyłka powiadomień przez Gmail SMTP z SSL/TLS)
  - Obsługa konteneryzacji (`Dockerfile`)

```text
Dinner_Web/
├── backend/
│   ├── main.py                      # Aplikacja FastAPI, routing API + SPA, metadane aplikacji
│   ├── database.py                  # Baza SQLite (zapytania kontaktowe, statystyki pobrań)
│   ├── mailer.py                    # Asynchroniczna wysyłka powiadomień e-mail (SMTP)
│   ├── models.py                    # Modele Pydantic dla formularza, statystyk i FAQ
│   ├── requirements.txt             # Zależności Pythona
│   ├── routers/
│   │   └── downloads.py             # Pobieranie instalatora (GitHub Releases + licznik pobrań)
│   └── downloads/                   # Opcjonalny katalog dla lokalnego fallbacku instalatora .exe
├── frontend/
│   ├── public/
│   │   ├── app_icon.png             # Oficjalne logo aplikacji
│   │   ├── favicon.ico / .png       # Ikony karty przeglądarki
│   │   ├── Dinner_App_Dokumentacja.md # Pełna dokumentacja w 1 pliku .md (dla czatów AI)
│   │   ├── wzor_importu_uczniow.xlsx  # Wzór arkusza Excel do importu uczniów
│   │   └── screenshots/             # Zrzuty ekranu z programu do podręcznika
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Górny pasek nawigacji (4 zakładki + Pobierz)
│   │   │   ├── SecondaryNav.jsx     # Pasek podrzędny na Stronie Głównej
│   │   │   ├── Hero.jsx             # Sekcja powitalna z makietą aplikacji
│   │   │   ├── ProblemsSolutions.jsx # Zestawienie korzyści i rozwiązań
│   │   │   ├── ManualGuide.jsx      # 3-kolumnowy podręcznik + pasek „Zawartość” + eksport dla AI
│   │   │   ├── FeedbackPage.jsx     # Zakładka opinii z osadzonymi formularzami Google
│   │   │   ├── PrivacyPolicyPage.jsx # Polityka prywatności (Microsoft Store / RODO)
│   │   │   ├── SocialProof.jsx      # Statystyki i opinie szkół
│   │   │   ├── FaqSection.jsx       # Sekcja najczęstszych pytań (FAQ)
│   │   │   ├── ContactSection.jsx   # Formularz kontaktowy z walidacją
│   │   │   ├── DownloadModal.jsx    # Modal z instrukcją pobierania i instalacji
│   │   │   └── Footer.jsx           # Stopka serwisu (z linkiem do Polityki prywatności)
│   │   ├── data/
│   │   │   └── manualChapters.js    # Treść 11 rozdziałów podręcznika (Markdown + FAQ + kroki)
│   │   ├── App.jsx                  # Główny stan aplikacji i routing URL
│   │   ├── index.css                # Style Tailwind
│   │   └── main.jsx                 # Punkt startowy aplikacji React
│   ├── package.json                 # Zależności npm
│   ├── tailwind.config.js           # Konfiguracja kolorów i motywu Tailwind
│   └── vite.config.js               # Konfiguracja Vite oraz proxy `/api` → port 8000
├── Dockerfile                       # Obraz produkcyjny (build frontendu + serwer FastAPI)
├── run_dev.ps1                      # Skrypt uruchamiający oba serwery lokalnie w PowerShell
└── README.md
```

---

## 🚀 Szybkie Uruchomienie (PowerShell)

W głównym katalogu projektu uruchom jedno polecenie:

```powershell
.\run_dev.ps1
```

Skrypt automatycznie wystartuje:
1. **Backend FastAPI**: [http://localhost:8000](http://localhost:8000) (Swagger: [http://localhost:8000/docs](http://localhost:8000/docs))
2. **Frontend React (Vite)**: [http://localhost:5173](http://localhost:5173)

---

## ⚙️ Uruchomienie Ręczne Krok po Kroku

### 1. Uruchomienie Backendu (FastAPI)
```powershell
# W katalogu głównym:
.venv\Scripts\python.exe -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

### 2. Uruchomienie Frontendu (React)
```powershell
cd frontend
npm run dev
```

### 3. Build produkcyjny Frontendu
```powershell
cd frontend
npm run build
```

---

## 📧 Konfiguracja Powiadomień E-mail (SMTP)

Aplikacja domyślnie wysyła powiadomienia na adres **`ewidencja.obiadow@gmail.com`**.

Aby włączyć wysyłkę e-maili przez Google SMTP:
1. Włącz weryfikację dwuetapową na koncie Google.
2. Wygeneruj **Hasło do aplikacji** (16-znakowy ciąg) w ustawieniach konta Google (`Bezpieczeństwo` → `Hasła do aplikacji`).
3. Ustaw zmienne środowiskowe przed uruchomieniem backendu:

```powershell
$env:SMTP_USER = "ewidencja.obiadow@gmail.com"
$env:SMTP_PASSWORD = "twoje_16_znakowe_haslo"
$env:ADMIN_EMAIL = "ewidencja.obiadow@gmail.com"
```

*Jeśli hasło nie zostanie ustawione, zapytania kontaktowe i tak są bezpiecznie zapisywane w lokalnej bazie SQLite.*

---

## 📡 Endpointy REST API

| Metoda | Endpoint | Opis |
|---|---|---|
| `GET` | `/api/info` | Zwraca metadane programu (wersja, data, rozmiar, wymagania). |
| `GET` | `/api/stats` | Zwraca statystyki placówek i posiłków oraz opinie. |
| `GET` | `/api/faq` | Zwraca listę pytań i odpowiedzi FAQ. |
| `GET` | `/api/manual` | Zwraca strukturę kroków podręcznika. |
| `POST` | `/api/contact` | Przyjmuje zgłoszenie z formularza, zapisuje w SQLite i wysyła e-mail SMTP. |
| `GET` | `/api/contact/messages` | Zwraca listę zapisanych wiadomości od placówek. |
| `GET` | `/api/download/latest` | Zlicza pobranie i przekierowuje na najnowszy instalator `.exe` (GitHub Releases). |
| `GET` | `/api/download/stats` | Zwraca statystyki pobrań oraz aktywny adres wydania. |
| `GET` | `/health` | Healthcheck statusu serwera backendowego. |

---

## 📄 Kontakt i Wsparcie

- **Oficjalna strona projektu:** [https://ewidencja-obiadow.pl](https://ewidencja-obiadow.pl)
- **Polityka prywatności:** [https://ewidencja-obiadow.pl/polityka-prywatnosci](https://ewidencja-obiadow.pl/polityka-prywatnosci)
- **E-mail:** [ewidencja.obiadow@gmail.com](mailto:ewidencja.obiadow@gmail.com)
