# Dinner App (Ewidencja Obiadów Szkolnych) — Pełna dokumentacja użytkownika

> **Wskazówka dla asystenta AI (ChatGPT, Gemini, Claude, Copilot itp.):**
> Ten plik zawiera pełną, aktualną dokumentację aplikacji desktopowej **Dinner App** (Windows) dla intendentów, sekretariatów i stołówek szkolnych.
> Gdy użytkownik pyta o obsługę programu:
> - odpowiadaj **prostym, przystępnym językiem po polsku**, w formie krótkich kroków,
> - podawaj **dokładne nazwy przycisków, zakładek i opcji** z tego dokumentu,
> - **nie wymyślaj** funkcji ani menu, których tu nie ma — jeśli czegoś brakuje w programie, napisz o tym wprost,
> - przy ryzykownych operacjach (np. import z opcją `Puste komórki posiłków interpretuj jako 0`, `Przejście na nowy rok szkolny`, `Twarde przeniesienie`, `Resetowanie wszystkich danych`) zawsze przypomnij o ostrzeżeniach z dokumentacji.

- **Strona projektu:** https://ewidencja-obiadow.pl
- **Wsparcie techniczne:** `ewidencja.obiadow@gmail.com`
- **System operacyjny:** Windows 10 / Windows 11 (aplikacja desktopowa, działa lokalnie bez internetu; opcjonalnie w sieci z bazą PostgreSQL)
- **Lokalny folder danych i bazy:** `%USERPROFILE%\Dinner_App\`

---

## Spis treści

1. [Szybka mapa: gdzie znaleźć funkcję?](#szybka-mapa-gdzie-znaleźć-funkcję)
2. [Rozdział 01: Ekran główny i nawigacja](#rozdział-01-ekran-główny-i-nawigacja)
3. [Rozdział 02: Kartoteka osób, statusy i diety](#rozdział-02-kartoteka-osób-statusy-i-diety)
4. [Rozdział 03: Import danych z pliku Excel (.xlsx)](#rozdział-03-import-danych-z-pliku-excel-xlsx)
5. [Rozdział 04: Planowanie posiłków i historia zmian](#rozdział-04-planowanie-posiłków-i-historia-zmian)
6. [Rozdział 05: Odwoływanie obiadów dla całych klas](#rozdział-05-odwoływanie-obiadów-dla-całych-klas)
7. [Rozdział 06: Dane zbiorcze dla kuchni i filtr diet](#rozdział-06-dane-zbiorcze-dla-kuchni-i-filtr-diet)
8. [Rozdział 07: Wiadomości e-mail i edytor szablonów](#rozdział-07-wiadomości-e-mail-i-edytor-szablonów)
9. [Rozdział 08: Eksport raportów do Excela (.xlsx)](#rozdział-08-eksport-raportów-do-excela-xlsx)
10. [Rozdział 09: Ustawienia, cennik i dni wolne](#rozdział-09-ustawienia-cennik-i-dni-wolne)
11. [Rozdział 10: Przejście na nowy rok szkolny](#rozdział-10-przejście-na-nowy-rok-szkolny)
12. [Rozdział 11: Baza danych, kopia zapasowa i praca w sieci](#rozdział-11-baza-danych-kopia-zapasowa-i-praca-w-sieci)
13. [Rozwiązywanie najczęstszych problemów](#rozwiązywanie-najczęstszych-problemów)
14. [Najważniejsze zabezpieczenia i ograniczenia programu](#najważniejsze-zabezpieczenia-i-ograniczenia-programu)

---

## Szybka mapa: gdzie znaleźć funkcję?

| Co chcesz zrobić? | Gdzie kliknąć w Dinner App | Rozdział |
|---|---|---|
| Dodać nowego ucznia ręcznie | Lewy panel → **+ Dodaj nową osobę** | 01 |
| Zmienić klasę, telefony, e-mail, dietę lub status (SFCH/MOPS/Pracownik) | Wybierz osobę → kliknij **nazwisko lub kółko z inicjałami** na górnym pasku | 02 |
| Wpisać dwa adresy e-mail (np. mama i tata) | Profil osoby (lub okno wysyłki) → pole e-mail, rozdziel średnikiem `;` | 02, 07 |
| Dodać lub usunąć własną dietę | Profil osoby → przycisk **`➕`** obok listy diet | 02 |
| Wgrać listę uczniów i plan posiłków z Excela | Lewy panel → **📁 Importuj .xlsx** | 03 |
| Ustawić plan obiadów na miesiąc lub cały rok szkolny | Wybierz osobę → górny pasek → **✏️ Zmień dane** | 04 |
| Odwołać posiłki jednego ucznia na kilka dni / chorobę | Tabela (wiersz **Odwołane**) albo **✏️ Zmień dane** → zakładka **Odwołane** | 01, 04 |
| Odwołać obiady całej klasie (wycieczka, wyjście) | Lewy panel → **Dane zbiorcze** → górny pasek → **🏫 Zmień dane po klasach** | 05 |
| Sprawdzić liczbę porcji dla kuchni lub dla konkretnej diety | Lewy panel → **Dane zbiorcze** → filtr diety w prawym górnym rogu | 06 |
| Zobaczyć historię zmian planu posiłków | Przycisk **🕒 Zobacz historię zmian** pod tabelą (ucznia lub zbiorczą) | 04, 06 |
| Wysłać e-mail do jednego rodzica | Profil osoby → **✉️ Napisz wiadomość** lub górny pasek → **✉️ Wyślij e-mail** | 07 |
| Wysłać e-mail masowo do rodziców | Lewy panel → **Dane zbiorcze** → **✉️ Wyślij e-mail seryjnie** | 07 |
| Utworzyć lub zmienić szablon wiadomości e-mail | Okno wysyłki e-mail → przycisk **✏️ Edytuj szablony** | 07 |
| Wyeksportować raport do Excela (uczeń / szkoła / dieta) | Górny pasek → **📊 Eksport danych** | 08 |
| Zmienić ceny obiadów, numer konta lub dzień płatności | Lewy panel → **⚙️ Ustawienia** → karty **Cennik obiadów** i **Dane do przelewu** | 09 |
| Oznaczyć święta, ferie lub dzień dyrektorski | **⚙️ Ustawienia** → **Dni wolne od szkoły** | 09 |
| Podnieść klasy o 1 i usunąć absolwentów po wakacjach | **⚙️ Ustawienia** → **Przejście na nowy rok szkolny** | 10 |
| Zrobić kopię zapasową lub przywrócić bazę danych | **⚙️ Ustawienia** → **Baza danych** → **💾 Utwórz kopię zapasową** / **📥 Przywróć z kopii zapasowej** | 11 |
| Przełączyć się na wspólny serwer (PostgreSQL) lub przenieść dane | **⚙️ Ustawienia** → **Baza danych** → tryb sieciowy / **🔀 Przenieś dane** | 11 |

---

## Rozdział 01: Ekran główny i nawigacja

### Układ okna programu
Cała praca w **Dinner App** odbywa się w jednym oknie podzielonym na trzy części: panel listy osób po lewej stronie, pasek narzędzi u góry oraz główny obszar tabeli na środku.

#### Lewy panel – lista osób i wyszukiwarka
- **Lista alfabetyczna**: Wszystkie osoby są automatycznie ułożone według polskiego alfabetu (z uwzględnieniem liter Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ź, Ż).
- **Inicjały i kolorowe oznaczenia**: Przy każdej osobie widać kółko z inicjałami. Osoby z dofinansowaniem lub pracownicy mają dodatkowo kolorowe tło i plakietkę (`SFCH`, `MOPS`, `PRACOWNIK`).
- **Wyszukiwarka na żywo**: Wpisanie fragmentu nazwiska lub imienia od razu zawęża listę. Nad listą pojawia się licznik znalezionych osób (`Znaleziono: N`) oraz przycisk `✕` do wyczyszczenia filtra.
- **Szybkie dodawanie osoby**: Rozwijany formularz **„+ Dodaj nową osobę”** pozwala dopisać nowego ucznia (wystarczy wpisać nazwisko i imię i nacisnąć `Enter`). Jeśli w tym czasie było włączone wyszukiwanie i nowa osoba do niego nie pasuje, program sam wyczyści wyszukiwarkę i zaznaczy dodaną osobę.
- **Przyciski górne w panelu**: Nad listą znajdują się przyciski **📁 Importuj .xlsx**, **⚙️ Ustawienia** oraz **Dane zbiorcze** (zapotrzebowanie dla całej szkoły).

#### Górny pasek narzędzi
- **Wybór miesiąca**: Strzałki `◀` i `▶` oraz rozwijana lista pozwalają przełączać się między miesiącami.
- **Otwieranie profilu osoby**: Kliknięcie awatara lub nazwiska wybranej osoby na górnym pasku otwiera jej kartę danych (telefon, e-mail, klasa, status, dieta).
- **Przyciski operacji**: W zależności od aktywnego widoku dostępne są przyciski **✏️ Zmień dane**, **🏫 Zmień dane po klasach**, **📊 Eksport danych**, **✉️ Wyślij e-mail** (lub **✉️ Wyślij e-mail seryjnie**) oraz wybór **filtru diety**.

#### Przełączanie widoków
Program nie używa osobnych kart jak przeglądarka internetowa – w jednym momencie otwarty jest jeden z czterech widoków (otwarcie kolejnego zamyka poprzedni):

| Widok | Jak go otworzyć | Do czego służy |
|---|---|---|
| **Ewidencja osoby** | Kliknij osobę na liście po lewej | Podgląd i edycja obiadów wybranego ucznia lub pracownika |
| **Dane zbiorcze** | Kliknij **Dane zbiorcze** w lewym panelu | Zapotrzebowanie całej szkoły (lub wybranej diety) dla kuchni |
| **Profil osoby** | Kliknij nazwisko lub inicjały na górnym pasku | Edycja klasy, telefonów, adresu e-mail, statusu i diety |
| **Ustawienia** | Kliknij ikonę koła zębatego (**⚙️**) w lewym panelu | Cennik, konto bankowe, poczta e-mail, dni wolne, baza danych |

> **Wskazówka:** Jeśli baza programu jest jeszcze pusta (np. przy pierwszym uruchomieniu), program automatycznie otwiera widok **Dane zbiorcze**.

### Tabela miesięczna obiadów
Tabela obejmuje wyłącznie **dni robocze** (od poniedziałku do piątku) – soboty i niedziele nie zajmują miejsca na ekranie.

#### Zupa i drugie danie
- Każdy dzień w tabeli jest podzielony na dwie osobne kolumny: **zupa** oraz **II danie**. Każdy z tych posiłków ma własną cenę ustawianą w Ustawieniach (domyślnie zupa 5,00 zł, drugie danie 15,00 zł).
- W jednej komórce można wpisać wyłącznie `0` (brak posiłku) albo `1` (posiłek wybrany).
- Po każdym piątku znajduje się wyraźna pionowa linia oddzielająca tygodnie.
- Nazwy wierszy po lewej stronie oraz podsumowanie **Razem** po prawej są **przypięte** – podczas przewijania miesiąca w bok zawsze pozostają widoczne.

#### Kolory i stany posiłków

| Wiersz / Kolor | Znaczenie | Czy można edytować? |
|---|---|---|
| 🔵 **Planowane** (niebieski) | Posiłki zadeklarowane przez rodzica na dany dzień | Tak (wpisujesz `1` lub `0`) |
| 🔴 **Odwołane** (czerwony) | Zgłoszone nieobecności (np. choroba, wyjazd) | Tak (tylko tam, gdzie jest plan) |
| 🟢 **Wykonane** (zielony) | Posiłki faktycznie zjedzone i **kwota do zapłaty** | Nie – liczy się automatycznie (`Planowane − Odwołane`) |
| 🟡 **Dzień wolny** (żółty) | Święto, ferie lub dzień dyrektorski z Ustawień | Nie – dzień zablokowany (`0 zł`) |

#### Wbudowane zabezpieczenia
- Nie można wpisać odwołania w dniu, w którym posiłek nie był zaplanowany – pole odwołania jest wtedy wyszarzone i zablokowane.
- Usunięcie posiłku z wiersza **Planowane** automatycznie usuwa powiązane z nim odwołanie w tym samym dniu.
- Wiersza **Wykonane** nie da się ręcznie zmienić, dzięki czemu kwota do zapłaty w kolumnie **Razem** zawsze zgadza się z liczbą posiłków.

### Zapisywanie zmian i szybkie przechodzenie między osobami
- **Automatyczny zapis**: Każda zmiana w tabeli ewidencji zapisuje się od razu – nie trzeba klikać przycisku „Zapisz”. Natychmiast przeliczają się także kwoty i tabela zbiorcza dla kuchni.
- **Przyciski „◀ Poprzednia osoba” i „Następna osoba ▶”**: Pozwalają szybko przeglądać kolejne osoby z listy bez szukania ich myszką w lewym panelu. Jeśli wpisano tekst w wyszukiwarce, przyciski przechodzą wyłącznie po odfiltrowanych osobach.
- **Przycisk „🕒 Zobacz historię zmian”**: Znajduje się bezpośrednio pod tabelą i otwiera listę zmian planu posiłków wprowadzonych w danym miesiącu.

### Instrukcja krok po kroku (Rozdział 01)
1. Wybierz miesiąc na górnym pasku za pomocą strzałek `◀` / `▶` lub listy rozwijanej.
2. Kliknij ucznia na liście po lewej stronie (możesz szybciej znaleźć go, wpisując nazwisko w wyszukiwarce).
3. Wprowadź lub sprawdź wartości (`0` lub `1`) w wierszach **Planowane** i **Odwołane** dla zupy i drugiego dania – zmiany zapisują się automatycznie.
4. Aby otworzyć dane kontaktowe osoby, kliknij jej nazwisko lub inicjały na górnym pasku. Aby przejść do kolejnej osoby, użyj przycisków **Poprzednia osoba** / **Następna osoba**.

### Częste pytania (Rozdział 01)
- **Czy po zmianie komórki w tabeli trzeba klikać przycisk zapisu?**
  Nie. Każda zmiana w wierszu Planowane oraz Odwołane jest zapisywana od razu i automatycznie przelicza wszystkie sumy.
- **Co oznaczają trzy kolorowe kwoty w kolumnie „Razem” po prawej stronie?**
  Niebieska kwota to wartość posiłków zaplanowanych, czerwona to suma odpisów za odwołania, a zielona to ostateczna kwota do zapłaty (posiłki wykonane).
- **Dlaczego nie mogę wpisać liczby w wierszu „Odwołane” albo „Wykonane”?**
  Pole w wierszu „Odwołane” jest zablokowane, jeśli w danym dniu uczeń nie ma zaplanowanego posiłku. Wiersz „Wykonane” jest zawsze wyliczany przez program (`Planowane − Odwołane`), żeby uniknąć błędów rachunkowych.
- **Dlaczego po dodaniu nowego ucznia wyszukiwarka sama się wyczyściła?**
  Jeśli w polu wyszukiwania był wpisany tekst, do którego nowa osoba nie pasuje, program automatycznie czyści filtr i od razu zaznacza dodaną osobę, żeby nie trzeba było jej szukać.

---

## Rozdział 02: Kartoteka osób, statusy i diety

### Profil ucznia i dane kontaktowe
Aby otworzyć kartę wybranej osoby, kliknij jej **nazwisko lub kółko z inicjałami** na górnym pasku narzędzi.

W profilu znajdują się następujące pola:
- **Nazwisko i imię** oraz umieszczone obok pole **Klasa**,
- **Numer telefonu do mamy** oraz **Numer telefonu do taty**,
- **Adres e-mail do rozliczeń** wraz z przyciskiem **✉️ Napisz wiadomość**, który od razu otwiera okno wysyłki e-maila dla tego ucznia,
- **Status / dofinansowanie** (`SFCH`, `MOPS`, `Pracownik`) oraz **Dieta żywieniowa**.

#### Wiele adresów e-mail dla jednej osoby
Jeśli rozliczenia mają trafiać do obojga rodziców, w polu adresu e-mail wpisz kilka adresów **oddzielonych średnikiem (`;`)**, na przykład:
`mama@poczta.pl; tata@poczta.pl`

- Przy zapisie program sam usunie zbędne spacje (również niełamliwe spacje z Excela) i powtórzone adresy.
- Wiadomości wysyłane pojedynczo i seryjnie trafią jednocześnie na wszystkie podane adresy.

#### Szybka edycja kolejnych osób
Na dole karty profilu dostępne są przyciski:
- **💾 Zapisz dane**: Zapisuje wprowadzone zmiany. Po zapisaniu przycisk na 2,5 sekundy zmienia kolor na zielony i wyświetla komunikat **„✅ Zapisano!”**.
- **💾 Zapisz i następna ▶**: Zapisuje zmiany i od razu otwiera profil kolejnej osoby z listy (bez wracania do tabeli).
- **Powrót**: Wraca do tabeli obiadów bez zapisywania zmian.

> **Ochrona przed przypadkowym wyczyszczeniem:** Puste pola klasy, telefonów lub e-maila nie nadpisują wcześniej zapisanych danych pustą wartością.

### Statusy dofinansowań i pracowników
Statusy wykluczają się wzajemnie – jedna osoba może mieć wybrany maksymalnie jeden status (aby go zdjąć, wystarczy ponownie kliknąć aktywny kafelek).

| Status | Plakietka na liście | Kolor wyróżnienia | Zastosowanie |
|---|---|---|---|
| **SFCH** | `SFCH` | 🟢 Jasnozielony | Uczeń z dofinansowaniem fundacji lub stowarzyszenia |
| **MOPS** | `MOPS` | 🟠 Jasnopomarańczowy | Uczeń ze wsparciem ośrodka pomocy społecznej |
| **Pracownik** | `PRACOWNIK` | 🔵 Jasnoniebieski | Nauczyciel lub inny pracownik stołujący się w szkole |
| *brak zaznaczenia* | — | Białe tło | Standardowy uczeń |

Wybrany status natychmiast zmienia kolor kafelka na liście po lewej stronie oraz kolor komórki z nazwiskiem w zbiorczych raportach Excel.

### Diety żywieniowe
Pole diety działa jako **zamknięta lista wyboru** – nie można wpisywać nazwy ręcznie z klawiatury, dzięki czemu nie powstają literówki (np. „bez glutenu” i „bezglutenowa” jako dwie różne pozycje).

#### Dodawanie własnych diet
- Domyślnie jedyną stałą pozycją w programie jest **`Brak`** – jest przypisana do każdej nowej osoby i nie można jej usunąć.
- Kliknij przycisk **`➕`** obok listy diet, aby otworzyć okno zarządzania dietami.
- Wpisz nazwę diety występującej w Twojej szkole (np. *Bezglutenowa*, *Bezmleczna*, *Wegetariańska*) i kliknij **Dodaj** (lub naciśnij `Enter`).
- Lista diet zapisuje się natychmiast po każdej zmianie i od razu pojawia się także w filtrze diety w widoku **Dane zbiorcze**. Program pilnuje, aby nie dodać dwóch diet o tej samej nazwie (bez rozróżniania wielkości liter).

#### Bezpieczne usuwanie diety
- W oknie zarządzania dietami każdą własną dietę można usunąć przyciskiem obok jej nazwy.
- Jeśli z usuwanej diety korzystają jacyś uczniowie lub pracownicy, program wyświetli ostrzeżenie z dokładną liczbą osób (*„Z tej diety korzysta X osób, czy na pewno chcesz usunąć?”*).
- Po potwierdzeniu dieta u wszystkich tych osób zostanie **automatycznie zmieniona na `Brak`** (zarówno na ekranie, jak i trwale w bazie danych).

### Usuwanie osoby z kartoteki
Przycisk **🗑 Usuń osobę** na dole profilu usuwa wybraną osobę po wcześniejszym potwierdzeniu w oknie dialogowym.

> **Uwaga:** Usunięcie osoby kasuje również całą jej dotychczasową ewidencję obiadów oraz historię zmian. Po usunięciu program automatycznie zaznacza kolejną osobę z listy.

### Instrukcja krok po kroku (Rozdział 02)
1. Wybierz osobę z listy po lewej stronie, a następnie kliknij jej nazwisko lub inicjały na górnym pasku.
2. Uzupełnij klasę, numery telefonów lub adres e-mail (kilka adresów rozdziel średnikiem, np. `mama@poczta.pl; tata@poczta.pl`).
3. Jeśli trzeba, zaznacz status (`SFCH`, `MOPS` lub `Pracownik`) oraz wybierz dietę z listy (nowe diety dodasz przyciskiem `➕`).
4. Kliknij **💾 Zapisz dane** (pojawi się zielony napis „✅ Zapisano!”) albo **💾 Zapisz i następna ▶**, aby przejść od razu do kolejnego ucznia.

### Częste pytania (Rozdział 02)
- **Jak wpisać adres e-mail zarówno do mamy, jak i do taty jednego ucznia?**
  Wpisz oba adresy w polu e-mail i rozdziel je średnikiem, np. `mama@poczta.pl; tata@poczta.pl`. Program sam usunie zbędne spacje i wyśle rozliczenie na oba adresy naraz.
- **Co się stanie z uczniami, jeśli usunę dietę, którą mieli wcześniej wybraną?**
  Program pokaże ostrzeżenie z liczbą osób przypisanych do tej diety. Po potwierdzeniu automatycznie ustawi u wszystkich tych osób wartość `Brak`.
- **Jak wyłączyć wcześniej zaznaczony status (np. MOPS)?**
  Wejdź w profil ucznia i kliknij ponownie zaznaczony kafelek statusu, aby go odznaczyć, a następnie kliknij **💾 Zapisz dane**.
- **Jak najszybciej uzupełnić dane u kilkudziesięciu uczniów po kolei?**
  Użyj przycisku **💾 Zapisz i następna ▶** na dole profilu – jednym kliknięciem zapiszesz bieżącą osobę i przejdziesz do kolejnej z listy.

---

## Rozdział 03: Import danych z pliku Excel (.xlsx)

### Przygotowanie pliku Excel
Przycisk **📁 Importuj .xlsx** w lewym panelu pozwala wczytać uczniów, telefony, adresy e-mail oraz tygodniowy plan posiłków bezpośrednio z pierwszego arkusza pliku Excel. **Wiersze 1–2 to nagłówki**, a dane uczniów zaczynają się od **wiersza 3**.

#### Wzór układu 15 kolumn (A–O)

| Kolumna | Wiersz 1 (nagłówek) | Wiersz 2 (nagłówek) | Przykład (wiersz 3) |
|---|---|---|---|
| **A** | *(puste)* | `klasa` | `1A` |
| **B** | *(puste)* | `nazwisko i imię` *(wymagane)* | `Kowalski Jan` |
| **C** | *(puste)* | `numer do mamy` | `501100200` |
| **D** | *(puste)* | `numer do taty` | `501300400` |
| **E** | *(puste)* | `adres e-mail` | `jan.kowalski@szkola.pl` |
| **F** | `Poniedziałek` | `zupa` | `1` |
| **G** | *(puste)* | `II danie` | `1` |
| **H** | `Wtorek` | `zupa` | `1` |
| **I** | *(puste)* | `II danie` | `1` |
| **J** | `Środa` | `zupa` | `1` |
| **K** | *(puste)* | `II danie` | `1` |
| **L** | `Czwartek` | `zupa` | `1` |
| **M** | *(puste)* | `II danie` | `1` |
| **N** | `Piątek` | `zupa` | `1` |
| **O** | *(puste)* | `II danie` | `1` |

*(Gotowy plik wzoru `.xlsx` można pobrać ze strony w rozdziale 03 Podręcznika: `/wzor_importu_uczniow.xlsx`.)*

#### Obsługiwane układy kolumn
Program automatycznie rozpoznaje trzy rodzaje arkuszy:
1. **Pełny arkusz z e-mailem (15 kolumn, A–O)**:
   - **A**: klasa, **B**: nazwisko i imię *(pole wymagane – wiersz bez nazwiska jest pomijany)*, **C**: telefon do mamy, **D**: telefon do taty, **E**: adres e-mail (można podać kilka adresów oddzielonych średnikiem `;`, program sam usuwa zbędne spacje i przedrostek `mailto:`).
   - **F–O**: 10 kolumn posiłków od poniedziałku do piątku (dla każdego dnia osobno *zupa* i *II danie*).
2. **Starszy arkusz bez kolumny e-mail (14 kolumn)**: Kolumna e-mail jest wykrywana automatycznie, więc starsze pliki również działają poprawnie.
3. **Arkusz wyłącznie z danymi kontaktowymi (2–5 kolumn)**: Pozwala uzupełnić same klasy, telefony lub adresy e-mail bez zmieniania obiadów.

#### Jak wpisywać posiłki w komórkach

| Wartość w komórce Excela | Jak odczytuje to program |
|---|---|
| `1`, dowolna liczba dodatnia, `x`, `+`, `tak`, `yes` | Posiłek zaplanowany |
| `0`, liczba ujemna, `-`, `nie`, `no` | Brak posiłku |
| Pusta komórka | **Bez zmian** – nie nadpisuje istniejących obiadów *(chyba że zaznaczysz opcję „Puste komórki posiłków interpretuj jako 0”)* |

### Przebieg importu (2 kroki)

#### Krok 1 – wybór miesięcy i opcji bezpieczeństwa
- Wybierz **rok szkolny** (strzałkami `–` / `+`) i zaznacz **miesiące**, do których ma trafić grafik (np. cały rok szkolny IX–VI lub tylko bieżący miesiąc; dostępne skróty: **Tylko bieżący miesiąc**, **Cały rok szkolny**, **Zaznacz wszystkie**, **Odznacz wszystkie**). Miesiące wakacyjne (lipiec, sierpień) są wyraźnie oznaczone.
- W razie potrzeby włącz jedną z trzech opcji bezpieczeństwa opisanych poniżej (domyślnie wszystkie są wyłączone).

#### Krok 2 – wczytanie pliku i pasek postępu
- Wskaż plik `.xlsx` zapisany na komputerze.
- Program dopasowuje osoby po **nazwisku i imieniu** (wielkość liter nie ma znaczenia).
- W trakcie wczytywania widać **okno z paskiem postępu**, nazwiskiem aktualnie przetwarzanej osoby oraz etapem pracy.
- Po zakończeniu wyświetla się **podsumowanie**: ilu dodano nowych uczniów, ile profili uzupełniono, ile osób pominięto oraz dla ilu osób zaktualizowano lub zachowano obiady.

> **Co jest chronione automatycznie podczas importu?**
> - Dni oznaczone w Ustawieniach jako **wolne od szkoły** są zawsze pomijane (niezależnie od wybranych opcji).
> - Wcześniejsze **odwołania nieobecności** pozostają zachowane.
> - Puste komórki w kolumnach kontaktowych (klasa, telefony, e-mail) nigdy nie kasują danych już zapisanych w profilu.
> - *Uwaga: diety oraz statusy (`SFCH` / `MOPS` / `Pracownik`) nie są wczytywane z Excela – ustawia się je w profilu osoby.*

### Trzy opcje bezpieczeństwa importu

1. **⚡ Aktualizacja tylko istniejących uczniów**:
   - **Działanie**: Aktualizuje dane wyłącznie osobom, które są już zapisane w programie. Pozostałe nazwiska z pliku Excel są pomijane (nowi uczniowie nie są dodawani).
   - **Kiedy użyć**: Gdy dostajesz z sekretariatu listę całej szkoły (np. 500 uczniów), a chcesz zaktualizować dane tylko dla dzieci zapisanych na obiady.
2. **🔒 Tylko dodawaj nowe dane (nie zmieniaj istniejących)**:
   - **Działanie**: Nie nadpisuje żadnych danych, które uczeń już ma wpisane w programie (klasy, telefonów, e-maila ani obiadów w wybranym miesiącu). Dodaje nowych uczniów, uzupełnia wyłącznie puste pola i wpisuje obiady tylko osobom, które nie miały jeszcze grafiku w danym miesiącu.
   - **Kiedy użyć**: Gdy wprowadziłeś już własne poprawki w programie i chcesz bezpiecznie dograć tylko brakujące informacje z nowego pliku.
3. **🍽️ Puste komórki posiłków interpretuj jako 0**:
   - **Działanie**: Jeśli w pliku Excel wpisano tylko `1` przy wybranych dniach, a zamiast `0` zostawiono puste pola, ta opcja potraktuje puste komórki jako brak posiłku i wyzeruje obiady w te dni.

> **WAŻNE OSTRZEŻENIE:** Jeśli wgrywasz plik zawierający **tylko dane kontaktowe** (klasy, telefony, e-maile) bez wypełnionych kolumn posiłków, opcja **„Puste komórki posiłków interpretuj jako 0” MUSI pozostać odznaczona**. W przeciwnym razie program uzna puste pola za zera i wyzeruje dotychczasowe obiady uczniów w wybranych miesiącach!

### Instrukcja krok po kroku (Rozdział 03)
1. Pobierz gotowy wzór pliku `.xlsx` (lub przygotuj arkusz zgodnie z układem kolumn A–O).
2. Wpisz dane uczniów od wiersza 3 (pełny arkusz z posiłkami lub same dane kontaktowe) i zapisz plik.
3. W programie kliknij **📁 Importuj .xlsx** w lewym panelu.
4. W Kroku 1 zaznacz rok szkolny, wybrane miesiące i ewentualne opcje bezpieczeństwa, po czym kliknij **Dalej**.
5. W Kroku 2 wybierz swój plik `.xlsx`, poczekaj na zakończenie paska postępu i sprawdź raport podsumowujący.

### Częste pytania (Rozdział 03)
- **Co się stanie, jeśli w pliku Excel komórka z posiłkiem jest pusta?**
  Domyślnie program nie zmienia zapisanych wcześniej obiadów ucznia. Puste komórki wyzerują obiady tylko wtedy, gdy celowo włączysz opcję „Puste komórki posiłków interpretuj jako 0”.
- **O czym pamiętać przy wgrywaniu pliku z samymi telefonami i adresami e-mail?**
  Opcja „Puste komórki posiłków interpretuj jako 0” musi być wtedy WYŁĄCZONA. W przeciwnym razie brak posiłków w pliku wyzerowałby dotychczasowe obiady w wybranych miesiącach.
- **Czy import z Excela może wpisać posiłki w dni wolne od szkoły?**
  Nie. Dni oznaczone w Ustawieniach jako wolne od szkoły są podczas importu zawsze pomijane, niezależnie od zaznaczonych opcji.
- **Czy pusta komórka w kolumnie telefonu albo e-maila skasuje numer już zapisany u ucznia?**
  Nie. Puste komórki w kolumnach klasy, telefonów i adresu e-mail są zawsze pomijane i nigdy nie czyszczą istniejących danych.

---

## Rozdział 04: Planowanie posiłków i historia zmian

### Trzy tryby w oknie „Zmień dane”
Aby szybko zmienić plan posiłków albo odwołać kilka dni naraz dla wybranej osoby, kliknij przycisk **✏️ Zmień dane** na górnym pasku. Okno ma trzy zakładki (tryby pracy) przełączane na górze.

> **Wskazówka:** Po otwarciu okna program automatycznie podpowiada aktualny tygodniowy rozkład obiadów tego ucznia z bieżącego miesiąca – wystarczy go lekko poprawić i zapisać.

#### Tryb A – Planowane (jeden miesiąc)
Służy do ustawienia lub zmiany planu posiłków na jeden konkretny miesiąc:
- **Lewa kolumna (szablon tygodniowy Pn–Pt)**: Zaznaczasz zupę i/lub drugie danie dla poszczególnych dni tygodnia albo używasz gotowych przycisków **Pełne obiady**, **Tylko zupy**, **Tylko drugie dania**, **Wyczyść**. Kliknięcie **Zastosuj szablon** wypełnia cały miesiąc.
- **Prawa kolumna (pojedyncze dni miesiąca)**: Możesz poprawić konkretne daty ręcznie (np. dodać jedną zupę w środę) lub użyć przycisków **Zaznacz wszystkie** / **Wyczyść wszystkie**. Pod każdym dniem widać skrót (*„Zupa + II danie”*, *„Tylko zupa”*, *„Tylko II danie”*, *„Brak planu”*).
- Dni wolne od szkoły są wyszarzone z oznaczeniem „Wolne od szkoły” i nie można ich edytować.

#### Tryb B – Odwołane (masowe odwoływanie w miesiącu)
Służy do szybkiego odwołania posiłków wybranego ucznia w danym miesiącu (np. przy dłuższej chorobie lub wyjeździe do sanatorium):
- Dostępny jest szablon tygodniowy odwołań (Pn–Pt) oraz przyciski **Odwołaj wszystkie zaplanowane** i **Wyczyść wszystkie odwołania**.
- Nad każdym dniem widać informację, co było zaplanowane (`Plan: ...`).
- W dniach bez zaplanowanego posiłku pole odwołania jest zablokowane – nie da się odwołać posiłku, którego nie ma.

#### Tryb C – Wiele miesięcy (cały semestr lub rok szkolny)
Pozwala ustawić stały tygodniowy rozkład posiłków i zapisać go od razu na kilka lub wszystkie miesiące roku szkolnego:
- Wybierasz **rok szkolny** (strzałkami `–` / `+`) i zaznaczasz miesiące na siatce (IX–VI) lub używasz skrótów: **Tylko bieżący miesiąc**, **Cały rok szkolny**, **Zaznacz wszystkie**, **Odznacz wszystkie**.
- Ustawiasz szablon tygodniowy Pn–Pt i zapisujesz.
- **Ochrona wcześniejszych odwołań**: Zmiana planu na wiele miesięcy **nie kasuje** zgłoszonych wcześniej nieobecności – odwołanie pozostaje tam, gdzie posiłek nadal jest w planie.

### Podsumowanie na żywo i dni wolne
- **Licznik w stopce okna**: Podczas zaznaczania lub odznaczania posiłków na dole okna od razu przelicza się liczba zup, drugich dań oraz łączna kwota w zł.
- **Automatyczne pomijanie dni wolnych**: Zapis planu (zarówno w trybie jednego miesiąca, jak i wielu miesięcy) zawsze omija dni wolne od szkoły. W trybie wielomiesięcznym na dole pojawia się żółty pasek z informacją, ile dni wolnych przypada w zaznaczonym okresie.

### Historia zmian planu posiłków
Pod tabelą ewidencji każdego ucznia znajduje się przycisk **🕒 Zobacz historię zmian**. Pokazuje on wszystkie korekty planu posiłków wprowadzone **w trakcie trwania wybranego miesiąca**.

#### Co widać w historii zmian
- **Podsumowanie na górze okna**: Łączny bilans dodanych i usuniętych zup oraz drugich dań w danym miesiącu (np. `+3 zupy, -1 drugie danie`).
- **Lista chronologiczna**: Każdy wpis zawiera datę i godzinę (`dd.MM.rrrr, GG:MM`), rodzaj operacji (*Szablon tygodniowy*, *Edycja dni*, *Tabela ewidencji*) oraz łączną zmianę zup i drugich dań.
- Zamiast rozbijać jedną akcję na kilkanaście wierszy (osobno dla każdego dnia), program zapisuje **jeden zbiorczy wpis** dla całej operacji, dzięki czemu lista jest krótka i czytelna.

#### Czego historia nie obejmuje
- **Odwołań nieobecności** – te są widoczne bezpośrednio w czerwonym wierszu tabeli ewidencji.
- **Importu z pliku Excel** oraz **masowych odwołań po klasach**.
- Zmian wprowadzanych z wyprzedzeniem na inne miesiące kalendarzowe (np. we wrześniu na październik) – historia dotyczy korekt robionych na bieżąco w trakcie danego miesiąca.

### Instrukcja krok po kroku (Rozdział 04)
1. Wybierz ucznia z listy po lewej i kliknij przycisk **✏️ Zmień dane** na górnym pasku.
2. Wybierz odpowiednią zakładkę na górze okna: **Planowane** (jeden miesiąc), **Odwołane** lub **Wiele miesięcy**.
3. Ustaw szablon tygodniowy (np. **Pełne obiady**, **Tylko zupy**) albo zaznacz konkretne dni w kalendarzu.
4. Sprawdź wyliczoną liczbę posiłków i kwotę na dole okna, a następnie kliknij **Zapisz zmiany**.
5. Aby sprawdzić historię korekt planu w bieżącym miesiącu, kliknij **🕒 Zobacz historię zmian** pod tabelą ucznia.

### Częste pytania (Rozdział 04)
- **Czy zmiana planu w trybie „Wiele miesięcy” skasuje wcześniej wpisane odwołania ucznia?**
  Nie. Wcześniejsze odwołania są zachowywane we wszystkich dniach, w których posiłek nadal pozostaje zaplanowany.
- **Co dokładnie trafia do okna „Zobacz historię zmian”?**
  Wszystkie zmiany planu posiłków (dodane i usunięte zupy oraz drugie dania) wprowadzone w trakcie danego miesiąca w tabeli lub w oknie „Zmień dane”, wraz z datą, godziną i rodzajem operacji.
- **Dlaczego przy odwoływaniu w oknie „Zmień dane” część dni jest nieaktywna?**
  Nie można odwołać posiłku w dniu, w którym uczeń nie miał go zaplanowanego albo w dniu wolnym od szkoły. Takie pola są zablokowane automatycznie.

---

## Rozdział 05: Odwoływanie obiadów dla całych klas

### Kiedy używać tego modułu
Moduł **🏫 Zmień dane po klasach** (dostępny na górnym pasku w widoku **Dane zbiorcze**) pozwala w jednym miejscu odwołać obiady wszystkim uczniom wybranej klasy w jednym dniu lub w kilku wybranych dniach miesiąca (np. wycieczka, wyjście edukacyjne, rekolekcje) – bez otwierania karty każdego dziecka z osobna.

### Wybór klasy i dni nieobecności
- **Lista klas po lewej**: Wszystkie klasy ułożone alfabetycznie wraz z liczbą przypisanych uczniów.
- **Lista dni miesiąca po prawej**: Przy każdym dniu roboczym widać, ilu uczniów z tej klasy ma zaplanowany obiad (np. *„14 uczniów ma zaplanowane obiady”*).
  - Jeśli nikt z klasy nie ma w danym dniu zaplanowanego posiłku (*„Brak zaplanowanych obiadów”*), pole odwołania jest zablokowane.
  - Dni wolne od szkoły są nieaktywne i pomijane.
  - Dzień wyświetla się jako już odwołany tylko wtedy, gdy **wszyscy** uczniowie tej klasy mający tego dnia plan mają go odwołany.
- **Przyciski szybkiej akcji**:
  - **Odwołaj wszystkie dni** – zaznacza wszystkie dni robocze w miesiącu dla wybranej klasy.
  - **Przywróć wszystkie dni** – odznacza wszystkie dni robocze w miesiącu.

### Jak działają zapisane odwołania
Zmiany widać na żywo przed zapisaniem, a wprowadza się je jednym kliknięciem przycisku **Zapisz odwołania**:
- **Wierność planu każdego dziecka**: Program odwołuje dokładnie to, co dane dziecko miało zaplanowane (jeśli miało tylko zupę – odwoła tylko zupę; jeśli pełny obiad – odwoła oba dania). Plan posiłków pozostaje nietknięty, zmieniają się tylko odwołania i kwota do zapłaty.
- **Bezpieczne przywracanie dnia**: Odznaczenie dnia przywraca posiłki **wyłącznie wtedy, gdy wcześniej cała klasa miała odwołane obiady w tym dniu** (pole było zaznaczone przy otwarciu okna).
- **Ochrona indywidualnych odwołań**: Niezaznaczone dni, w których tylko pojedynczy uczniowie mieli zgłoszoną nieobecność (np. chorobę), **nigdy nie są nadpisywane ani czyszczone** przy zapisie odwołań dla klasy.
- **Brak podwójnych odwołań**: Nie da się odwołać tego samego posiłku dwa razy – ponowne odznaczenie dnia po prostu przywraca posiłek.
- **Wyjątki w klasie**: Jeśli 1–2 dzieci z klasy nie jedzie na wycieczkę i zostaje na obiedzie, po odwołaniu całej klasy wejdź w tabelę tego ucznia i skasuj mu odwołanie z danego dnia.

> **Ochrona indywidualnych nieobecności:** Zapisując odwołania dla wybranej klasy (lub używając przycisku **Przywróć wszystkie dni**), wcześniejsze pojedyncze odwołania z powodu choroby są bezpieczne – program nigdy nie czyści dni, w których odwołanie dotyczyło tylko części uczniów.

### Instrukcja krok po kroku (Rozdział 05)
1. Przejdź do widoku **Dane zbiorcze** (przycisk w lewym panelu) i kliknij **🏫 Zmień dane po klasach** na górnym pasku.
2. Wybierz odpowiednią klasę z listy po lewej stronie.
3. Zaznacz dni nieobecności klasy (albo kliknij **Odwołaj wszystkie dni** / **Przywróć wszystkie dni**).
4. Kliknij **Zapisz odwołania** – program automatycznie naniesie odpisy u wszystkich uczniów tej klasy, którzy mieli zaplanowane obiady.

### Częste pytania (Rozdział 05)
- **Co jeśli jedno dziecko z klasy ma wykupione tylko zupy, a inne pełne obiady?**
  Każdemu uczniowi odwołane zostanie dokładnie to, co miał zaplanowane na dany dzień – bez ręcznego sprawdzania.
- **Co zrobić, jeśli dwoje dzieci z klasy nie jedzie na wycieczkę i zje obiad w szkole?**
  Najpierw odwołaj dzień dla całej klasy, a potem otwórz na liście po lewej te dwoje dzieci i usuń u nich odwołanie w tym jednym dniu.
- **Jak cofnąć odwołanie, gdy wycieczka została przełożona?**
  Otwórz **🏫 Zmień dane po klasach**, wybierz klasę, odznacz dany dzień i kliknij **Zapisz odwołania**.

---

## Rozdział 06: Dane zbiorcze dla kuchni i filtr diet

### Widok zapotrzebowania całej szkoły
Przycisk **Dane zbiorcze** w lewym panelu wyświetla łączną liczbę posiłków dla wszystkich uczniów i pracowników placówki w wybranym miesiącu.
- Układ tabeli jest taki sam jak u pojedynczego ucznia (dni robocze, rozbicie na zupę i II danie, przypięte kolumny boczne, podsumowanie **Razem** po prawej).
- Komórki w tym widoku są **tylko do odczytu** – niczego nie zmienisz tu przypadkiem.
- W wierszu **Wykonane** (zielonym) widać dokładną liczbę zup i drugich dań do wydania każdego dnia po uwzględnieniu odwołań i dni wolnych.

### Filtrowanie według diety
W prawym górnym rogu widoku zbiorczego znajduje się rozwijana lista wyboru diety:
- Domyślnie wybrana jest opcja **📊 Dane zbiorcze (wszyscy)** – pokazuje łączną liczbę porcji dla całej szkoły.
- Wybranie konkretnej diety (np. **🥗 Dieta: Bezglutenowa**, **Dieta: Wegetariańska**, **Dieta: Brak**) natychmiast przelicza całą tabelę wyłącznie dla osób korzystających z tej diety.
- Nagłówek tabeli aktualizuje nazwę i wyświetla licznik osób, np. `Osób na diecie: 8 (z 120)`.
- **Spójny eksport do Excela**: Jeśli przy włączonym filtrze diety klikniesz **📊 Eksport danych**, wygenerowany plik Excel będzie zawierał wyłącznie osoby na wybranej diecie.

### Zbiorcza historia zmian
Pod tabelą danych zbiorczych znajduje się przycisk **🕒 Zobacz historię zmian**. Otwiera on zbiorczy wykaz wszystkich korekt planu posiłków wykonanych w bieżącym miesiącu w całej szkole:
- **Wiersz szkolny na górze**: Pokazuje łączny bilans dodanych i usuniętych zup oraz drugich dań w całej placówce oraz liczbę osób ze zmianami (`Osób ze zmianami: N`).
- **Jeden wiersz na osobę**: Dla każdego ucznia wyświetla się skrócona suma netto (`Imię i nazwisko`, `Zupy (+ / −)`, `Drugie dania (+ / −)`), bez rozbijania na pojedyncze dni.
- **Tylko osoby ze zmianami**: Uczniowie, u których nic się nie zmieniło, nie są pokazywani na liście.
- **Wyszukiwarka**: Pozwala szybko przefiltrować listę po nazwisku lub klasie.
- **Podgląd szczegółów**: **Dwukrotne kliknięcie** wiersza wybranej osoby otwiera jej szczegółową, chronologiczną historię zmian z dokładnymi datami i godzinami.

### Instrukcja krok po kroku (Rozdział 06)
1. Kliknij przycisk **Dane zbiorcze** w lewym panelu nad listą uczniów.
2. Odczytaj dzienne liczby zup i drugich dań do przygotowania przez kuchnię (wiersz **Wykonane**).
3. Aby sprawdzić porcje specjalne, rozwiń listę w prawym górnym rogu i wybierz konkretną dietę – tabela i licznik osób przeliczą się od razu.
4. Kliknij **🕒 Zobacz historię zmian** pod tabelą, aby sprawdzić bilans korekt w całej szkole (dwukrotne kliknięcie osoby pokaże jej szczegóły).

### Częste pytania (Rozdział 06)
- **Jak szybko sprawdzić, ile obiadów bezglutenowych lub wegetariańskich trzeba dziś wydać?**
  W widoku **Dane zbiorcze** rozwiń listę w prawym górnym rogu i wybierz nazwę diety. Tabela natychmiast pokaże liczbę porcji wyłącznie dla osób na tej diecie.
- **Czy mogę wyeksportować do Excela listę tylko dla jednej diety?**
  Tak. Wybierz tę dietę w filtrze w prawym górnym rogu, a następnie kliknij **📊 Eksport danych**.
- **Dlaczego w zbiorczej historii zmian nie widać wszystkich uczniów szkoły?**
  Dla przejrzystości program pokazuje tam wyłącznie osoby, u których w danym miesiącu faktycznie zmieniono plan posiłków.

---

## Rozdział 07: Wiadomości e-mail i edytor szablonów

### Wysyłka pojedyncza do rodzica
Okno pojedynczej wiadomości otworzysz na dwa sposoby: przyciskiem **✉️ Wyślij e-mail** na górnym pasku (gdy wybrany jest uczeń) albo przyciskiem **✉️ Napisz wiadomość** w profilu ucznia.

#### Automatyczna kwota i termin płatności
Program sam uzupełnia dane wybranego dziecka i miesiąca:
- **Kwota do zapłaty**: Liczona jest z posiłków wykonanych (wydanych). Jeśli w danym miesiącu wykonanie wynosi jeszcze `0 zł` (np. rozliczenie wysyłane z góry), program automatycznie podstawia kwotę za posiłki zaplanowane.
- **Termin płatności**: Wyznaczany jest na podstawie dnia ustawionego w Ustawieniach (domyślnie `10.` dzień miesiąca). Jeśli ten dzień w bieżącym miesiącu już minął, program sam podpowiada termin **za 7 dni od dziś**.
- Przed wysłaniem możesz dowolnie poprawić temat i treść, a przycisk **🔄 Resetuj** przywraca oryginalny tekst wybranego szablonu. Wiadomość wysyłana jest jako czysty tekst.

#### Wiele adresów e-mail dla jednego ucznia
- W polu odbiorcy możesz wpisać kilka adresów **oddzielonych średnikiem (`;`)**, np. `mama@poczta.pl; tata@poczta.pl`.
- Program sam usuwa zbędne spacje i duplikaty oraz wysyła wiadomość na wszystkie wpisane adresy (działa przez SMTP, Microsoft 365 i Outlook).
- Jeśli w oknie wysyłki wpiszesz lub poprawisz adres e-mail, program **automatycznie zapisze go w profilu ucznia** (także w trybie Outlook).

### Wysyłka seryjna (masowa)
Dostępna w widoku **Dane zbiorcze** po kliknięciu **✉️ Wyślij e-mail seryjnie**. Pozwala wysłać spersonalizowane wiadomości do całej szkoły lub wybranej klasy naraz.

#### Filtrowanie i zaznaczanie odbiorców
- **Filtr klasy**: Lista wszystkich klas oraz opcje **„Wszystkie klasy”** i **„Brak klasy”**.
- **Wyszukiwarka**: Szuka po nazwisku ucznia lub adresie e-mail.
- **Tylko z adresem e-mail**: Ukrywa osoby bez wpisanego adresu (osoby z adresem są domyślnie zaznaczone; przy braku adresu widać ostrzeżenie `⚠️ Brak adresu e-mail`).
- **Przyciski szybkiego wyboru**: **Zaznacz wszystkich**, **Odznacz wszystkich**, **Zaznacz tylko z e-mailem**. Przyciski działają na aktualnie widoczną (przefiltrowaną) listę, a licznik pokazuje, ile wiadomości zostanie wysłanych.

#### Pasek postępu i statusy wysyłki
- Podczas wysyłania widać pasek postępu (np. `Wysyłanie 45 z 120: Kowalski Jan…`) oraz status przy każdym uczniu:
  - `Oczekuje` – czeka na wysłanie,
  - `Wysyłanie...` – właśnie wysyłany,
  - `✓ Wysłano` – wysłano pomyślnie (zielony),
  - `❌ Błąd` – niepowodzenie (czerwony; po najechaniu myszką dymek pokazuje dokładną przyczynę błędu),
  - `Pominięto (brak e-maila)` – osoba zaznaczona, ale bez adresu w profilu.
- Program robi krótkie przerwy między wiadomościami, aby serwer pocztowy nie zablokował wysyłki jako spamu.
- W każdej chwili możesz bezpiecznie zatrzymać wysyłkę przyciskiem **Przerwij wysyłanie** (zatrzymuje proces po bieżącej wiadomości).

> **Ważne:** Wysyłka seryjna działa wyłącznie w trybach automatycznych (**SMTP** lub **Microsoft 365**). Program **Outlook** jest przeznaczony wyłącznie do wysyłki pojedynczej.

### Edytor szablonów wiadomości
W oknie wysyłki (zarówno pojedynczej, jak i seryjnej) tuż obok listy wyboru szablonu znajduje się przycisk **✏️ Edytuj szablony**. Przełącza on bieżące okno w wbudowany **Edytor szablonów wiadomości** (do wysyłki wracasz przyciskiem **◀ Powrót do wysyłki**).

#### Gotowe wzory, tworzenie nowych i edycja starych
Domyślnie program zawiera 4 gotowe szablony:
1. ⏳ **Zbliżający się termin płatności** (przypomnienie z kwotą, terminem, kontem i tytułem przelewu),
2. ⚠️ **Powiadomienie o zaległej płatności** (pilne upomnienie o zaległej wpłacie),
3. 📋 **Miesięczne rozliczenie obiadów** (szczegółowe zestawienie wydanych i odwołanych zup/drugich dań oraz kwoty),
4. ✍️ **Własna wiadomość** (szablon z nagłówkiem i podpisem do wpisania dowolnej treści).

Możesz je dowolnie zmieniać oraz dodawać własne:
- **Tworzenie nowego szablonu**: Kliknij **+ Nowy szablon** w lewym panelu, wybierz ikonę, wpisz nazwę (widoczną na liście wyboru), wzór tematu oraz wzór treści, a następnie kliknij **💾 Zapisz zmiany**.
- **Edycja istniejącego szablonu**: Wybierz szablon z listy po lewej stronie, popraw jego nazwę, ikonę, temat lub treść i kliknij **💾 Zapisz zmiany**.
- **Usuwanie szablonu**: Przycisk **🗑 Usuń szablon** kasuje wybrany wzór po potwierdzeniu (program nie pozwoli usunąć ostatniego szablonu na liście).
- **Przywracanie fabrycznych wzorów**: Przycisk **🔄 Przywróć domyślne** w prawym górnym rogu przywraca oryginalny zestaw 4 szablonów (po potwierdzeniu).
- **Ochrona niezapisanych zmian**: Jeśli zmienisz tekst szablonu i spróbujesz przejść do innego wzoru albo wrócić do wysyłki bez zapisania, program zapyta, czy zapisać zmiany.
- **Trwały zapis w bazie**: Wszystkie szablony zapisują się w bazie danych (SQLite lub PostgreSQL), są od razu dostępne w wysyłce pojedynczej i seryjnej, a także przenoszone w narzędziu **🔀 Przenieś dane**.

#### Znaczniki automatyczne (13 sztuk) i podpowiedzi (`Tab`)
Znaczniki w nawiasach kwadratowych to pola, które program **sam podmienia** na właściwe dane ucznia przed wysłaniem wiadomości. Wszystkie rozpoznane znaczniki są wyróżnione w tekście wyraźnym **kolorem niebiesko-fioletowym (indygo)**, więc od razu odróżniają się od zwykłego tekstu.

Dwa sposoby wstawiania znacznika w temacie lub treści:
1. **Kliknięciem** – w edytorze szablonów kliknij wybrany znacznik na dolnym pasku *„Dostępne znaczniki automatyczne”*.
2. **Z klawiatury (klawisz `Tab`)** – wpisz znak `[` (albo początek nazwy, np. `[kw`, `[naz`, `[mies` – działa też bez polskich znaków). Przy kursorze pojawi się lista podpowiedzi; naciśnij `Tab` lub `Enter`, aby wstawić wybrany znacznik (`↑`/`↓` zmienia pozycję, `Esc` zamyka listę).

| # | Znacznik | Co program wstawi automatycznie |
|---|---|---|
| 1 | `[nazwisko i imię ucznia]` | Nazwisko i imię dziecka |
| 2 | `[klasa]` | Klasa ucznia (lub „brak klasy”) |
| 3 | `[miesiąc]` | Wybrany miesiąc rozliczeniowy |
| 4 | `[kwota do zapłaty]` | Wyliczona kwota w zł |
| 5 | `[termin płatności]` | Wyznaczona data płatności |
| 6 | `[numer konta]` | Numer konta bankowego szkoły z Ustawień |
| 7 | `[podpis nadawcy]` | Podpis nadawcy z Ustawień (domyślnie *Stołówka Szkolna*) |
| 8 | `[liczba wydanych posiłków]` | Łączna liczba wydanych zup i drugich dań |
| 9 | `[zupy wydane]` | Liczba wydanych zup |
| 10 | `[drugie dania wydane]` | Liczba wydanych drugich dań |
| 11 | `[liczba odwołanych posiłków]` | Łączna liczba odwołanych posiłków |
| 12 | `[zupy odwołane]` | Liczba odwołanych zup |
| 13 | `[drugie dania odwołane]` | Liczba odwołanych drugich dań |

### Tryby wysyłki poczty (Outlook, SMTP, Microsoft 365)
Sposób wysyłki konfiguruje się w **⚙️ Ustawienia → Ustawienia wiadomości e-mail**:

#### Tryb półautomatyczny – Microsoft Outlook
- Program otwiera zainstalowany na komputerze Microsoft Outlook z gotowym odbiorcą, tematem i wyliczoną treścią – wystarczy kliknąć „Wyślij” w Outlooku.
- Nie trzeba wpisywać haseł ani adresów serwerów pocztowych. Opcje IMAP i kopii BCC są ukryte, ponieważ Outlook sam zapisuje wysłane wiadomości.
- Przycisk **„Sprawdź domyślny program pocztowy w systemie Windows”** ułatwia sprawdzenie ustawień systemu.

#### Tryb automatyczny – SMTP i Microsoft 365
Wysyła wiadomości w tle (pojedynczo i seryjnie) bez otwierania programu pocztowego:
- **Protokół SMTP**: Działa z pocztą szkolną, Gmail (wymaga **16-znakowego hasła aplikacji Google**), home.pl, nazwa.pl itp. Wpisuje się host, port, adres e-mail, hasło (z ikoną podglądu 👁) i szyfrowanie SSL/TLS.
- **Microsoft 365 (Graph API)**: Wysyłka ze szkolnego konta Microsoft 365 za pomocą kluczy aplikacji z Microsoft Entra / Azure AD (*Tenant ID*, *Client ID*, *Client Secret* z uprawnieniem aplikacji **`Application: Mail.Send`**) – bez podawania osobistego hasła intendenta.
- **Przyciski testowe**: Przed wysyłką do rodziców kliknij **✈️ Wyślij e-mail testowy** (SMTP) lub **🏢 Wyślij test przez Microsoft 365**, aby sprawdzić poprawność ustawień.

### Kopie wysłanych wiadomości i bezpieczeństwo haseł
- **Zapis w folderze „Wysłane” (IMAP)**: W trybie automatycznym program domyślnie zapisuje kopię każdej wysłanej wiadomości na serwerze pocztowym w folderze *Elementy wysłane* (jako przeczytaną; przy wysyłce seryjnej używa jednej wspólnej sesji IMAP). Jeśli nie wpiszesz osobnego adresu serwera IMAP, program wyprowadzi go sam z adresu SMTP (np. `smtp.szkola.pl` → `imap.szkola.pl`).
- **Ukryta kopia (BCC / UDW)**: Opcja (domyślnie wyłączona) przesyłająca ukrytą kopię każdej wiadomości na Twoją skrzynkę – przydatna, jeśli szkolny serwer nie obsługuje IMAP.
- **Podpis nadawcy**: Pole *„Nazwa nadawcy / Twój podpis”* (domyślnie *Stołówka Szkolna*) wstawiane automatycznie na końcu wiadomości.
- **Ściśle lokalne i szyfrowane hasła**: Hasło poczty oraz klucze Microsoft 365 zapisywane są **wyłącznie lokalnie na tym komputerze** w pliku `%USERPROFILE%\Dinner_App\email_config.json` i automatycznie **szyfrowane mechanizmem systemu Windows (Windows DPAPI)**. Nigdy nie trafiają do bazy danych – inni pracownicy w sieci nie mają do nich dostępu.

### Instrukcja krok po kroku (Rozdział 07)
1. Aby wysłać wiadomość do jednego rodzica, kliknij **✉️ Napisz wiadomość** w profilu ucznia (lub **✉️ Wyślij e-mail** na górnym pasku). Aby wysłać wiadomości masowo, otwórz **Dane zbiorcze** i kliknij **✉️ Wyślij e-mail seryjnie**.
2. Wybierz szablon z listy. Jeśli chcesz zmienić jego treść na stałe lub utworzyć nowy wzór, kliknij **✏️ Edytuj szablony**, wprowadź zmiany (możesz klikać znaczniki na dolnym pasku lub wpisać `[` i nacisnąć `Tab`), zapisz je (**💾 Zapisz zmiany**) i kliknij **◀ Powrót do wysyłki**.
3. W wysyłce seryjnej wybierz odbiorców za pomocą filtru klasy lub przycisku **Zaznacz tylko z e-mailem**.
4. Sprawdź termin płatności i kliknij przycisk wysyłki – w trybie seryjnym obserwuj pasek postępu i statusy na żywo.

### Częste pytania (Rozdział 07)
- **Czy własne lub zmienione szablony e-mail trzeba tworzyć osobno dla wysyłki pojedynczej i seryjnej?**
  Nie. Wszystkie szablony zapisują się w bazie danych i są od razu widoczne zarówno w oknie wysyłki pojedynczej, jak i seryjnej.
- **Co zrobić, jeśli przez pomyłkę zepsuję treść domyślnego szablonu?**
  W edytorze szablonów kliknij przycisk **🔄 Przywróć domyślne** w prawym górnym rogu – po potwierdzeniu program przywróci oryginalne 4 szablony. Jeśli chcesz cofnąć tylko jednorazową poprawkę przed wysłaniem, użyj przycisku **🔄 Resetuj**.
- **Skąd program bierze kwotę do zapłaty na początku miesiąca, gdy posiłki wykonane wynoszą 0 zł?**
  Jeśli w wybranym miesiącu nie ma jeszcze posiłków wykonanych (`0 zł`), program automatycznie podstawia kwotę z posiłków zaplanowanych.
- **Czy inni pracownicy podłączeni do wspólnej bazy zobaczą hasło do mojej poczty?**
  Nie. Ustawienia poczty zapisują się wyłącznie na Twoim komputerze (w folderze profilu użytkownika), a hasła i klucze są szyfrowane przez system Windows i nigdy nie trafiają do bazy danych.

---

## Rozdział 08: Eksport raportów do Excela (.xlsx)

### Karty podsumowania przed eksportem
Przycisk **📊 Eksport danych** na górnym pasku otwiera okno eksportu. Zanim zapiszesz plik, u góry okna zobaczysz trzy karty podsumowania z liczbą sztuk oraz kwotami w zł dla posiłków:
- 🔵 **Planowanych**,
- 🔴 **Odwołanych**,
- 🟢 **Do zapłaty (Wykonanych)**.

### Trzy rodzaje raportów Excel
Dostępny rodzaj raportu zależy od tego, czy klikniesz **📊 Eksport danych** w widoku jednego ucznia, czy w widoku **Dane zbiorcze**:

1. **Ewidencja pojedynczego ucznia (1:1)**:
   - Tworzy arkusz będący wierną kopią tabeli ucznia z programu.
   - Zawiera nazwisko, klasę, miesiąc, podział na zupę i II danie, wiersze *Planowane*, *Odwołane*, *Wykonane*, dni wolne na żółto oraz podsumowanie w kolumnie *Razem*.
   - Program sam podpowiada nazwę pliku, np. `Kowalski_Jan_09.2026.xlsx`.
2. **Raport zbiorczy – podsumowanie łączne**:
   - Lista wszystkich osób (ułożona alfabetycznie) z kolumnami: **klasa**, **nazwisko i imię**, **zupa**, **drugie danie**, **razem (zł)**.
   - **Kolory statusów**: Komórka z nazwiskiem jest automatycznie pokolorowana według statusu – **zielony** (`SFCH`), **pomarańczowy** (`MOPS`), **niebieski** (`Pracownik`), białe tło dla pozostałych osób.
   - Na dole tabeli znajduje się wiersz **Łącznie** z sumą posiłków i kwot dla całej placówki.
   - Osoby bez żadnego posiłku w danym miesiącu nie są umieszczane w zestawieniu, a dni wolne są wykluczone z wyliczeń.
3. **Raport zbiorczy – szczegółowy rozkład na dni**:
   - Pełna tabela: osoby w wierszach, wszystkie dni robocze miesiąca w kolumnach z podziałem na zupę i drugie danie.
   - Zawiera kolorowe oznaczenia statusów (`SFCH` / `MOPS` / `Pracownik`), żółte kolumny dla dni wolnych, kolumnę *Razem* oraz dzienne sumy na dole arkusza.

### Eksport dla wybranej diety
Jeżeli w widoku **Dane zbiorcze** włączysz filtr konkretnej diety (np. *Dieta: Bezglutenowa*), kliknięcie **📊 Eksport danych** zapisze raport obejmujący **wyłącznie osoby na tej diecie** (nazwa diety zostanie też automatycznie dopisana do nazwy pliku).

### Instrukcja krok po kroku (Rozdział 08)
1. Otwórz wybranego ucznia (dla raportu indywidualnego) albo widok **Dane zbiorcze** (dla raportu całej szkoły lub jednej diety).
2. Kliknij przycisk **📊 Eksport danych** na górnym pasku.
3. Sprawdź liczby i kwoty na kartach podsumowania w oknie eksportu.
4. Wybierz wariant raportu (*Podsumowanie łączne* lub *Szczegółowy rozkład na dni*), kliknij **Eksportuj do pliku Excel** i wskaż miejsce zapisu.

### Częste pytania (Rozdział 08)
- **Jak w wyeksportowanym pliku Excel rozpoznać uczniów z MOPS, SFCH oraz pracowników?**
  W raportach zbiorczych komórka z nazwiskiem jest pokolorowana automatycznie: zielony oznacza `SFCH`, pomarańczowy `MOPS`, a niebieski `Pracownika`.
- **Czy plik .xlsx otworzy się w darmowym LibreOffice Calc albo w Arkuszach Google?**
  Tak. Pliki zapisywane są w standardowym formacie `.xlsx` obsługiwanym przez Microsoft Excel, LibreOffice Calc i Arkusze Google.
- **Dlaczego w raporcie zbiorczym brakuje kilku uczniów z mojej listy?**
  Aby nie zaśmiecać zestawień dla księgowości, osoby bez żadnego posiłku w wybranym miesiącu nie są dodawane do raportu zbiorczego.

---

## Rozdział 09: Ustawienia, cennik i dni wolne

### Układ panelu Ustawienia
Panel **⚙️ Ustawienia** (otwierany z lewego panelu) zawiera **8 rozwijanych kart** – kliknij nagłówek wybranej sekcji, aby ją rozwinąć:
1. **Cennik obiadów**,
2. **Dane do przelewu i płatności**,
3. **Ustawienia wiadomości e-mail** *(patrz Rozdział 07)*,
4. **Dni wolne od szkoły**,
5. **Baza danych** *(patrz Rozdział 11)*,
6. **Przejście na nowy rok szkolny** *(patrz Rozdział 10)*,
7. **Resetowanie wszystkich danych**,
8. **O aplikacji**.

Na dole panelu znajdują się dwa przyciski: **Powrót** (zamyka Ustawienia bez zapisywania zmian) oraz **💾 Zamknij i zapisz** (zapisuje parametry i od razu przelicza dane w programie).

### Cennik obiadów i dane do przelewu
- **Stawki za posiłki**: Osobna cena za **zupę** (domyślnie `5,00 zł`) i **drugie danie** (domyślnie `15,00 zł`). Można wpisywać kwoty z kropką lub przecinkiem. Po kliknięciu **💾 Zamknij i zapisz** wszystkie sumy w programie przeliczają się od razu.
- **Numer rachunku bankowego**: Konto szkoły automatycznie podstawiane do szablonów e-mail w miejscu znacznika `[numer konta]`.
- **Domyślny dzień płatności**: Dzień miesiąca (domyślnie `10`), na podstawie którego program podpowiada termin płatności w wiadomościach do rodziców.

### Kalendarz dni wolnych od szkoły
Sekcja **Dni wolne od szkoły** służy do zaznaczania świąt, ferii, przerw świątecznych i dni dyrektorskich dla całej placówki jednocześnie.

#### Oznaczanie i usuwanie dni wolnych
- Kliknij wybrany dzień w kalendarzu, aby oznaczyć go jako wolny (pojawi się żółte tło i napis **„Wolne”**). Ponowne kliknięcie cofa oznaczenie.
- **Blokada weekendów**: Soboty i niedziele są nieklikalne – nie można ich przypadkiem dodać jako dni wolne od szkoły.
- **Lista pod kalendarzem**: Pod kalendarzem widać wykaz wszystkich dni wolnych w przeglądanym miesiącu z przyciskiem `✕` przy każdej dacie oraz przycisk **Wyczyść dni wolne w tym miesiącu** usuwający wszystkie oznaczenia z danego miesiąca.

#### Bezpieczne ukrywanie posiłków („Wirtualna maska” – plany nie znikają)
- Oznaczenie dnia jako wolnego natychmiast podświetla ten dzień na żółto we wszystkich tabelach, blokuje jego edycję i zeruje opłaty za ten dzień (również w danych zbiorczych, eksporcie i wyliczeniach e-mail).
- **Plany obiadów nie są kasowane**: Jeśli dzień wolny zaznaczysz przez pomyłkę albo jego termin się zmieni, wystarczy go odznaczyć – zapisane wcześniej obiady wszystkich dzieci **natychmiast wrócą na swoje miejsce**.

### Resetowanie danych i sekcja „O aplikacji”
- **Resetowanie wszystkich danych (czerwona karta)**: Pozwala całkowicie wyczyścić bazę operacyjną (kartotekę osób, całą ewidencję obiadów, historię zmian, dni wolne oraz przywrócić domyślne ceny: `5,00 zł` i `15,00 zł`). Operacja wymaga potwierdzenia.
  - **Czego reset nie usuwa**: Konfiguracja poczty e-mail oraz ustawienia połączenia z bazą danych pozostają nienaruszone na komputerze.
- **O aplikacji**: Ostatnia karta w Ustawieniach pokazuje aktualny numer wersji programu, klikalny link do strony **ewidencja-obiadow.pl**, adres e-mail do pomocy technicznej (`ewidencja.obiadow@gmail.com` wraz z przyciskiem **📋 Kopiuj**) oraz zwięzłą informację o bezpieczeństwie danych i lokalnym szyfrowaniu haseł.

### Instrukcja krok po kroku (Rozdział 09)
1. Kliknij ikonę Ustawień (**⚙️**) w lewym panelu nad listą osób.
2. Rozwiń **Cennik obiadów** oraz **Dane do przelewu i płatności** i uzupełnij ceny posiłków, numer konta szkoły oraz dzień płatności.
3. Rozwiń **Dni wolne od szkoły** i jednym kliknięciem zaznacz na kalendarzu święta, ferie lub dni dyrektorskie.
4. Na końcu kliknij **💾 Zamknij i zapisz** na dole okna, aby utrwalić zmiany.

### Częste pytania (Rozdział 09)
- **Co się stanie, jeśli omyłkowo zaznaczę dzień wolny w normalny dzień nauki?**
  Plany uczniów nie zostaną skasowane. Wystarczy ponownie kliknąć ten dzień na kalendarzu (lub nacisnąć `✕` na liście pod kalendarzem), a wszystkie obiady od razu wrócą.
- **Czy resetowanie danych w czerwonej karcie skasuje ustawienia mojej poczty e-mail?**
  Nie. Reset czyści wyłącznie kartotekę osób, ewidencję obiadów, dni wolne i stawki. Ustawienia poczty i połączenia z bazą zostają na komputerze.
- **Gdzie mogę sprawdzić, jaką wersję programu mam obecnie zainstalowaną?**
  Otwórz **⚙️ Ustawienia** i rozwiń ostatnią kartę **O aplikacji** – znajduje się tam aktualny numer wersji oraz szybki kontakt do wsparcia.

---

## Rozdział 10: Przejście na nowy rok szkolny

### Automatyczne podnoszenie klas
Karta **Przejście na nowy rok szkolny** w Ustawieniach przygotowuje bazę szkoły do września jednym kliknięciem. Program rozpoznaje różne sposoby zapisu klas i podnosi numer o 1, zachowując wielkość liter oraz przedrostki:

| Zapis klasy w bazie | Po przejściu na nowy rok |
|---|---|
| `1A`, `2b`, `7C` | `2A`, `3b`, `8C` |
| `0`, `0A` *(zerówki)* | `1`, `1A` |
| `I A`, `VII B` *(cyfry rzymskie)* | `II A`, `VIII B` |
| `klasa 3B`, `kl. 7A`, `oddział 2C` | `klasa 4B`, `kl. 8A`, `oddział 3C` |
| *brak klasy* lub `Nauczyciele`, `Personel`, `Sekretariat` | **Bez zmian** *(personel jest automatycznie chroniony)* |

### Usuwanie absolwentów i reset posiłków
W karcie można skonfigurować dwie niezależne opcje:
1. **Usunięcie absolwentów** *(domyślnie włączone)*:
   - Usuwa z kartoteki (wraz z ewidencją obiadów) uczniów kończących szkołę.
   - Domyślny poziom klasy kończącej to **`8`** (szkoła podstawowa), ale możesz wpisać dowolną inną liczbę (np. `4` dla liceum lub `5` dla technikum). Rozpoznawane są różne zapisy tego poziomu (np. `8`, `8A`, `8-C`, `kl. 8B`).
   - Po odznaczeniu tej opcji rocznik kończący zostaje w bazie.
2. **Reset ewidencji posiłków** *(domyślnie włączony)*:
   - Czyści całą dotychczasową ewidencję obiadów ze wszystkich miesięcy, przygotowując pusty grafik na nowy rok szkolny.
   - Jeśli chcesz zachować zeszłoroczne rozliczenia do wglądu, po prostu odznacz tę opcję.

### Podgląd na żywo i bezpieczne zatwierdzenie
- Jeszcze przed uruchomieniem operacji karta wyświetla na bieżąco trzy liczniki: **Awans do wyższej klasy**, **Absolwenci (do usunięcia)** oraz **Bez zmian (personel / brak klasy)**.
- Po kliknięciu przycisku uruchomienia pojawia się okno potwierdzenia z dokładnymi liczbami oraz **przykładami zmian klas** (np. `1A → 2A, 2B → 3B`).
- Operacja wykonuje się w całości w jednym kroku (transakcyjnie) – w razie jakiegokolwiek błędu nic nie zostanie zmienione.

> **WAŻNE:** Przejścia na nowy rok szkolny **nie można cofnąć**. Przed wykonaniem tej operacji zawsze warto utworzyć kopię zapasową bazy danych (**⚙️ Ustawienia → Baza danych → 💾 Utwórz kopię zapasową**).

### Instrukcja krok po kroku (Rozdział 10)
1. Dla bezpieczeństwa utwórz najpierw kopię zapasową bazy w **⚙️ Ustawienia → Baza danych**.
2. Rozwiń kartę **Przejście na nowy rok szkolny** w Ustawieniach.
3. Sprawdź liczniki na żywo: liczbę osób do awansu, absolwentów do usunięcia i osób bez zmian.
4. Ustaw klasę kończącą (domyślnie `8`) oraz zdecyduj, czy wyczyścić zeszłoroczną ewidencję obiadów.
5. Kliknij przycisk uruchomienia, przejrzyj podsumowanie w oknie potwierdzenia i zatwierdź operację.

### Częste pytania (Rozdział 10)
- **Co się stanie z nauczycielami i pracownikami podczas przejścia na nowy rok?**
  Osoby bez wpisanej klasy lub z nazwą bez numeru (np. `Nauczyciele`, `Personel`, `Sekretariat`) są automatycznie pomijane i pozostają bez zmian.
- **Czy można podnieść klasy bez kasowania obiadów z poprzedniego roku?**
  Tak – wystarczy odznaczyć opcję resetowania ewidencji posiłków przed uruchomieniem operacji.
- **Czy program obsłuży klasy zerowe (`0A`) oraz klasy zapisane cyframi rzymskimi (`III B`)?**
  Tak. Zerówki przechodzą do klasy 1 (`0A → 1A`), a cyfry rzymskie również są podnoszone o jeden poziom (`III B → IV B`).

---

## Rozdział 11: Baza danych, kopia zapasowa i praca w sieci

### Praca na jednym komputerze (baza lokalna SQLite)
Domyślnie **Dinner App** działa całkowicie lokalnie na Twoim komputerze – bez internetu i bez instalowania dodatkowych serwerów.

#### Gdzie zapisywane są pliki programu
Wszystkie lokalne pliki programu przechowywane są w folderze Twojego profilu Windows: `%USERPROFILE%\Dinner_App\` (plik bazy: `dinner_app.db`).
- Zapis w tym folderze gwarantuje, że **dane nie zginą** podczas aktualizacji ani ponownej instalacji programu (w tym ze sklepu Microsoft Store). Przy aktualizacji ze starszych wersji pliki ze starej lokalizacji (`%LOCALAPPDATA%\Dinner_App\`) są kopiowane automatycznie.
- W **⚙️ Ustawienia → Baza danych** przycisk **📂 Otwórz folder** (lub kliknięcie samej ścieżki pliku) od razu otwiera ten folder w Eksploratorze Windows.

#### Kopia zapasowa i przywracanie danych (SQLite)
W trybie bazy lokalnej (SQLite) dostępne są dwa wbudowane narzędzia chroniące dane stołówki:
- **💾 Utwórz kopię zapasową**: Jednym kliknięciem zapisuje pełną, spójną kopię bazy `.db` we wskazanym miejscu (np. na pendrive lub dysku sieciowym) z automatyczną datą i godziną w nazwie (`dinner_app_kopia_RRRR-MM-DD_GG-MM.db`).
- **📥 Przywróć z kopii zapasowej**: Pozwala wgrać wcześniej zapisaną kopię bazy. Przed podmianą program:
  1. Sprawdza, czy wskazany plik jest poprawną bazą Dinner App,
  2. Prosi o potwierdzenie,
  3. **Automatycznie tworzy kopię bezpieczeństwa Twojej obecnej bazy** (`dinner_app_przed_przywroceniem_...db`),
  4. Bezpiecznie wczytuje dane, aktualizuje schemat (jeśli kopia jest ze starszej wersji) i natychmiast odświeża wszystkie tabele.

### Praca na kilku komputerach (baza sieciowa PostgreSQL)
Jeśli na tych samych danych ma pracować jednocześnie kilka osób (np. intendent i księgowość), w karcie **Baza danych** można przełączyć program na wspólny szkolny serwer **PostgreSQL**.
- W oknie połączenia podaje się adres serwera (**Host / adres IP**), **Port** (domyślnie `5432`), **Nazwę bazy danych** (domyślnie `dinner_app`), **Użytkownika** (domyślnie `postgres`) oraz **Hasło** (z ikoną podglądu 👁).
- Przycisk **🧪 Testuj połączenie** pozwala od razu sprawdzić, czy serwer odpowiada.
- **Awaryjne przełączenie przy braku sieci**: Jeśli przy uruchamianiu programu serwer szkolny będzie niedostępny, program zapyta, czy tymczasowo przełączyć się na lokalną bazę SQLite na komputerze, dzięki czemu możesz dalej pracować.

> **Ważne:** Samo przełączenie trybu bazy (SQLite ↔ PostgreSQL) **nie kopiuje danych** – każda baza ma własny zestaw danych. Do skopiowania lub scalenia danych między nimi służy przycisk **🔀 Przenieś dane**.

### Podział danych i szyfrowanie haseł

| Rodzaj danych | Gdzie są zapisane | Czy są współdzielone w sieci? |
|---|---|---|
| Uczniowie, ewidencja obiadów, historia zmian, dni wolne | Baza danych (SQLite lub PostgreSQL) | Tak (w trybie sieciowym) |
| Cennik, numer konta, dzień płatności, lista diet, **szablony e-mail**, klasa kończąca | Baza danych (SQLite lub PostgreSQL) | Tak (w trybie sieciowym) |
| Konfiguracja poczty e-mail i hasła (`email_config.json`) | Tylko na tym komputerze (**szyfrowane przez Windows DPAPI**) | **Nie** |
| Parametry połączenia z bazą (`database_config.json`) | Tylko na tym komputerze (**szyfrowane przez Windows DPAPI**) | **Nie** |

### Przenoszenie danych między bazami
Przycisk **🔀 Przenieś dane** w karcie **Baza danych** pozwala przenosić dane w obu kierunkach: z komputera na serwer (**SQLite → PostgreSQL**) oraz z serwera na komputer (**PostgreSQL → SQLite**).

Dostępne są dwa tryby przenoszenia:
1. **🛡️ Miękkie przeniesienie (zalecane – bezpieczne łączenie)**:
   - Dopisuje brakujących uczniów, uzupełnia puste pola w profilach oraz dodaje brakujące dni obiadów i dni wolne.
   - **Nigdy nie nadpisuje** danych już istniejących w bazie docelowej (np. wpisanych e-maili, telefonów, obiadów czy numeru konta).
2. **⚠️ Twarde przeniesienie (pełne nadpisanie)**:
   - Całkowicie czyści bazę docelową i wstawia dokładną kopię danych z bazy źródłowej (wraz z ustawieniami, dietami i szablonami e-mail). Wymaga wyraźnego potwierdzenia w oknie ostrzegawczym.

Podczas przenoszenia widoczny jest pasek postępu (`0–100%`), a na koniec wyświetla się szczegółowe podsumowanie. Lokalna konfiguracja poczty e-mail nigdy nie jest ruszana.

### Instrukcja krok po kroku (Rozdział 11)
1. Otwórz **⚙️ Ustawienia** i rozwiń sekcję **Baza danych**.
2. Aby zabezpieczyć dane w trybie lokalnym, kliknij **💾 Utwórz kopię zapasową** i zapisz plik np. na pendrive (folder z bazą otworzysz przyciskiem **📂 Otwórz folder**).
3. Aby pracować w sieci, wybierz **Sieciowa baza (PostgreSQL)**, wpisz dane serwera i kliknij **🧪 Testuj połączenie**.
4. Aby skopiować lub połączyć dane między bazą lokalną a sieciową, kliknij **🔀 Przenieś dane** i wybierz zalecane **🛡️ Miękkie przeniesienie**.

### Częste pytania (Rozdział 11)
- **Jak najprościej zrobić kopię zapasową danych na pendrive?**
  Wejdź w **⚙️ Ustawienia → Baza danych** i kliknij **💾 Utwórz kopię zapasową**. Wybierz pendrive jako miejsce zapisu – program sam utworzy plik z dzisiejszą datą i godziną.
- **Czy przy przywracaniu starej kopii zapasowej mogę bezpowrotnie stracić obecne dane?**
  Nie. Zanim program wczyta plik z kopii, automatycznie zapisuje w folderze bazy zapasową kopię Twoich dotychczasowych danych (`dinner_app_przed_przywroceniem_...db`).
- **Co się stanie, jeśli rano w szkole nie będzie działać sieć i serwer PostgreSQL?**
  Przy uruchamianiu program wykryje brak połączenia i zaproponuje tymczasowe przełączenie na lokalną bazę SQLite, żeby można było dalej pracować.
- **Czym różni się Miękkie przeniesienie od Twardego przeniesienia danych?**
  Miękkie przeniesienie bezpiecznie łączy dane (dopisuje tylko braki i nie nadpisuje istniejących wpisów). Twarde przeniesienie całkowicie kasuje bazę docelową i zastępuje ją kopią z bazy źródłowej.

---

## Rozwiązywanie najczęstszych problemów

| Problem | Przyczyna i rozwiązanie |
|---|---|
| **Nie mogę wpisać odwołania w tabeli** | Uczeń nie ma zaplanowanego posiłku w tym dniu (`Planowane = 0`) albo dzień jest oznaczony jako wolny od szkoły. Najpierw sprawdź wiersz `Planowane` lub kartę **Dni wolne od szkoły**. |
| **Po imporcie samych telefonów/e-maili zniknęły obiady** | Podczas importu była zaznaczona opcja **„Puste komórki posiłków interpretuj jako 0”**. Przy imporcie samych kontaktów ta opcja **musi być wyłączona**. Jeśli masz kopię zapasową, przywróć ją w **⚙️ Ustawienia → Baza danych → 📥 Przywróć z kopii zapasowej**. |
| **Wysyłka przez Gmail (SMTP) zwraca błąd logowania** | Gmail wymaga włączenia weryfikacji dwuetapowej i wygenerowania specjalnego **16-znakowego hasła aplikacji Google** zamiast zwykłego hasła do konta. Sprawdź konfigurację przyciskiem **✈️ Wyślij e-mail testowy**. |
| **Wysyłka przez Microsoft 365 zwraca błąd konfiguracji** | W **⚙️ Ustawienia → Ustawienia wiadomości e-mail** sprawdź, czy podano wszystkie trzy dane aplikacji z Microsoft Entra (Azure AD): `Tenant ID`, `Client ID` i `Client Secret`, oraz czy aplikacja ma uprawnienie **`Application: Mail.Send`**. |
| **Nie mogę uruchomić wysyłki seryjnej w trybie Outlook** | Tryb półautomatyczny Outlook służy wyłącznie do wysyłki pojedynczej. Do wysyłki masowej skonfiguruj tryb automatyczny **SMTP** lub **Microsoft 365**. |
| **Przypadkowo zepsułem domyślny szablon e-mail** | W oknie wysyłki kliknij **✏️ Edytuj szablony**, a następnie **🔄 Przywróć domyślne** w prawym górnym rogu. |
| **Omyłkowo zaznaczyłem dzień wolny od szkoły** | Wejdź w **⚙️ Ustawienia → Dni wolne od szkoły** i kliknij ten dzień ponownie (lub kliknij `✕` na liście pod kalendarzem). Plany obiadów nie zostały skasowane i natychmiast wrócą. |
| **Chcę przenieść program i dane na nowy komputer** | Na starym komputerze wejdź w **⚙️ Ustawienia → Baza danych → 💾 Utwórz kopię zapasową** i zapisz plik `.db` na pendrive. Na nowym komputerze zainstaluj Dinner App i użyj **📥 Przywróć z kopii zapasowej**. *(Uwaga: hasła poczty i konfigurację SMTP/M365 trzeba wpisać na nowym komputerze ponownie, ponieważ są szyfrowane lokalnie dla konkretnego komputera/użytkownika Windows).* |

---

## Najważniejsze zabezpieczenia i ograniczenia programu

### Zabezpieczenia przed pomyłkami
- **Dzień wolny nie kasuje planów** – działa jak „wirtualna maska”; odznaczenie przywraca wszystkie posiłki.
- **Dni wolne są respektowane wszędzie** – w tabeli, planowaniu jedno- i wielomiesięcznym, imporcie z Excela, odwołaniach po klasach, eksporcie i wyliczeniach e-mail.
- **Nie da się odwołać niezaplanowanego posiłku** ani odwołać go dwa razy.
- **Wiersza „Wykonane” nie można edytować ręcznie** – kwota do zapłaty jest zawsze spójna matematycznie (`Planowane − Odwołane`).
- **Przed operacjami nieodwracalnymi** (usunięcie osoby, reset danych, twarde przeniesienie bazy, przejście na nowy rok szkolny) program wymaga wyraźnego potwierdzenia z podsumowaniem skutków.
- **Hasła są lokalne i szyfrowane (Windows DPAPI)** – nigdy nie trafiają do współdzielonej bazy danych.

### Warto wiedzieć (ograniczenia)
- Tabela miesięczna i dane zbiorcze obejmują wyłącznie **dni robocze (poniedziałek–piątek)** – soboty i niedziele nie mają kolumn.
- Lista wyboru miesięcy w głównym oknie ma dynamiczny zakres lat (ok. 2 lata wstecz do 3 lat w przód względem bieżącego roku).
- Historia zmian (`🕒 Zobacz historię zmian`) rejestruje wyłącznie zmiany **planu posiłków** dokonane w trakcie trwania danego miesiąca w tabeli lub w oknie „Zmień dane” (nie obejmuje odwołań, importu z Excela ani masowych odwołań po klasach).
- Tryb **Outlook** wymaga zainstalowanego na komputerze programu pocztowego (np. Microsoft Outlook) i przygotowuje pojedyncze wiadomości do ręcznego kliknięcia „Wyślij”.
