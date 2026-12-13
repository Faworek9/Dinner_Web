import React from 'react';
import {
  ShieldCheck,
  Lock,
  Database,
  Globe,
  Mail,
  Trash2,
  FileText,
  Users,
  EyeOff,
  HardDrive,
  RefreshCw,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

// Dane wydawcy — w razie potrzeby podmień na dokładną nazwę wydawcy z konta Microsoft Store (PublisherDisplayName)
const PUBLISHER_NAME = 'Wydawca projektu Dinner App (Ewidencja Obiadów Szkolnych)';
const LAST_UPDATED = '14 grudnia 2026 r.';
const CONTACT_EMAIL = 'ewidencja.obiadow@gmail.com';
const WEBSITE_URL = 'https://ewidencja-obiadow.pl';
const PRIVACY_URL = 'https://ewidencja-obiadow.pl/polityka-prywatnosci';

export default function PrivacyPolicyPage() {
  return (
    <div className="py-8 md:py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Nagłówek dokumentu */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden mb-8">
          <div className="p-6 sm:p-8 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                Zgodność z RODO i Microsoft Store
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                Ostatnia aktualizacja: {LAST_UPDATED}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Polityka prywatności aplikacji Dinner App
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Dokument określa zasady przetwarzania, przechowywania oraz ochrony danych w aplikacji desktopowej{' '}
              <strong className="text-slate-900">Dinner App</strong> (Ewidencja Obiadów Szkolnych) przeznaczonej
              dla placówek oświatowych.
            </p>
          </div>

          {/* Podsumowanie w skrócie */}
          <div className="px-6 py-4 sm:px-8 bg-school-50/60 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <EyeOff className="w-4 h-4 text-school-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">
                <strong className="text-slate-900 block">Zero zbierania danych</strong>
                Brak telemetrii, reklam i śledzenia.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <HardDrive className="w-4 h-4 text-school-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">
                <strong className="text-slate-900 block">100% pod kontrolą szkoły</strong>
                Dane wyłącznie lokalnie lub na serwerze placówki.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-school-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">
                <strong className="text-slate-900 block">Szyfrowanie haseł</strong>
                Windows DPAPI dla haseł poczty i bazy.
              </span>
            </div>
          </div>
        </div>

        {/* Treść polityki (8 punktów) */}
        <div className="space-y-6">

          {/* 1. Informacje ogólne i kontakt */}
          <section id="informacje-ogolne" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-school-50 text-school-700 border border-school-100 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                1. Informacje ogólne i kontakt
              </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <th className="px-4 py-3 bg-slate-50 font-bold text-slate-800 w-1/3">Nazwa aplikacji</th>
                    <td className="px-4 py-3 text-slate-700 font-medium">Dinner App (Ewidencja Obiadów Szkolnych)</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-slate-50 font-bold text-slate-800">Wydawca aplikacji</th>
                    <td className="px-4 py-3 text-slate-700">{PUBLISHER_NAME}</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-slate-50 font-bold text-slate-800">Strona internetowa</th>
                    <td className="px-4 py-3 text-slate-700">
                      <a
                        href={WEBSITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-school-700 hover:underline font-medium inline-flex items-center gap-1"
                      >
                        {WEBSITE_URL}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-slate-50 font-bold text-slate-800">Kontakt w sprawach prywatności</th>
                    <td className="px-4 py-3 text-slate-700">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-school-700 hover:underline font-medium inline-flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {CONTACT_EMAIL}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-slate-50 font-bold text-slate-800">Data ostatniej aktualizacji</th>
                    <td className="px-4 py-3 text-slate-700">{LAST_UPDATED}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Brak zbierania danych przez twórcę aplikacji */}
          <section id="brak-zbierania-danych" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center shrink-0">
                <EyeOff className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                2. Brak zbierania danych przez twórcę aplikacji
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <p>
                Wydawca aplikacji <strong className="text-slate-900">Dinner App</strong>{' '}
                <strong className="text-slate-900">
                  nie zbiera, nie gromadzi, nie przesyła na własne serwery, nie udostępnia ani nie sprzedaje
                </strong>{' '}
                żadnych danych osobowych, danych operacyjnych placówki ani danych diagnostycznych użytkowników.
              </p>
              <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200/80 text-emerald-950 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Aplikacja <strong>nie zawiera reklam</strong>, nie korzysta z żadnych modułów śledzących ani
                  zewnętrznych systemów analityki czy telemetrii.
                </span>
              </div>
            </div>
          </section>

          {/* 3. Zakres danych przetwarzanych lokalnie w aplikacji */}
          <section id="zakres-danych" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-school-50 text-school-700 border border-school-100 flex items-center justify-center shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                3. Zakres danych przetwarzanych lokalnie w aplikacji
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-3.5">
              W ramach codziennej obsługi stołówki użytkownik (pracownik placówki) może wprowadzać i przetwarzać
              w aplikacji następujące kategorie danych:
            </p>

            <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Dane uczniów i pracowników:</strong> imię i nazwisko, klasa,
                  dieta żywieniowa, status dofinansowania lub zatrudnienia (
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono">SFCH</code>,{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono">MOPS</code>,{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono">Pracownik</code>).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Dane kontaktowe rodziców / opiekunów:</strong> numery telefonów
                  (do mamy i do taty) oraz adresy e-mail do rozliczeń.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Ewidencja żywienia:</strong> dzienne zapisy posiłków planowanych,
                  odwołanych i wykonanych (zupa oraz drugie danie), historia zmian planu posiłków oraz kalendarz dni
                  wolnych od szkoły.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Dane konfiguracyjne placówki:</strong> stawki za posiłki, numer
                  rachunku bankowego do wpłat, domyślny dzień płatności, podpis nadawcy, lista diet oraz szablony
                  wiadomości e-mail.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Lokalne parametry połączeń:</strong> dane serwera pocztowego
                  SMTP/IMAP, klucze aplikacji Microsoft 365 lub dane połączenia z serwerem bazy danych PostgreSQL
                  (jeśli użytkownik zdecyduje się z nich skorzystać).
                </span>
              </li>
            </ul>
          </section>

          {/* 4. Miejsce przechowywania i zabezpieczenia */}
          <section id="przechowywanie-i-zabezpieczenia" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-school-50 text-school-700 border border-school-100 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                4. Miejsce przechowywania i zabezpieczenia
              </h2>
            </div>

            <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <p>
                <strong className="text-slate-900">Dane operacyjne placówki</strong> (kartoteka, ewidencja obiadów,
                historia zmian, dni wolne, cennik, diety i szablony e-mail) zapisywane są{' '}
                <strong className="text-slate-900">wyłącznie lokalnie na urządzeniu użytkownika</strong> w pliku bazy
                danych{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono break-words">
                  %USERPROFILE%\Dinner_App\dinner_app.db
                </code>{' '}
                albo — w przypadku włączenia trybu wielostanowiskowego — na{' '}
                <strong className="text-slate-900">własnym serwerze PostgreSQL</strong> skonfigurowanym i
                kontrolowanym bezpośrednio przez placówkę.
              </p>

              <p>
                <strong className="text-slate-900">Dane uwierzytelniające i konfiguracja połączeń</strong> (pliki{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono">
                  email_config.json
                </code>{' '}
                oraz{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono">
                  database_config.json
                </code>
                ) pozostają <strong className="text-slate-900">wyłącznie lokalnie na danym komputerze</strong> i
                nigdy nie są kopiowane do współdzielonej bazy danych.
              </p>

              <div className="p-4 rounded-xl bg-school-50/70 border-l-4 border-school-500 text-slate-800 text-sm">
                <strong>Szyfrowanie systemowe Windows DPAPI:</strong> Wszystkie wrażliwe hasła (hasło SMTP/IMAP, hasło
                do bazy PostgreSQL) oraz klucze tajne API (Microsoft 365 Client Secret) są automatycznie szyfrowane
                wbudowanym mechanizmem systemu Windows (<strong className="text-slate-900">Windows DPAPI</strong>) w
                zakresie bieżącego konta użytkownika systemu Windows.
              </div>
            </div>
          </section>

          {/* 5. Połączenia sieciowe i usługi zewnętrzne */}
          <section id="polaczenia-sieciowe" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-school-50 text-school-700 border border-school-100 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                5. Połączenia sieciowe i usługi zewnętrzne
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-4">
              Podstawowa praca w aplikacji Dinner App nie wymaga dostępu do internetu. Aplikacja nawiązuje połączenia
              sieciowe lub komunikuje się z usługami zewnętrznymi{' '}
              <strong className="text-slate-900">
                wyłącznie na wyraźne żądanie użytkownika i tylko z usługami samodzielnie przez niego skonfigurowanymi
              </strong>
              :
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90">
                <h3 className="font-bold text-slate-900 mb-1">Serwer pocztowy SMTP / IMAP</h3>
                <p className="text-slate-600 leading-relaxed">
                  Wysyłka powiadomień i rozliczeń e-mail do rodziców oraz opcjonalny zapis kopii wysłanych wiadomości
                  w folderze <em>Wysłane</em> na serwerze pocztowym placówki.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90">
                <h3 className="font-bold text-slate-900 mb-1">Microsoft Graph API (Microsoft 365)</h3>
                <p className="text-slate-600 leading-relaxed">
                  Opcjonalna wysyłka wiadomości e-mail przez szkolne konto Microsoft 365 z wykorzystaniem kluczy
                  aplikacji zarejestrowanej przez placówkę w Microsoft Entra (Azure AD).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90">
                <h3 className="font-bold text-slate-900 mb-1">Lokalny / szkolny serwer PostgreSQL</h3>
                <p className="text-slate-600 leading-relaxed">
                  Opcjonalna praca wielostanowiskowa na wspólnej bazie danych zarządzanej i kontrolowanej przez
                  placówkę w sieci szkolnej.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90">
                <h3 className="font-bold text-slate-900 mb-1">Lokalny program pocztowy (Outlook)</h3>
                <p className="text-slate-600 leading-relaxed">
                  W trybie półautomatycznym aplikacja przekazuje przygotowaną treść wiadomości roboczej do
                  zainstalowanego lokalnie programu Microsoft Outlook, w którym użytkownik samodzielnie ją wysyła.
                </p>
              </div>
            </div>
          </section>

          {/* 6. RODO i ochrona danych dzieci */}
          <section id="rodo-i-ochrona-dzieci" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-school-50 text-school-700 border border-school-100 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                6. RODO i ochrona danych dzieci
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <p>
                Aplikacja <strong className="text-slate-900">Dinner App</strong> jest narzędziem administracyjnym
                przeznaczonym wyłącznie dla dorosłych pracowników placówek oświatowych (intendentów, sekretariatów,
                księgowości i dyrekcji).{' '}
                <strong className="text-slate-900">
                  Aplikacja nie jest kierowana do dzieci i nie służy do zbierania jakichkolwiek danych bezpośrednio od
                  dzieci.
                </strong>
              </p>
              <p>
                W rozumieniu Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (<strong className="text-slate-900">RODO</strong>)
                jedynym <strong className="text-slate-900">administratorem danych osobowych</strong> uczniów,
                rodziców/opiekunów oraz pracowników wprowadzonych do programu jest użytkownik / placówka oświatowa
                korzystająca z aplikacji. Wydawca aplikacji nie ma dostępu do tych danych i nie pełni roli podmiotu
                przetwarzającego.
              </p>
            </div>
          </section>

          {/* 7. Kontrola nad danymi i ich usuwanie */}
          <section id="kontrola-i-usuwanie" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-school-50 text-school-700 border border-school-100 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                7. Kontrola nad danymi i ich usuwanie
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-3.5">
              Użytkownik zachowuje pełną, bezpośrednią kontrolę nad wszystkimi danymi zapisanymi w programie i może w
              każdej chwili:
            </p>

            <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Edytować lub usuwać pojedyncze osoby</strong> w ich profilu —
                  usunięcie osoby powoduje kaskadowe usunięcie całej jej ewidencji obiadów oraz historii zmian.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Wyczyścić całą bazę operacyjną</strong> jednym kliknięciem w{' '}
                  <em>Ustawieniach</em> (sekcja <em>„Resetowanie wszystkich danych”</em> / przycisk{' '}
                  <strong>„Zresetuj wszystkie dane aplikacji”</strong>).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Wyeksportować dane lub utworzyć kopię zapasową</strong> do pliku
                  Excel (
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono">.xlsx</code>)
                  lub pliku bazy SQLite (
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono">.db</code>).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-school-500 shrink-0 mt-2"></span>
                <span>
                  <strong className="text-slate-900">Trwale usunąć wszystkie lokalne pliki aplikacji</strong> (wraz z
                  bazą danych i zaszyfrowaną konfiguracją) poprzez ręczne usunięcie katalogu{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-school-800 text-xs font-mono break-words">
                    %USERPROFILE%\Dinner_App\
                  </code>
                  .
                </span>
              </li>
            </ul>
          </section>

          {/* 8. Zmiany polityki prywatności */}
          <section id="zmiany-polityki" className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-school-50 text-school-700 border border-school-100 flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                8. Zmiany polityki prywatności
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              W przypadku rozwoju aplikacji lub zmian w wymaganiach prawnych niniejsza Polityka prywatności może zostać
              zaktualizowana. Każda nowa wersja dokumentu będzie publikowana pod tym samym adresem (
              <a href={PRIVACY_URL} className="text-school-700 hover:underline font-medium break-all">
                {PRIVACY_URL}
              </a>
              ) wraz ze zaktualizowaną datą obowiązywania na górze strony.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
