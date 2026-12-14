export const MANUAL_CHAPTERS = [
  {
    id: "ekran-glowny",
    number: "01",
    title: "Ekran główny i nawigacja",
    shortTitle: "Ekran główny",
    category: "Podstawy",
    iconName: "LayoutDashboard",
    description: "Układ głównego okna programu, poruszanie się po liście osób, przełączanie widoków oraz zasady działania tabeli miesięcznej.",
    content: `### Układ okna programu
Cała praca w **Dinner App** odbywa się w jednym oknie podzielonym na trzy części: panel listy osób po lewej stronie, pasek narzędzi u góry oraz główny obszar tabeli na środku.

#### Lewy panel – lista osób i wyszukiwarka
- **Lista alfabetyczna**: Wszystkie osoby są automatycznie ułożone według polskiego alfabetu (z uwzględnieniem liter Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ź, Ż).
- **Inicjały i kolorowe oznaczenia**: Przy każdej osobie widać kółko z inicjałami. Osoby z dofinansowaniem lub pracownicy mają dodatkowo kolorowe tło i plakietkę (\`SFCH\`, \`MOPS\`, \`PRACOWNIK\`).
- **Wyszukiwarka na żywo**: Wpisanie fragmentu nazwiska lub imienia od razu zawęża listę. Nad listą pojawia się licznik znalezionych osób oraz przycisk \`✕\` do wyczyszczenia filtra.
- **Szybkie dodawanie osoby**: Rozwijany formularz **„+ Dodaj nową osobę”** pozwala dopisać nowego ucznia (wystarczy wpisać nazwisko i imię i nacisnąć \`Enter\`). Jeśli w tym czasie było włączone wyszukiwanie i nowa osoba do niego nie pasuje, program sam wyczyści wyszukiwarkę i zaznaczy dodaną osobę.
- **Przyciski górne w panelu**: Nad listą znajdziesz przyciski **Importuj .xlsx**, **Ustawienia** oraz przycisk **Dane zbiorcze** (zapotrzebowanie dla całej szkoły).

#### Górny pasek narzędzi
- **Wybór miesiąca**: Strzałki \`◀\` i \`▶\` oraz rozwijana lista pozwalają przełączać się między miesiącami.
- **Otwieranie profilu osoby**: Kliknięcie awatara lub nazwiska wybranej osoby na górnym pasku otwiera jej kartę danych (telefon, e-mail, klasa, status, dieta).
- **Przyciski operacji**: W zależności od aktywnego widoku na pasku dostępne są przyciski **Zmień dane**, **Zmień dane po klasach**, **Eksport danych**, **Wyślij e-mail** (lub **Wyślij e-mail seryjnie**) oraz wybór **filtru diety**.

#### Przełączanie widoków
Program nie używa osobnych kart jak przeglądarka internetowa – w jednym momencie otwarty jest jeden z czterech widoków:

| Widok | Jak go otworzyć | Do czego służy |
|---|---|---|
| **Ewidencja osoby** | Kliknij osobę na liście po lewej | Podgląd i edycja obiadów wybranego ucznia lub pracownika |
| **Dane zbiorcze** | Kliknij **Dane zbiorcze** w lewym panelu | Zapotrzebowanie całej szkoły (lub wybranej diety) dla kuchni |
| **Profil osoby** | Kliknij nazwisko lub inicjały na górnym pasku | Edycja klasy, telefonów, adresu e-mail, statusu i diety |
| **Ustawienia** | Kliknij ikonę koła zębatego w lewym panelu | Cennik, konto bankowe, poczta e-mail, dni wolne, baza danych |

> 💡 Jeśli baza programu jest jeszcze pusta (np. przy pierwszym uruchomieniu), program automatycznie otwiera widok **Dane zbiorcze**.

### Tabela miesięczna obiadów
Tabela obejmuje wyłącznie **dni robocze** (od poniedziałku do piątku) – soboty i niedziele nie zajmują miejsca na ekranie.

#### Zupa i drugie danie
Każdy dzień w tabeli jest podzielony na dwie osobne kolumny: **zupa** oraz **II danie**. Każdy z tych posiłków ma własną cenę ustawianą w Ustawieniach. W jednej komórce można wpisać wyłącznie \`0\` (brak posiłku) albo \`1\` (posiłek wybrany).

- Po każdym piątku znajduje się wyraźna pionowa linia oddzielająca tygodnie.
- Nazwy wierszy po lewej stronie oraz podsumowanie **Razem** po prawej są **przypięte** – podczas przewijania miesiąca w bok zawsze pozostają widoczne.

#### Kolory i stany posiłków
| Wiersz / Kolor | Znaczenie | Czy można edytować? |
|---|---|---|
| 🔵 **Planowane** (niebieski) | Posiłki zadeklarowane przez rodzica na dany dzień | Tak (wpisujesz \`1\` lub \`0\`) |
| 🔴 **Odwołane** (czerwony) | Zgłoszone nieobecności (np. choroba, wyjazd) | Tak (tylko tam, gdzie jest plan) |
| 🟢 **Wykonane** (zielony) | Posiłki faktycznie zjedzone i **kwota do zapłaty** | Nie – liczy się automatycznie (\`Planowane − Odwołane\`) |
| 🟡 **Dzień wolny** (żółty) | Święto, ferie lub dzień dyrektorski z Ustawień | Nie – dzień zablokowany (\`0 zł\`) |

#### Wbudowane zabezpieczenia
- Nie można wpisać odwołania w dniu, w którym posiłek nie był zaplanowany – pole odwołania jest wtedy wyszarzone i zablokowane.
- Usunięcie posiłku z wiersza **Planowane** automatycznie usuwa powiązane z nim odwołanie w tym samym dniu.
- Wiersza **Wykonane** nie da się ręcznie zmienić, dzięki czemu kwota do zapłaty w kolumnie **Razem** zawsze zgadza się z liczbą posiłków.

### Zapisywanie zmian i szybkie przechodzenie między osobami
- **Automatyczny zapis**: Każda zmiana w tabeli ewidencji zapisuje się od razu – nie trzeba klikać żadnego przycisku „Zapisz”. Natychmiast przeliczają się także kwoty i tabela zbiorcza dla kuchni.
- **Przyciski „Poprzednia osoba” i „Następna osoba”**: Pozwalają szybko przeglądać kolejne osoby z listy bez szukania ich myszką w lewym panelu. Jeśli wpisano tekst w wyszukiwarce, przyciski przechodzą wyłącznie po odfiltrowanych osobach.
- **Przycisk „Zobacz historię zmian”**: Znajduje się bezpośrednio pod tabelą i otwiera listę zmian planu posiłków wprowadzonych w danym miesiącu.`,
    screenshots: [
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 113522.png",
        caption: "Widok ekranu głównego programu dla ucznia Dąbrowski Jakub (Klasa 5A)"
      }
    ],
    steps: [
      "Wybierz miesiąc na górnym pasku za pomocą strzałek ◀ / ▶ lub listy rozwijanej.",
      "Kliknij ucznia na liście po lewej stronie (możesz szybciej znaleźć go, wpisując nazwisko w wyszukiwarce).",
      "Wprowadź lub sprawdź wartości w wierszach Planowane i Odwołane dla zupy i drugiego dania – zmiany zapisują się automatycznie.",
      "Aby otworzyć dane kontaktowe osoby, kliknij jej nazwisko lub inicjały na górnym pasku. Aby przejść do kolejnej osoby, użyj przycisków „Poprzednia osoba” / „Następna osoba”."
    ],
    faq: [
      {
        q: "Czy po zmianie komórki w tabeli trzeba klikać przycisk zapisu?",
        a: "Nie. Każda zmiana w wierszu Planowane oraz Odwołane jest zapisywana od razu i automatycznie przelicza wszystkie sumy."
      },
      {
        q: "Co oznaczają trzy kolorowe kwoty w kolumnie „Razem” po prawej stronie?",
        a: "Niebieska kwota to wartość posiłków zaplanowanych, czerwona to suma odpisów za odwołania, a zielona to ostateczna kwota do zapłaty (posiłki wykonane)."
      },
      {
        q: "Dlaczego nie mogę wpisać liczby w wierszu „Odwołane” albo „Wykonane”?",
        a: "Pole w wierszu „Odwołane” jest zablokowane, jeśli w danym dniu uczeń nie ma zaplanowanego posiłku. Wiersz „Wykonane” jest zawsze wyliczany przez program (Planowane minus Odwołane), żeby uniknąć błędów rachunkowych."
      },
      {
        q: "Dlaczego po dodaniu nowego ucznia wyszukiwarka sama się wyczyściła?",
        a: "Jeśli w polu wyszukiwania był wpisany tekst, do którego nowa osoba nie pasuje, program automatycznie czyści filtr i od razu zaznacza dodaną osobę, żeby nie trzeba było jej szukać."
      }
    ]
  },
  {
    id: "baza-uczniow-kartoteki",
    number: "02",
    title: "Kartoteka osób, statusy i diety",
    shortTitle: "Kartoteka i diety",
    category: "Uczniowie i dane",
    iconName: "Database",
    description: "Edycja danych ucznia, wpisywanie wielu adresów e-mail, oznaczanie dofinansowań (SFCH, MOPS, Pracownik) oraz tworzenie własnej listy diet.",
    content: `### Profil ucznia i dane kontaktowe
Aby otworzyć kartę wybranej osoby, kliknij jej **nazwisko lub kółko z inicjałami** na górnym pasku narzędzi.

W profilu znajdują się następujące pola:
- **Nazwisko i imię** oraz umieszczone obok pole **Klasa**,
- **Numer telefonu do mamy** oraz **Numer telefonu do taty**,
- **Adres e-mail do rozliczeń** wraz z przyciskiem **✉️ Napisz wiadomość**, który od razu otwiera okno wysyłki e-maila dla tego ucznia,
- **Status / dofinansowanie** (SFCH, MOPS, Pracownik) oraz **Dieta żywieniowa**.

#### Wiele adresów e-mail dla jednej osoby
Jeśli rozliczenia mają trafiać do obojga rodziców, w polu adresu e-mail wpisz kilka adresów **oddzielonych średnikiem (\`;\`)**, na przykład:
\`mama@poczta.pl; tata@poczta.pl\`

- Przy zapisie program sam usunie zbędne spacje i powtórzone adresy.
- Wiadomości wysyłane pojedynczo i seryjnie trafią jednocześnie na wszystkie podane adresy.

#### Szybka edycja kolejnych osób
Na dole karty profilu dostępne są przyciski ułatwiające uzupełnianie danych:
- **💾 Zapisz dane**: Zapisuje wprowadzone zmiany. Po zapisaniu przycisk na 2,5 sekundy zmienia kolor na zielony i wyświetla komunikat **„✅ Zapisano!”**.
- **💾 Zapisz i następna ▶**: Zapisuje zmiany i od razu otwiera profil kolejnej osoby z listy (bez wracania do tabeli).
- **Powrót**: Wraca do tabeli obiadów bez zapisywania zmian.

> 💡 **Ochrona przed przypadkowym wyczyszczeniem**: Puste pola klasy, telefonów lub e-maila nie nadpisują wcześniej zapisanych danych pustą wartością.

### Statusy dofinansowań i pracowników
W profilu można oznaczyć osoby objęte dofinansowaniem lub pracowników szkoły. Statusy wykluczają się wzajemnie – jedna osoba może mieć wybrany maksymalnie jeden status (aby go zdjąć, wystarczy ponownie kliknąć aktywny kafelek).

| Status | Plakietka na liście | Kolor wyróżnienia | Zastosowanie |
|---|---|---|---|
| **SFCH** | \`SFCH\` | 🟢 Jasnozielony | Uczeń z dofinansowaniem fundacji lub stowarzyszenia |
| **MOPS** | \`MOPS\` | 🟠 Jasnopomarańczowy | Uczeń ze wsparciem ośrodka pomocy społecznej |
| **Pracownik** | \`PRACOWNIK\` | 🔵 Jasnoniebieski | Nauczyciel lub inny pracownik stołujący się w szkole |
| *brak zaznaczenia* | — | Białe tło | Standardowy uczeń |

Wybrany status natychmiast zmienia kolor kafelka na liście po lewej stronie oraz kolor komórki z nazwiskiem w zbiorczych raportach Excel.

### Diety żywieniowe
Pole diety działa jako **zamknięta lista wyboru** – nie można wpisywać nazwy ręcznie z klawiatury, dzięki czemu nie powstają literówki (np. „bez glutenu” i „bezglutenowa” jako dwie różne pozycje).

#### Dodawanie własnych diet
- Domyślnie jedyną stałą pozycją w programie jest **\`Brak\`** – jest przypisana do każdej nowej osoby i nie można jej usunąć.
- Kliknij przycisk **\`➕\`** obok listy diet, aby otworzyć okno zarządzania dietami.
- Wpisz nazwę diety występującej w Twojej szkole (np. *Bezglutenowa*, *Bezmleczna*, *Wegetariańska*) i kliknij **Dodaj** (lub naciśnij \`Enter\`).
- Lista diet zapisuje się natychmiast po każdej zmianie i od razu pojawia się także w filtrze diety w widoku **Dane zbiorcze**. Program pilnuje, aby nie dodać dwóch diet o tej samej nazwie.

#### Bezpieczne usuwanie diety
- W oknie zarządzania dietami każdą własną dietę można usunąć przyciskiem obok jej nazwy.
- Jeśli z usuwanej diety korzystają jacyś uczniowie lub pracownicy, program wyświetli ostrzeżenie z dokładną liczbą osób (*„Z tej diety korzysta X osób, czy na pewno chcesz usunąć?”*).
- Po potwierdzeniu dieta u wszystkich tych osób zostanie **automatycznie zmieniona na \`Brak\`** (zarówno na ekranie, jak i w bazie danych).

### Usuwanie osoby z kartoteki
Przycisk **🗑 Usuń osobę** na dole profilu usuwa wybraną osobę po wcześniejszym potwierdzeniu w oknie dialogowym.

> ⚠️ Usunięcie osoby kasuje również całą jej dotychczasową ewidencję obiadów oraz historię zmian. Po usunięciu program automatycznie zaznacza kolejną osobę z listy.`,
    screenshots: [
      {
        src: "/screenshots/kartoteka_ucznia_edycja.png",
        caption: "Karta danych osobowych i kontaktowych ucznia: klasa, telefony rodziców, e-mail, diety oraz statusy SFCH, MOPS i Pracownik"
      }
    ],
    steps: [
      "Wybierz osobę z listy po lewej stronie, a następnie kliknij jej nazwisko lub inicjały na górnym pasku.",
      "Uzupełnij klasę, numery telefonów lub adres e-mail (kilka adresów rozdziel średnikiem, np. mama@poczta.pl; tata@poczta.pl).",
      "Jeśli trzeba, zaznacz status (SFCH, MOPS lub Pracownik) oraz wybierz dietę z listy (nowe diety dodasz przyciskiem „➕”).",
      "Kliknij „💾 Zapisz dane” (pojawi się zielony napis „✅ Zapisano!”) albo „💾 Zapisz i następna ▶”, aby przejść od razu do kolejnego ucznia."
    ],
    faq: [
      {
        q: "Jak wpisać adres e-mail zarówno do mamy, jak i do taty jednego ucznia?",
        a: "Wpisz oba adresy w polu e-mail i rozdziel je średnikiem, np. mama@poczta.pl; tata@poczta.pl. Program sam usunie zbędne spacje i wyśle rozliczenie na oba adresy naraz."
      },
      {
        q: "Co się stanie z uczniami, jeśli usunę dietę, którą mieli wcześniej wybraną?",
        a: "Program pokaże ostrzeżenie z liczbą osób przypisanych do tej diety. Po potwierdzeniu automatycznie ustawi u wszystkich tych osób wartość „Brak”."
      },
      {
        q: "Jak wyłączyć wcześniej zaznaczony status (np. MOPS)?",
        a: "Wejdź w profil ucznia i kliknij ponownie zaznaczony kafelek statusu, aby go odznaczyć, a następnie kliknij „Zapisz dane”."
      },
      {
        q: "Jak najszybciej uzupełnić dane u kilkudziesięciu uczniów po kolei?",
        a: "Użyj przycisku „💾 Zapisz i następna ▶” na dole profilu – jednym kliknięciem zapiszesz bieżącą osobę i przejdziesz do kolejnej z listy."
      }
    ]
  },
  {
    id: "import-danych-excel",
    number: "03",
    title: "Import danych z pliku Excel (.xlsx)",
    shortTitle: "Import z Excela",
    category: "Uczniowie i dane",
    iconName: "FileSpreadsheet",
    hasExcelTemplate: true,
    screenshotSize: "medium",
    description: "Wczytywanie listy uczniów, danych kontaktowych i planów posiłków z arkusza Excel (.xlsx) wraz z opisem opcji bezpieczeństwa.",
    content: `### Przygotowanie pliku Excel
Przycisk **📁 Importuj .xlsx** w lewym panelu pozwala wczytać uczniów, telefony, adresy e-mail oraz tygodniowy plan posiłków bezpośrednio z pliku Excel. Wiersze 1–2 to nagłówki, a dane uczniów zaczynają się od **wiersza 3**.

#### Obsługiwane układy kolumn
Program automatycznie rozpoznaje trzy rodzaje arkuszy:
1. **Pełny arkusz z e-mailem (15 kolumn, A–O)**:
   - **A**: klasa, **B**: nazwisko i imię *(pole wymagane – wiersz bez nazwiska jest pomijany)*, **C**: telefon do mamy, **D**: telefon do taty, **E**: adres e-mail (można podać kilka adresów oddzielonych średnikiem \`;\`, program sam usuwa zbędne spacje i przedrostek \`mailto:\`).
   - **F–O**: 10 kolumn posiłków od poniedziałku do piątku (dla każdego dnia osobno *zupa* i *II danie*).
2. **Starszy arkusz bez kolumny e-mail (14 kolumn)**: Kolumna e-mail jest wykrywana automatycznie, więc starsze pliki również działają poprawnie.
3. **Arkusz wyłącznie z danymi kontaktowymi (2–5 kolumn)**: Pozwala uzupełnić same klasy, telefony lub adresy e-mail bez zmieniania obiadów.

#### Jak wpisywać posiłki w komórkach
| Wartość w komórce Excela | Jak odczytuje to program |
|---|---|
| \`1\`, dowolna liczba dodatnia, \`x\`, \`+\`, \`tak\`, \`yes\` | Posiłek zaplanowany |
| \`0\`, liczba ujemna, \`-\`, \`nie\`, \`no\` | Brak posiłku |
| Pusta komórka | **Bez zmian** – nie nadpisuje istniejących obiadów *(chyba że zaznaczysz opcję „Puste komórki jako 0”)* |

### Przebieg importu (2 kroki)
Import składa się z dwóch prostych kroków:

#### Krok 1 – wybór miesięcy i opcji bezpieczeństwa
- Wybierz **rok szkolny** (strzałkami \`–\` / \`+\`) i zaznacz **miesiące**, do których ma trafić grafik (np. cały rok szkolny IX–VI lub tylko bieżący miesiąc). Miesiące wakacyjne (lipiec, sierpień) są wyraźnie oznaczone.
- W razie potrzeby włącz jedną z trzech opcji bezpieczeństwa opisanych poniżej (domyślnie wszystkie są wyłączone).

#### Krok 2 – wczytanie pliku i pasek postępu
- Wskaż plik \`.xlsx\` zapisany na komputerze.
- Program dopasowuje osoby po **nazwisku i imieniu** (wielkość liter nie ma znaczenia).
- W trakcie wczytywania widać **okno z paskiem postępu**, nazwiskiem aktualnie przetwarzanej osoby oraz etapem pracy.
- Po zakończeniu wyświetla się **podsumowanie**: ilu dodano nowych uczniów, ile profili uzupełniono, ile osób pominięto oraz dla ilu osób zaktualizowano lub zachowano obiady.

> 💡 **Co jest chronione automatycznie podczas importu?**
> Dni oznaczone w Ustawieniach jako **wolne od szkoły** są zawsze pomijane (niezależnie od wybranych opcji). Wcześniejsze **odwołania nieobecności** pozostają zachowane. Puste komórki w kolumnach kontaktowych (klasa, telefony, e-mail) nigdy nie kasują danych już zapisanych w profilu.
> *Uwaga: diety oraz statusy (SFCH / MOPS / Pracownik) nie są wczytywane z Excela – ustawia się je w profilu osoby.*

### Trzy opcje bezpieczeństwa importu

#### Aktualizacja tylko istniejących uczniów
- **Działanie**: Aktualizuje dane wyłącznie osobom, które są już zapisane w programie. Pozostałe nazwiska z pliku Excel są pomijane (nowi uczniowie nie są dodawani).
- **Kiedy użyć**: Gdy dostajesz z sekretariatu listę całej szkoły (np. 500 uczniów), a chcesz zaktualizować dane tylko dla dzieci zapisanych na obiady.

#### Tylko dodawaj nowe dane (nie zmieniaj istniejących)
- **Działanie**: Nie nadpisuje żadnych danych, które uczeń już ma wpisane w programie (klasy, telefonów, e-maila ani obiadów w wybranym miesiącu). Dodaje nowych uczniów, uzupełnia wyłącznie puste pola i wpisuje obiady tylko osobom, które nie miały jeszcze grafiku w danym miesiącu.
- **Kiedy użyć**: Gdy wprowadziłeś już własne poprawki w programie i chcesz bezpiecznie dograć tylko brakujące informacje z nowego pliku.

#### Puste komórki posiłków interpretuj jako 0
- **Działanie**: Jeśli w pliku Excel wpisano tylko \`1\` przy wybranych dniach, a zamiast \`0\` zostawiono puste pola, ta opcja potraktuje puste komórki jako brak posiłku i wyzeruje obiady w te dni.

> ⚠️ **Ważne ostrzeżenie**: Jeśli wgrywasz plik zawierający **tylko dane kontaktowe** (klasy, telefony, e-maile) bez wypełnionych kolumn posiłków, ta opcja **MUSI pozostać odznaczona**. W przeciwnym razie program uzna puste pola za zera i wyzeruje dotychczasowe obiady uczniów w wybranych miesiącach!`,
    screenshots: [
      {
        src: "/screenshots/ustawienia_importu_posilkow.png",
        caption: "Okno konfiguracji importu posiłków: wybór miesięcy oraz opcje 'Aktualizacja tylko istniejących uczniów', 'Tylko dodawaj nowe dane' i 'Puste komórki posiłków interpretuj jako 0'"
      }
    ],
    steps: [
      "Pobierz gotowy wzór pliku .xlsx (zielony przycisk wyżej) lub kliknij „Kopiuj nagłówki” i wklej je (Ctrl+V) w komórce A1 nowego arkusza Excel.",
      "Wpisz dane uczniów od wiersza 3 (pełny arkusz z posiłkami lub same dane kontaktowe) i zapisz plik.",
      "W programie kliknij „📁 Importuj .xlsx” w lewym panelu.",
      "W Kroku 1 zaznacz rok szkolny, wybrane miesiące i ewentualne opcje bezpieczeństwa, po czym kliknij „Dalej”.",
      "W Kroku 2 wybierz swój plik .xlsx, poczekaj na zakończenie paska postępu i sprawdź raport podsumowujący."
    ],
    faq: [
      {
        q: "Co się stanie, jeśli w pliku Excel komórka z posiłkiem jest pusta?",
        a: "Domyślnie program nie zmienia zapisanych wcześniej obiadów ucznia. Puste komórki wyzerują obiady tylko wtedy, gdy celowo włączysz opcję „Puste komórki posiłków interpretuj jako 0”."
      },
      {
        q: "O czym pamiętać przy wgrywaniu pliku z samymi telefonami i adresami e-mail?",
        a: "Opcja „Puste komórki posiłków interpretuj jako 0” musi być wtedy WYŁĄCZONA. W przeciwnym razie brak posiłków w pliku wyzerowałby dotychczasowe obiady w wybranych miesiącach."
      },
      {
        q: "Czy import z Excela może wpisać posiłki w dni wolne od szkoły?",
        a: "Nie. Dni oznaczone w Ustawieniach jako wolne od szkoły są podczas importu zawsze pomijane, niezależnie od zaznaczonych opcji."
      },
      {
        q: "Czy pusta komórka w kolumnie telefonu albo e-maila skasuje numer już zapisany u ucznia?",
        a: "Nie. Puste komórki w kolumnach klasy, telefonów i adresu e-mail są zawsze pomijane i nigdy nie czyszczą istniejących danych."
      }
    ]
  },
  {
    id: "ewidencja-posilkow",
    number: "04",
    title: "Planowanie posiłków i historia zmian",
    shortTitle: "Planowanie i historia",
    category: "Codzienna praca",
    iconName: "CalendarCheck",
    description: "Szybkie ustawianie planu obiadów i odwołań dla jednego ucznia w oknie „Zmień dane” (jeden lub wiele miesięcy) oraz podgląd historii zmian.",
    content: `### Trzy tryby w oknie „Zmień dane”
Aby szybko zmienić plan posiłków albo odwołać kilka dni naraz dla wybranej osoby, kliknij przycisk **✏️ Zmień dane** na górnym pasku. Okno ma trzy zakładki (tryby pracy) przełączane na górze.

> 💡 Po otwarciu okna program automatycznie podpowiada aktualny tygodniowy rozkład obiadów tego ucznia z bieżącego miesiąca – wystarczy go lekko poprawić i zapisać.

#### Tryb A – Planowane (jeden miesiąc)
Służy do ustawienia lub zmiany planu posiłków na jeden konkretny miesiąc:
- **Lewa kolumna (szablon tygodniowy Pn–Pt)**: Zaznaczasz zupę i/lub drugie danie dla poszczególnych dni tygodnia albo używasz gotowych przycisków **Pełne obiady**, **Tylko zupy**, **Tylko drugie dania**, **Wyczyść**. Kliknięcie **Zastosuj szablon** wypełnia cały miesiąc.
- **Prawa kolumna (pojedyncze dni miesiąca)**: Możesz poprawić konkretne daty ręcznie (np. dodać jedną zupę w środę). Pod każdym dniem widać skrót (*„Zupa + II danie”*, *„Tylko zupa”*, *„Brak planu”*).
- Dni wolne od szkoły są wyszarzone z oznaczeniem „Wolne od szkoły” i nie można ich edytować.

#### Tryb B – Odwołane (masowe odwoływanie w miesiącu)
Służy do szybkiego odwołania posiłków wybranego ucznia w danym miesiącu (np. przy dłuższej chorobie lub wyjeździe do sanatorium):
- Dostępny jest szablon tygodniowy odwołań oraz przyciski **Odwołaj wszystkie zaplanowane** i **Wyczyść wszystkie odwołania**.
- Nad każdym dniem widać informację, co było zaplanowane (\`Plan: ...\`).
- W dniach bez zaplanowanego posiłku pole odwołania jest zablokowane – nie da się odwołać posiłku, którego nie ma.

#### Tryb C – Wiele miesięcy (cały semestr lub rok szkolny)
Pozwala ustawić stały tygodniowy rozkład posiłków i zapisać go od razu na kilka lub wszystkie miesiące roku szkolnego:
- Wybierasz **rok szkolny** (strzałkami \`–\` / \`+\`) i zaznaczasz miesiące na siatce (IX–VI) lub używasz skrótów: **Tylko bieżący miesiąc**, **Cały rok szkolny**, **Zaznacz wszystkie**, **Odznacz wszystkie**.
- Ustawiasz szablon tygodniowy Pn–Pt i zapisujesz.
- **Ochrona wcześniejszych odwołań**: Zmiana planu na wiele miesięcy **nie kasuje** zgłoszonych wcześniej nieobecności – odwołanie pozostaje tam, gdzie posiłek nadal jest w planie.

### Podsumowanie na żywo i dni wolne
- **Licznik w stopce okna**: Podczas zaznaczania lub odznaczania posiłków na dole okna od razu przelicza się liczba zup, drugich dań oraz łączna kwota w zł.
- **Automatyczne pomijanie dni wolnych**: Zapis planu (zarówno w trybie jednego miesiąca, jak i wielu miesięcy) zawsze omija dni wolne od szkoły. W trybie wielomiesięcznym na dole pojawia się żółty pasek z informacją, ile dni wolnych przypada w zaznaczonym okresie.

### Historia zmian planu posiłków
Pod tabelą ewidencji każdego ucznia znajduje się przycisk **🕒 Zobacz historię zmian**. Pokazuje on wszystkie korekty planu posiłków wprowadzone **w trakcie trwania wybranego miesiąca**.

#### Co widać w historii zmian
- **Podsumowanie na górze okna**: Łączny bilans dodanych i usuniętych zup oraz drugich dań w danym miesiącu (np. \`+3 zupy, -1 drugie danie\`).
- **Lista chronologiczna**: Każdy wpis zawiera datę i godzinę (\`dd.MM.rrrr, GG:MM\`), rodzaj operacji (*Szablon tygodniowy*, *Edycja dni*, *Tabela ewidencji*) oraz łączną zmianę zup i drugich dań.
- Zamiast rozbijać jedną akcję na kilkanaście wierszy (osobno dla każdego dnia), program zapisuje **jeden zbiorczy wpis** dla całej operacji, dzięki czemu lista jest krótka i czytelna.

#### Czego historia nie obejmuje
- **Odwołań nieobecności** – te są widoczne bezpośrednio w czerwonym wierszu tabeli ewidencji.
- **Importu z pliku Excel** oraz **masowych odwołań po klasach**.
- Zmian wprowadzanych z wyprzedzeniem na inne miesiące (historia dotyczy korekt robionych na bieżąco w trakcie danego miesiąca).`,
    screenshots: [
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 114147.png",
        caption: "Konfiguracja planowanych posiłków – seryjne szablony tygodniowe, kalendarz dni roboczych i podsumowanie na żywo"
      },
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 114215.png",
        caption: "Moduł odwoływania posiłków – automatyczne wyliczanie wartości odpisów i blokada dni bez planu"
      }
    ],
    steps: [
      "Wybierz ucznia z listy po lewej i kliknij przycisk „✏️ Zmień dane” na górnym pasku.",
      "Wybierz odpowiednią zakładkę na górze okna: Planowane (jeden miesiąc), Odwołane lub Wiele miesięcy.",
      "Ustaw szablon tygodniowy (np. „Pełne obiady”, „Tylko zupy”) albo zaznacz konkretne dni w kalendarzu.",
      "Sprawdź wyliczoną liczbę posiłków i kwotę na dole okna, a następnie kliknij „Zapisz zmiany”.",
      "Aby sprawdzić historię korekt planu w bieżącym miesiącu, kliknij „🕒 Zobacz historię zmian” pod tabelą ucznia."
    ],
    faq: [
      {
        q: "Czy zmiana planu w trybie „Wiele miesięcy” skasuje wcześniej wpisane odwołania ucznia?",
        a: "Nie. Wcześniejsze odwołania są zachowywane we wszystkich dniach, w których posiłek nadal pozostaje zaplanowany."
      },
      {
        q: "Co dokładnie trafia do okna „Zobacz historię zmian”?",
        a: "Wszystkie zmiany planu posiłków (dodane i usunięte zupy oraz drugie dania) wprowadzone w trakcie danego miesiąca w tabeli lub w oknie „Zmień dane”, wraz z datą, godziną i rodzajem operacji."
      },
      {
        q: "Dlaczego przy odwoływaniu w oknie „Zmień dane” część dni jest nieaktywna?",
        a: "Nie można odwołać posiłku w dniu, w którym uczeń nie miał go zaplanowanego albo w dniu wolnym od szkoły. Takie pola są zablokowane automatycznie."
      }
    ]
  },
  {
    id: "odwolywanie-po-klasach",
    number: "05",
    title: "Odwoływanie obiadów dla całych klas",
    shortTitle: "Odwoływanie po klasach",
    category: "Codzienna praca",
    iconName: "Bus",
    description: "Grupowe odwoływanie i przywracanie posiłków dla wybranej klasy (np. na wycieczkę, wyjście edukacyjne lub rekolekcje).",
    content: `### Kiedy używać tego modułu
Moduł **🏫 Zmień dane po klasach** (dostępny na górnym pasku w widoku **Dane zbiorcze**) pozwala w jednym miejscu odwołać obiady wszystkim uczniom wybranej klasy w jednym dniu lub w kilku wybranych dniach miesiąca – bez otwierania karty każdego dziecka z osobna.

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

> 💡 **Ochrona indywidualnych nieobecności**: Zapisując odwołania dla wybranej klasy (lub używając przycisku **Przywróć wszystkie dni**), nie musisz się obawiać o wcześniejsze pojedyncze odwołania z powodu choroby – program nigdy nie czyści dni, w których odwołanie dotyczyło tylko części uczniów.`,
    screenshots: [
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 114037.png",
        caption: "Okno grupowego odwoływania posiłków po klasach dla wycieczek szkolnych"
      }
    ],
    steps: [
      "Przejdź do widoku „Dane zbiorcze” (przycisk w lewym panelu) i kliknij „🏫 Zmień dane po klasach” na górnym pasku.",
      "Wybierz odpowiednią klasę z listy po lewej stronie.",
      "Zaznacz dni nieobecności klasy (albo kliknij „Odwołaj wszystkie dni” / „Przywróć wszystkie dni”).",
      "Kliknij „Zapisz odwołania” – program automatycznie naniesie odpisy u wszystkich uczniów tej klasy, którzy mieli zaplanowane obiady."
    ],
    faq: [
      {
        q: "Co jeśli jedno dziecko z klasy ma wykupione tylko zupy, a inne pełne obiady?",
        a: "Każdemu uczniowi odwołane zostanie dokładnie to, co miał zaplanowane na dany dzień – bez ręcznego sprawdzania."
      },
      {
        q: "Co zrobić, jeśli dwoje dzieci z klasy nie jedzie na wycieczkę i zje obiad w szkole?",
        a: "Najpierw odwołaj dzień dla całej klasy, a potem otwórz na liście po lewej te dwoje dzieci i usuń u nich odwołanie w tym jednym dniu."
      },
      {
        q: "Jak cofnąć odwołanie, gdy wycieczka została przełożona?",
        a: "Otwórz „Zmień dane po klasach”, wybierz klasę, odznacz dany dzień i kliknij „Zapisz odwołania”."
      }
    ]
  },
  {
    id: "dane-zbiorcze-kuchnia",
    number: "06",
    title: "Dane zbiorcze dla kuchni i filtr diet",
    shortTitle: "Dane zbiorcze i diety",
    category: "Kuchnia i raporty",
    iconName: "ChefHat",
    description: "Podgląd łącznej liczby posiłków dla całej szkoły, filtrowanie tabeli według wybranej diety oraz zbiorcza historia zmian.",
    content: `### Widok zapotrzebowania całej szkoły
Przycisk **Dane zbiorcze** w lewym panelu wyświetla łączną liczbę posiłków dla wszystkich uczniów i pracowników placówki w wybranym miesiącu.
- Układ tabeli jest taki sam jak u pojedynczego ucznia (dni robocze, rozbicie na zupę i II danie, przypięte kolumny boczne, podsumowanie **Razem** po prawej).
- Komórki w tym widoku są **tylko do odczytu** – niczego nie zmienisz tu przypadkiem.
- W wierszu **Wykonane** (zielonym) widać dokładną liczbę zup i drugich dań do wydania każdego dnia po uwzględnieniu odwołań i dni wolnych.

### Filtrowanie według diety
W prawym górnym rogu widoku zbiorczego znajduje się rozwijana lista wyboru diety:
- Domyślnie wybrana jest opcja **📊 Dane zbiorcze (wszyscy)** – pokazuje łączną liczbę porcji dla całej szkoły.
- Wybranie konkretnej diety (np. **🥗 Dieta: Bezglutenowa**, **Dieta: Wegetariańska**, **Dieta: Brak**) natychmiast przelicza całą tabelę wyłącznie dla osób korzystających z tej diety.
- Nagłówek tabeli aktualizuje nazwę i wyświetla licznik osób, np. \`Osób na diecie: 8 (z 120)\`.
- **Spójny eksport do Excela**: Jeśli przy włączonym filtrze diety klikniesz **Eksport danych**, wygenerowany plik Excel będzie zawierał wyłącznie osoby na wybranej diecie.

### Zbiorcza historia zmian
Pod tabelą danych zbiorczych znajduje się przycisk **🕒 Zobacz historię zmian**. Otwiera on zbiorczy wykaz wszystkich korekt planu posiłków wykonanych w bieżącym miesiącu w całej szkole:
- **Wiersz szkolny na górze**: Pokazuje łączny bilans dodanych i usuniętych zup oraz drugich dań w całej placówce oraz liczbę osób ze zmianami.
- **Jeden wiersz na osobę**: Dla każdego ucznia wyświetla się skrócona suma netto (\`Imię i nazwisko\`, \`Zupy (+ / −)\`, \`Drugie dania (+ / −)\`), bez rozbijania na pojedyncze dni.
- **Tylko osoby ze zmianami**: Uczniowie, u których nic się nie zmieniło, nie są pokazywani na liście.
- **Wyszukiwarka**: Pozwala szybko przefiltrować listę po nazwisku lub klasie.
- **Podgląd szczegółów**: **Dwukrotne kliknięcie** wiersza wybranej osoby otwiera jej szczegółową, chronologiczną historię zmian z dokładnymi datami i godzinami.`,
    screenshots: [
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 113544.png",
        caption: "Widok 'Dane zbiorcze' – dzienne sumy zup i drugich dań dla kuchni oraz łączne podsumowanie finansowe stołówki"
      }
    ],
    steps: [
      "Kliknij przycisk „Dane zbiorcze” w lewym panelu nad listą uczniów.",
      "Odczytaj dzienne liczby zup i drugich dań do przygotowania przez kuchnię (wiersz Wykonane).",
      "Aby sprawdzić porcje specjalne, rozwiń listę w prawym górnym rogu i wybierz konkretną dietę – tabela i licznik osób przeliczą się od razu.",
      "Kliknij „🕒 Zobacz historię zmian” pod tabelą, aby sprawdzić bilans korekt w całej szkole (dwukrotne kliknięcie osoby pokaże jej szczegóły)."
    ],
    faq: [
      {
        q: "Jak szybko sprawdzić, ile obiadów bezglutenowych lub wegetariańskich trzeba dziś wydać?",
        a: "W widoku „Dane zbiorcze” rozwiń listę w prawym górnym rogu i wybierz nazwę diety. Tabela natychmiast pokaże liczbę porcji wyłącznie dla osób na tej diecie."
      },
      {
        q: "Czy mogę wyeksportować do Excela listę tylko dla jednej diety?",
        a: "Tak. Wybierz tę dietę w filtrze w prawym górnym rogu, a następnie kliknij „Eksport danych”."
      },
      {
        q: "Dlaczego w zbiorczej historii zmian nie widać wszystkich uczniów szkoły?",
        a: "Dla przejrzystości program pokazuje tam wyłącznie osoby, u których w danym miesiącu faktycznie zmieniono plan posiłków."
      }
    ]
  },
  {
    id: "seryjna-wysylka-email",
    number: "07",
    title: "Wiadomości e-mail i edytor szablonów",
    shortTitle: "E-mail i szablony",
    category: "Wiadomości e-mail",
    iconName: "Mail",
    description: "Wysyłka pojedyncza i seryjna do rodziców, tworzenie i edycja własnych szablonów wiadomości, wstawianie znaczników oraz konfiguracja poczty.",
    content: `### Wysyłka pojedyncza do rodzica
Okno pojedynczej wiadomości otworzysz na dwa sposoby: przyciskiem **✉️ Wyślij e-mail** na górnym pasku (gdy wybrany jest uczeń) albo przyciskiem **✉️ Napisz wiadomość** w profilu ucznia.

#### Automatyczna kwota i termin płatności
Program sam uzupełnia dane wybranego dziecka i miesiąca:
- **Kwota do zapłaty**: Liczona jest z posiłków wykonanych (wydanych). Jeśli w danym miesiącu wykonanie wynosi jeszcze 0 zł (np. rozliczenie wysyłane z góry), program automatycznie podstawia kwotę za posiłki zaplanowane.
- **Termin płatności**: Wyznaczany jest na podstawie dnia ustawionego w Ustawieniach (np. 10. dzień miesiąca). Jeśli ten dzień w bieżącym miesiącu już minął, program sam podpowiada termin **za 7 dni od dziś**.
- Przed wysłaniem możesz dowolnie poprawić temat i treść, a przycisk **🔄 Resetuj** przywraca oryginalny tekst wybranego szablonu. Wiadomość wysyłana jest jako czysty tekst.

#### Wiele adresów e-mail dla jednego ucznia
- W polu odbiorcy możesz wpisać kilka adresów **oddzielonych średnikiem (\`;\`)**, np. \`mama@poczta.pl; tata@poczta.pl\`.
- Program sam usuwa zbędne spacje i duplikaty oraz wysyła wiadomość na wszystkie wpisane adresy (działa przez SMTP, Microsoft 365 i Outlook).
- Jeśli w oknie wysyłki wpiszesz lub poprawisz adres e-mail, program **automatycznie zapisze go w profilu ucznia** (także w trybie Outlook).

### Wysyłka seryjna (masowa)
Dostępna w widoku **Dane zbiorcze** po kliknięciu **✉️ Wyślij e-mail seryjnie**. Pozwala wysłać spersonalizowane wiadomości do całej szkoły lub wybranej klasy naraz.

#### Filtrowanie i zaznaczanie odbiorców
- **Filtr klasy**: Lista wszystkich klas oraz opcja **„Brak klasy”**.
- **Wyszukiwarka**: Szuka po nazwisku ucznia lub adresie e-mail.
- **Tylko z adresem e-mail**: Ukrywa osoby bez wpisanego adresu (osoby z adresem są domyślnie zaznaczone; przy braku adresu widać ostrzeżenie \`⚠️ Brak adresu e-mail\`).
- **Przyciski szybkiego wyboru**: **Zaznacz wszystkich**, **Odznacz wszystkich**, **Zaznacz tylko z e-mailem**. Przyciski działają na aktualnie widoczną (przefiltrowaną) listę, a licznik pokazuje, ile wiadomości zostanie wysłanych.

#### Pasek postępu i statusy wysyłki
- Podczas wysyłania widać pasek postępu (np. \`Wysyłanie 45 z 120: Kowalski Jan…\`) oraz status przy każdym uczniu: \`Oczekuje\`, \`Wysyłanie...\`, \`✓ Wysłano\`, \`❌ Błąd\` (po najechaniu myszką widać dokładną przyczynę błędu) lub \`Pominięto (brak e-maila)\`.
- Program robi krótkie przerwy między wiadomościami, aby serwer pocztowy nie zablokował wysyłki jako spamu.
- W każdej chwili możesz bezpiecznie zatrzymać wysyłkę przyciskiem **Przerwij wysyłanie**.

> 💡 Wysyłka seryjna działa wyłącznie w trybach automatycznych (**SMTP** lub **Microsoft 365**). Program **Outlook** jest przeznaczony wyłącznie do wysyłki pojedynczej.

### Edytor szablonów wiadomości
W oknie wysyłki (zarówno pojedynczej, jak i seryjnej) tuż obok listy wyboru szablonu znajduje się przycisk **✏️ Edytuj szablony**. Przełącza on bieżące okno w wbudowany **Edytor szablonów wiadomości** (do wysyłki wracasz przyciskiem **◀ Powrót do wysyłki**).

[[screenshot:edytor_szablonow_email]]

#### Gotowe wzory, tworzenie nowych i edycja starych
Domyślnie program zawiera 4 gotowe szablony: **Zbliżający się termin płatności**, **Powiadomienie o zaległej płatności**, **Miesięczne rozliczenie obiadów** oraz **Własna wiadomość**. Możesz je dowolnie zmieniać oraz dodawać własne:
- **Tworzenie nowego szablonu**: Kliknij **+ Nowy szablon** w lewym panelu, wybierz ikonę, wpisz nazwę (widoczną na liście wyboru), wzór tematu oraz wzór treści, a następnie kliknij **💾 Zapisz zmiany**.
- **Edycja istniejącego szablonu**: Wybierz szablon z listy po lewej stronie, popraw jego nazwę, ikonę, temat lub treść i kliknij **💾 Zapisz zmiany**.
- **Usuwanie szablonu**: Przycisk **🗑 Usuń szablon** kasuje wybrany wzór po potwierdzeniu (program nie pozwoli usunąć ostatniego szablonu na liście).
- **Przywracanie fabrycznych wzorów**: Przycisk **🔄 Przywróć domyślne** w prawym górnym rogu przywraca oryginalny zestaw 4 szablonów (po potwierdzeniu).
- **Ochrona niezapisanych zmian**: Jeśli zmienisz tekst szablonu i spróbujesz przejść do innego wzoru albo wrócić do wysyłki bez zapisania, program zapyta, czy zapisać zmiany.
- **Trwały zapis w bazie**: Wszystkie szablony zapisują się w bazie danych (SQLite lub PostgreSQL), są od razu dostępne w wysyłce pojedynczej i seryjnej, a także przenoszone w narzędziu **Przenieś dane**.

#### Znaczniki automatyczne i podpowiedzi (Tab)
Znaczniki w nawiasach kwadratowych to pola, które program **sam podmienia** na właściwe dane ucznia przed wysłaniem wiadomości. Wszystkie rozpoznane znaczniki są wyróżnione w tekście wyraźnym **kolorem niebiesko-fioletowym (indygo)**, więc od razu odróżniają się od zwykłego tekstu.

Jak najszybciej wstawić znacznik podczas pisania tematu lub treści?
1. **Kliknięciem** – w edytorze szablonów kliknij wybrany znacznik na dolnym pasku *„Dostępne znaczniki automatyczne”*.
2. **Z klawiatury (klawisz \`Tab\`)** – wpisz znak \`[\` (albo początek nazwy, np. \`[kw\`, \`[naz\`, \`[mies\` – działa też bez polskich znaków!). Przy kursorze pojawi się lista podpowiedzi; naciśnij \`Tab\` lub \`Enter\`, aby wstawić wybrany znacznik (strzałkami \`↑\`/\`↓\` zmienisz pozycję, a \`Esc\` zamknie listę).

| Znacznik | Co program wstawi automatycznie |
|---|---|
| \`[nazwisko i imię ucznia]\` | Nazwisko i imię dziecka |
| \`[klasa]\` | Klasa ucznia (lub „brak klasy”) |
| \`[miesiąc]\` | Wybrany miesiąc rozliczeniowy |
| \`[kwota do zapłaty]\` | Wyliczona kwota w zł |
| \`[termin płatności]\` | Wyznaczona data płatności |
| \`[numer konta]\` | Numer konta bankowego szkoły z Ustawień |
| \`[podpis nadawcy]\` | Podpis nadawcy z Ustawień (domyślnie *Stołówka Szkolna*) |
| \`[liczba wydanych posiłków]\` | Łączna liczba wydanych zup i drugich dań |
| \`[zupy wydane]\` / \`[drugie dania wydane]\` | Osobna liczba wydanych zup oraz drugich dań |
| \`[liczba odwołanych posiłków]\` | Łączna liczba odwołanych posiłków |
| \`[zupy odwołane]\` / \`[drugie dania odwołane]\` | Osobna liczba odwołanych zup oraz drugich dań |

### Tryby wysyłki poczty (Outlook, SMTP, Microsoft 365)
Sposób wysyłki konfiguruje się w **Ustawieniach → Ustawienia wiadomości e-mail**:

#### Tryb półautomatyczny – Microsoft Outlook
- Program otwiera zainstalowany na komputerze Microsoft Outlook z gotowym odbiorcą, tematem i wyliczoną treścią – wystarczy kliknąć „Wyślij” w Outlooku.
- Nie trzeba wpisywać haseł ani adresów serwerów pocztowych. Opcje IMAP i kopii BCC są ukryte, ponieważ Outlook sam zapisuje wysłane wiadomości.
- Przycisk **„Sprawdź domyślny program pocztowy w systemie Windows”** ułatwia sprawdzenie ustawień systemu.

#### Tryb automatyczny – SMTP i Microsoft 365
Wysyła wiadomości w tle (pojedynczo i seryjnie) bez otwierania programu pocztowego:
- **Protokół SMTP**: Działa z pocztą szkolną, Gmail (wymaga 16-znakowego hasła aplikacji Google), home.pl, nazwa.pl itp. Wpisuje się host, port, adres e-mail, hasło (z ikoną podglądu 👁) i szyfrowanie SSL/TLS.
- **Microsoft 365 (Graph API)**: Wysyłka ze szkolnego konta Microsoft 365 za pomocą kluczy aplikacji (*Tenant ID*, *Client ID*, *Client Secret* z uprawnieniem \`Mail.Send\`) – bez podawania osobistego hasła intendenta.
- **Przyciski testowe**: Przed wysyłką do rodziców kliknij **Wyślij e-mail testowy** lub **Wyślij test przez Microsoft 365**, aby sprawdzić poprawność ustawień.

### Kopie wysłanych wiadomości i bezpieczeństwo haseł
- **Zapis w folderze „Wysłane” (IMAP)**: W trybie automatycznym program domyślnie zapisuje kopię każdej wysłanej wiadomości na serwerze pocztowym w folderze *Elementy wysłane* (jako przeczytaną). Jeśli nie wpiszesz osobnego adresu serwera IMAP, program wyprowadzi go sam z adresu SMTP (np. \`smtp.szkola.pl\` → \`imap.szkola.pl\`).
- **Ukryta kopia (BCC / UDW)**: Opcja przesyłająca ukrytą kopię każdej wiadomości na Twoją skrzynkę – przydatna, jeśli szkolny serwer nie obsługuje IMAP.
- **Podpis nadawcy**: Pole *„Nazwa nadawcy / Twój podpis”* wstawiane automatycznie na końcu wiadomości.
- **Ściśle lokalne i szyfrowane hasła**: Hasło poczty oraz klucze Microsoft 365 zapisywane są **wyłącznie lokalnie na tym komputerze** w pliku \`%USERPROFILE%\\Dinner_App\\email_config.json\` i automatycznie **szyfrowane mechanizmem systemu Windows**. Nigdy nie trafiają do bazy danych – inni pracownicy w sieci nie mają do nich dostępu.`,
    screenshots: [
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 114642.png",
        caption: "Moduł seryjnej wysyłki e-mail z podglądem szablonu, znacznikami i listą odbiorców"
      },
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 113810.png",
        caption: "Ustawienia poczty: wybór trybu Outlook vs SMTP / Microsoft 365",
        size: "small"
      }
    ],
    inlineScreenshots: {
      edytor_szablonow_email: {
        src: "/screenshots/edytor_szablonow_email.jpg",
        caption: "Edytor szablonów wiadomości – tworzenie nowych wzorów, edycja treści i wstawianie znaczników automatycznych"
      }
    },
    steps: [
      "Aby wysłać wiadomość do jednego rodzica, kliknij „✉️ Napisz wiadomość” w profilu ucznia. Aby wysłać wiadomości masowo, otwórz „Dane zbiorcze” i kliknij „✉️ Wyślij e-mail seryjnie”.",
      "Wybierz szablon z listy. Jeśli chcesz zmienić jego treść na stałe lub utworzyć nowy wzór, kliknij „✏️ Edytuj szablony”, wprowadź zmiany (możesz klikać znaczniki na dolnym pasku lub wpisać [ i nacisnąć Tab), zapisz je i kliknij „◀ Powrót do wysyłki”.",
      "W wysyłce seryjnej wybierz odbiorców za pomocą filtru klasy lub przycisku „Zaznacz tylko z e-mailem”.",
      "Sprawdź termin płatności i kliknij przycisk wysyłki – w trybie seryjnym obserwuj pasek postępu i statusy na żywo."
    ],
    faq: [
      {
        q: "Czy własne lub zmienione szablony e-mail trzeba tworzyć osobno dla wysyłki pojedynczej i seryjnej?",
        a: "Nie. Wszystkie szablony zapisują się w bazie danych i są od razu widoczne zarówno w oknie wysyłki pojedynczej, jak i seryjnej."
      },
      {
        q: "Co zrobić, jeśli przez pomyłkę zepsuję treść domyślnego szablonu?",
        a: "W edytorze szablonów kliknij przycisk „🔄 Przywróć domyślne” w prawym górnym rogu – po potwierdzeniu program przywróci oryginalne 4 szablony. Jeśli chcesz cofnąć tylko jednorazową poprawkę przed wysłaniem, użyj przycisku „🔄 Resetuj”."
      },
      {
        q: "Skąd program bierze kwotę do zapłaty na początku miesiąca, gdy posiłki wykonane wynoszą 0 zł?",
        a: "Jeśli w wybranym miesiącu nie ma jeszcze posiłków wykonanych (0 zł), program automatycznie podstawia kwotę z posiłków zaplanowanych."
      },
      {
        q: "Czy inni pracownicy podłączeni do wspólnej bazy zobaczą hasło do mojej poczty?",
        a: "Nie. Ustawienia poczty zapisują się wyłącznie na Twoim komputerze (w folderze profilu użytkownika), a hasła i klucze są szyfrowane przez system Windows i nigdy nie trafiają do bazy danych."
      }
    ]
  },
  {
    id: "eksport-excel",
    number: "08",
    title: "Eksport raportów do Excela (.xlsx)",
    shortTitle: "Eksport do Excela",
    category: "Kuchnia i raporty",
    iconName: "Download",
    screenshotLayout: "grid",
    description: "Generowanie gotowych arkuszy Excel (.xlsx) dla pojedynczego ucznia, księgowości oraz kuchni z kolorowym oznaczeniem statusów.",
    content: `### Karty podsumowania przed eksportem
Przycisk **📊 Eksport danych** na górnym pasku otwiera okno eksportu. Zanim zapiszesz plik, u góry okna zobaczysz trzy karty podsumowania z liczbą sztuk oraz kwotami w zł dla posiłków:
- 🔵 **Planowanych**,
- 🔴 **Odwołanych**,
- 🟢 **Do zapłaty (Wykonanych)**.

### Trzy rodzaje raportów Excel
Dostępny rodzaj raportu zależy od tego, czy klikniesz **Eksport danych** w widoku jednego ucznia, czy w widoku **Dane zbiorcze**:

#### Ewidencja pojedynczego ucznia (1:1)
- Tworzy arkusz będący wierną kopią tabeli ucznia z programu.
- Zawiera nazwisko, klasę, miesiąc, podział na zupę i II danie, wiersze *Planowane*, *Odwołane*, *Wykonane*, dni wolne na żółto oraz podsumowanie w kolumnie *Razem*.
- Program sam podpowiada nazwę pliku, np. \`Kowalski_Jan_09.2026.xlsx\`.

#### Raport zbiorczy – podsumowanie łączne
- Lista wszystkich osób (ułożona alfabetycznie) z kolumnami: **klasa**, **nazwisko i imię**, **zupa**, **drugie danie**, **razem (zł)**.
- **Kolory statusów**: Komórka z nazwiskiem jest automatycznie pokolorowana według statusu – **zielony** (SFCH), **pomarańczowy** (MOPS), **niebieski** (Pracownik), białe tło dla pozostałych osób.
- Na dole tabeli znajduje się wiersz **Łącznie** z sumą posiłków i kwot dla całej placówki.
- Osoby bez żadnego posiłku w danym miesiącu nie są umieszczane w zestawieniu, a dni wolne są wykluczone z wyliczeń.

#### Raport zbiorczy – szczegółowy rozkład na dni
- Pełna tabela: osoby w wierszach, wszystkie dni robocze miesiąca w kolumnach z podziałem na zupę i drugie danie.
- Zawiera kolorowe oznaczenia statusów (SFCH / MOPS / Pracownik), żółte kolumny dla dni wolnych, kolumnę *Razem* oraz dzienne sumy na dole arkusza.

### Eksport dla wybranej diety
Jeżeli w widoku **Dane zbiorcze** włączysz filtr konkretnej diety (np. *Dieta: Bezglutenowa*), kliknięcie **Eksport danych** zapisze raport obejmujący **wyłącznie osoby na tej diecie** (nazwa diety zostanie też automatycznie dopisana do nazwy pliku).`,
    screenshots: [
      {
        src: "/screenshots/eksport_indywidualny_excel.png",
        caption: "Okno eksportu danych indywidualnego ucznia z kartami podsumowania kwotowego"
      },
      {
        src: "/screenshots/eksport_zbiorczy_excel.png",
        caption: "Eksport danych zbiorczych: wybór podsumowania łącznego lub szczegółowego rozkładu na dni"
      }
    ],
    steps: [
      "Otwórz wybranego ucznia (dla raportu indywidualnego) albo widok „Dane zbiorcze” (dla raportu całej szkoły lub jednej diety).",
      "Kliknij przycisk „📊 Eksport danych” na górnym pasku.",
      "Sprawdź liczby i kwoty na kartach podsumowania w oknie eksportu.",
      "Wybierz wariant raportu (Podsumowanie łączne lub Szczegółowy rozkład na dni), kliknij „Eksportuj do pliku Excel” i wskaż miejsce zapisu."
    ],
    faq: [
      {
        q: "Jak w wyeksportowanym pliku Excel rozpoznać uczniów z MOPS, SFCH oraz pracowników?",
        a: "W raportach zbiorczych komórka z nazwiskiem jest pokolorowana automatycznie: zielony oznacza SFCH, pomarańczowy MOPS, a niebieski Pracownika."
      },
      {
        q: "Czy plik .xlsx otworzy się w darmowym LibreOffice Calc albo w Arkuszach Google?",
        a: "Tak. Pliki zapisywane są w standardowym formacie .xlsx obsługiwanym przez Microsoft Excel, LibreOffice Calc i Arkusze Google."
      },
      {
        q: "Dlaczego w raporcie zbiorczym brakuje kilku uczniów z mojej listy?",
        a: "Aby nie zaśmiecać zestawień dla księgowości, osoby bez żadnego posiłku w wybranym miesiącu nie są dodawane do raportu zbiorczego."
      }
    ]
  },
  {
    id: "ustawienia-cennik-dni-wolne",
    number: "09",
    title: "Ustawienia, cennik i dni wolne",
    shortTitle: "Ustawienia i dni wolne",
    category: "Ustawienia i dane",
    iconName: "Settings",
    description: "Konfiguracja stawek za posiłki, numeru konta bankowego, kalendarza dni wolnych od szkoły, resetu danych oraz sekcji „O aplikacji”.",
    content: `### Układ panelu Ustawienia
Panel **⚙️ Ustawienia** (otwierany z lewego panelu) zawiera **8 rozwijanych kart** – kliknij nagłówek wybranej sekcji, aby ją rozwinąć:
1. **Cennik obiadów**,
2. **Dane do przelewu i płatności**,
3. **Ustawienia wiadomości e-mail** *(opisane w rozdziale 07)*,
4. **Dni wolne od szkoły**,
5. **Baza danych** *(opisana w rozdziale 11)*,
6. **Przejście na nowy rok szkolny** *(opisane w rozdziale 10)*,
7. **Resetowanie wszystkich danych**,
8. **O aplikacji**.

Na dole panelu znajdują się dwa przyciski: **Powrót** (zamyka Ustawienia bez zapisywania zmian) oraz **💾 Zamknij i zapisz** (zapisuje parametry i od razu przelicza dane w programie).

### Cennik obiadów i dane do przelewu
- **Stawki za posiłki**: Osobna cena za **zupę** (domyślnie 5,00 zł) i **drugie danie** (domyślnie 15,00 zł). Można wpisywać kwoty z kropką lub przecinkiem. Po kliknięciu **Zamknij i zapisz** wszystkie sumy w programie przeliczają się od razu.
- **Numer rachunku bankowego**: Konto szkoły automatycznie podstawiane do szablonów e-mail w miejscu znacznika \`[numer konta]\`.
- **Domyślny dzień płatności**: Dzień miesiąca (np. \`10\`), na podstawie którego program podpowiada termin płatności w wiadomościach do rodziców.

### Kalendarz dni wolnych od szkoły
Sekcja **Dni wolne od szkoły** służy do zaznaczania świąt, ferii, przerw świątecznych i dni dyrektorskich dla całej placówki jednocześnie.

#### Oznaczanie i usuwanie dni wolnych
- Kliknij wybrany dzień w kalendarzu, aby oznaczyć go jako wolny (pojawi się żółte tło i napis **„Wolne”**). Ponowne kliknięcie cofa oznaczenie.
- **Blokada weekendów**: Soboty i niedziele są nieklikalne – nie można ich przypadkiem dodać jako dni wolne od szkoły.
- **Lista pod kalendarzem**: Pod kalendarzem widać wykaz wszystkich dni wolnych w przeglądanym miesiącu z przyciskiem \`✕\` przy każdej dacie oraz przycisk **Wyczyść dni wolne w tym miesiącu** usuwający wszystkie oznaczenia z danego miesiąca.

#### Bezpieczne ukrywanie posiłków (plany nie znikają)
- Oznaczenie dnia jako wolnego natychmiast podświetla ten dzień na żółto we wszystkich tabelach, blokuje jego edycję i zeruje opłaty za ten dzień (również w danych zbiorczych, eksporcie i wyliczeniach e-mail).
- **Plany obiadów nie są kasowane**: Jeśli dzień wolny zaznaczysz przez pomyłkę albo jego termin się zmieni, wystarczy go odznaczyć – zapisane wcześniej obiady wszystkich dzieci **natychmiast wrócą na swoje miejsce**.

### Resetowanie danych i sekcja „O aplikacji”
- **Resetowanie wszystkich danych (czerwona karta)**: Pozwala całkowicie wyczyścić bazę operacyjną (kartotekę osób, całą ewidencję obiadów, dni wolne oraz przywrócić domyślne ceny). Operacja wymaga potwierdzenia.
  - **Czego reset nie usuwa**: Konfiguracja poczty e-mail oraz ustawienia połączenia z bazą danych pozostają nienaruszone na komputerze.
- **O aplikacji**: Ostatnia karta w Ustawieniach pokazuje aktualny numer wersji programu, klikalny link do strony **ewidencja-obiadow.pl**, adres e-mail do pomocy technicznej (**ewidencja.obiadow@gmail.com** wraz z przyciskiem **📋 Kopiuj**) oraz zwięzłą informację o bezpieczeństwie danych i lokalnym szyfrowaniu haseł.`,
    screenshots: [
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 113627.png",
        caption: "Główny panel ustawień programu Dinner App z rozwijanymi kartami"
      },
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 113716.png",
        caption: "Ustawienia stawek cennika oraz numeru konta bankowego szkoły"
      }
    ],
    steps: [
      "Kliknij ikonę Ustawień (koło zębate) w lewym panelu nad listą osób.",
      "Rozwiń „Cennik obiadów” oraz „Dane do przelewu i płatności” i uzupełnij ceny posiłków, numer konta szkoły oraz dzień płatności.",
      "Rozwiń „Dni wolne od szkoły” i jednym kliknięciem zaznacz na kalendarzu święta, ferie lub dni dyrektorskie.",
      "Na końcu kliknij „💾 Zamknij i zapisz” na dole okna, aby utrwalić zmiany."
    ],
    faq: [
      {
        q: "Co się stanie, jeśli omyłkowo zaznaczę dzień wolny w normalny dzień nauki?",
        a: "Plany uczniów nie zostaną skasowane. Wystarczy ponownie kliknąć ten dzień na kalendarzu (lub nacisnąć „✕” na liście pod kalendarzem), a wszystkie obiady od razu wrócą."
      },
      {
        q: "Czy resetowanie danych w czerwonej karcie skasuje ustawienia mojej poczty e-mail?",
        a: "Nie. Reset czyści wyłącznie kartotekę osób, ewidencję obiadów, dni wolne i stawki. Ustawienia poczty i połączenia z bazą zostają na komputerze."
      },
      {
        q: "Gdzie mogę sprawdzić, jaką wersję programu mam obecnie zainstalowaną?",
        a: "Otwórz Ustawienia i rozwiń ostatnią kartę „O aplikacji” – znajduje się tam aktualny numer wersji oraz szybki kontakt do wsparcia."
      }
    ]
  },
  {
    id: "nowy-rok-szkolny",
    number: "10",
    title: "Przejście na nowy rok szkolny",
    shortTitle: "Nowy rok szkolny",
    category: "Ustawienia i dane",
    iconName: "GraduationCap",
    description: "Automatyczne podnoszenie numerów klas o 1, usuwanie absolwentów i opcjonalne czyszczenie zeszłorocznej ewidencji obiadów.",
    content: `### Automatyczne podnoszenie klas
Karta **Przejście na nowy rok szkolny** w Ustawieniach przygotowuje bazę szkoły do września jednym kliknięciem. Program rozpoznaje różne sposoby zapisu klas i podnosi numer o 1, zachowując wielkość liter oraz przedrostki:

| Zapis klasy w bazie | Po przejściu na nowy rok |
|---|---|
| \`1A\`, \`2b\`, \`7C\` | \`2A\`, \`3b\`, \`8C\` |
| \`0\`, \`0A\` *(zerówki)* | \`1\`, \`1A\` |
| \`I A\`, \`VII B\` *(cyfry rzymskie)* | \`II A\`, \`VIII B\` |
| \`klasa 3B\`, \`kl. 7A\`, \`oddział 2C\` | \`klasa 4B\`, \`kl. 8A\`, \`oddział 3C\` |
| *brak klasy* lub \`Nauczyciele\`, \`Personel\`, \`Sekretariat\` | **Bez zmian** *(personel jest automatycznie chroniony)* |

### Usuwanie absolwentów i reset posiłków
W karcie można skonfigurować dwie niezależne opcje:
1. **Usunięcie absolwentów** *(domyślnie włączone)*:
   - Usuwa z kartoteki (wraz z ewidencją obiadów) uczniów kończących szkołę.
   - Domyślny poziom klasy kończącej to **\`8\`** (szkoła podstawowa), ale możesz wpisać dowolną inną liczbę (np. \`4\` dla liceum lub \`5\` dla technikum). Rozpoznawane są różne zapisy tego poziomu (np. \`8\`, \`8A\`, \`kl. 8B\`).
   - Po odznaczeniu tej opcji rocznik kończący zostaje w bazie.
2. **Reset ewidencji posiłków** *(domyślnie włączony)*:
   - Czyści całą dotychczasową ewidencję obiadów ze wszystkich miesięcy, przygotowując pusty grafik na nowy rok szkolny.
   - Jeśli chcesz zachować zeszłoroczne rozliczenia do wglądu, po prostu odznacz tę opcję.

### Podgląd na żywo i bezpieczne zatwierdzenie
- Jeszcze przed uruchomieniem operacji karta wyświetla na bieżąco trzy liczniki: **Awans do wyższej klasy**, **Absolwenci (do usunięcia)** oraz **Bez zmian (personel / brak klasy)**.
- Po kliknięciu przycisku uruchomienia pojawia się okno potwierdzenia z dokładnymi liczbami oraz **przykładami zmian klas** (np. \`1A → 2A, 2B → 3B\`).
- Operacja wykonuje się w całości w jednym kroku – w razie jakiegokolwiek błędu nic nie zostanie zmienione.

> ⚠️ **Uwaga**: Przejścia na nowy rok szkolny nie można cofnąć. Przed wykonaniem tej operacji warto zrobić szybką kopię zapasową bazy danych (patrz rozdział 11).`,
    screenshots: [
      {
        src: "/screenshots/przejscie_na_nowy_rok_szkolny.png",
        caption: "Moduł przejścia na nowy rok szkolny: awans klas, usuwanie absolwentów oraz podgląd skutków operacji na żywo"
      }
    ],
    steps: [
      "Dla bezpieczeństwa utwórz najpierw kopię zapasową bazy w Ustawieniach → Baza danych.",
      "Rozwiń kartę „Przejście na nowy rok szkolny” w Ustawieniach.",
      "Sprawdź liczniki na żywo: liczbę osób do awansu, absolwentów do usunięcia i osób bez zmian.",
      "Ustaw klasę kończącą (domyślnie 8) oraz zdecyduj, czy wyczyścić zeszłoroczną ewidencję obiadów.",
      "Kliknij przycisk uruchomienia, przejrzyj podsumowanie w oknie potwierdzenia i zatwierdź operację."
    ],
    faq: [
      {
        q: "Co się stanie z nauczycielami i pracownikami podczas przejścia na nowy rok?",
        a: "Osoby bez wpisanej klasy lub z nazwą bez numeru (np. Nauczyciele, Personel, Sekretariat) są automatycznie pomijane i pozostają bez zmian."
      },
      {
        q: "Czy można podnieść klasy bez kasowania obiadów z poprzedniego roku?",
        a: "Tak – wystarczy odznaczyć opcję resetowania ewidencji posiłków przed uruchomieniem operacji."
      },
      {
        q: "Czy program obsłuży klasy zerowe (0A) oraz klasy zapisane cyframi rzymskimi (III B)?",
        a: "Tak. Zerówki przechodzą do klasy 1 (0A → 1A), a cyfry rzymskie również są podnoszone o jeden poziom (III B → IV B)."
      }
    ]
  },
  {
    id: "baza-danych-sqlite-postgres",
    number: "11",
    title: "Baza danych, kopia zapasowa i praca w sieci",
    shortTitle: "Baza i kopia zapasowa",
    category: "Ustawienia i dane",
    iconName: "Database",
    screenshotSize: "medium",
    description: "Praca na jednym komputerze lub w sieci szkolnej, tworzenie i przywracanie kopii zapasowych oraz przenoszenie danych między bazami.",
    content: `### Praca na jednym komputerze (baza lokalna SQLite)
Domyślnie **Dinner App** działa całkowicie lokalnie na Twoim komputerze – bez internetu i bez instalowania dodatkowych serwerów.

#### Gdzie zapisywane są pliki programu
Wszystkie lokalne pliki programu przechowywane są w folderze Twojego profilu Windows: \`%USERPROFILE%\\Dinner_App\\\` (plik bazy: \`dinner_app.db\`).
- Zapis w tym folderze gwarantuje, że **dane nie zginą** podczas aktualizacji ani ponownej instalacji programu (w tym ze sklepu Microsoft Store). Przy aktualizacji ze starszych wersji pliki ze starej lokalizacji są kopiowane automatycznie.
- W **Ustawieniach → Baza danych** przycisk **📂 Otwórz folder** (lub kliknięcie samej ścieżki pliku) od razu otwiera ten folder w Eksploratorze Windows.

#### Kopia zapasowa i przywracanie danych
W trybie bazy lokalnej (SQLite) masz do dyspozycji dwa wbudowane narzędzia chroniące dane stołówki:
- **💾 Utwórz kopię zapasową**: Jednym kliknięciem zapisuje pełną, bezpieczną kopię bazy \`.db\` we wskazanym miejscu (np. na pendrive lub dysku sieciowym) z automatyczną datą i godziną w nazwie (\`dinner_app_kopia_RRRR-MM-DD_GG-MM.db\`).
- **📥 Przywróć z kopii zapasowej**: Pozwala wgrać wcześniej zapisaną kopię bazy. Przed podmianą program:
  1. Sprawdza, czy wskazany plik jest poprawną bazą Dinner App,
  2. Prosi o potwierdzenie,
  3. **Automatycznie tworzy kopię bezpieczeństwa Twojej obecnej bazy** (\`dinner_app_przed_przywroceniem_...db\`),
  4. Bezpiecznie wczytuje dane i natychmiast odświeża wszystkie tabele.

### Praca na kilku komputerach (baza sieciowa PostgreSQL)
Jeśli na tych samych danych ma pracować jednocześnie kilka osób (np. intendent i księgowość), w karcie **Baza danych** można przełączyć program na wspólny szkolny serwer **PostgreSQL**.
- W oknie połączenia podaje się adres serwera (Host/IP), port (domyślnie \`5432\`), nazwę bazy, użytkownika oraz hasło (z ikoną podglądu 👁).
- Przycisk **🧪 Testuj połączenie** pozwala od razu sprawdzić, czy serwer odpowiada.
- **Awaryjne przełączenie przy braku sieci**: Jeśli przy uruchamianiu programu serwer szkolny będzie niedostępny, program zapyta, czy tymczasowo przełączyć się na lokalną bazę na komputerze, dzięki czemu możesz dalej pracować.

> 💡 Samo przełączenie trybu bazy (SQLite ↔ PostgreSQL) **nie kopiuje danych** – każda baza ma własny zestaw danych. Do skopiowania danych między nimi służy przycisk **🔀 Przenieś dane**.

### Podział danych i szyfrowanie haseł
| Rodzaj danych | Gdzie są zapisane | Czy są współdzielone w sieci? |
|---|---|---|
| Uczniowie, ewidencja obiadów, historia zmian, dni wolne | Baza danych (SQLite lub PostgreSQL) | Tak (w trybie sieciowym) |
| Cennik, numer konta, dzień płatności, lista diet, **szablony e-mail** | Baza danych (SQLite lub PostgreSQL) | Tak (w trybie sieciowym) |
| Konfiguracja poczty e-mail i hasła (\`email_config.json\`) | Tylko na tym komputerze (**szyfrowane przez Windows**) | **Nie** |
| Parametry połączenia z bazą (\`database_config.json\`) | Tylko na tym komputerze (**szyfrowane przez Windows**) | **Nie** |

### Przenoszenie danych między bazami
Przycisk **🔀 Przenieś dane** w karcie **Baza danych** pozwala przenosić dane w obu kierunkach: z komputera na serwer (**SQLite → PostgreSQL**) oraz z serwera na komputer (**PostgreSQL → SQLite**).

Dostępne są dwa tryby przenoszenia:
1. **🛡️ Miękkie przeniesienie (zalecane – bezpieczne łączenie)**:
   - Dopisuje brakujących uczniów, uzupełnia puste pola w profilach oraz dodaje brakujące dni obiadów i dni wolne.
   - **Nigdy nie nadpisuje** danych już istniejących w bazie docelowej (np. wpisanych e-maili, telefonów, obiadów czy numeru konta).
2. **⚠️ Twarde przeniesienie (pełne nadpisanie)**:
   - Całkowicie czyści bazę docelową i wstawia dokładną kopię danych z bazy źródłowej (wraz z ustawieniami, dietami i szablonami e-mail). Wymaga wyraźnego potwierdzenia w oknie ostrzegawczym.

Podczas przenoszenia widoczny jest pasek postępu (\`0–100%\`), a na koniec wyświetla się szczegółowe podsumowanie. Lokalna konfiguracja poczty e-mail nigdy nie jest ruszana.`,
    screenshots: [
      {
        src: "/screenshots/Zrzut ekranu 2026-09-21 113955.png",
        caption: "Wybór trybu pracy bazy: Lokalna SQLite lub Sieciowa PostgreSQL oraz narzędzia synchronizacji"
      }
    ],
    steps: [
      "Otwórz Ustawienia i rozwiń sekcję „Baza danych”.",
      "Aby zabezpieczyć dane w trybie lokalnym, kliknij „💾 Utwórz kopię zapasową” i zapisz plik np. na pendrive (folder z bazą otworzysz przyciskiem „📂 Otwórz folder”).",
      "Aby pracować w sieci, wybierz „Sieciowa baza (PostgreSQL)”, wpisz dane serwera i kliknij „🧪 Testuj połączenie”.",
      "Aby skopiować lub połączyć dane między bazą lokalną a sieciową, kliknij „🔀 Przenieś dane” i wybierz zalecane „Miękkie przeniesienie”."
    ],
    faq: [
      {
        q: "Jak najprościej zrobić kopię zapasową danych na pendrive?",
        a: "Wejdź w Ustawienia → Baza danych i kliknij „💾 Utwórz kopię zapasową”. Wybierz pendrive jako miejsce zapisu – program sam utworzy plik z dzisiejszą datą i godziną."
      },
      {
        q: "Czy przy przywracaniu starej kopii zapasowej mogę bezpowrotnie stracić obecne dane?",
        a: "Nie. Zanim program wczyta plik z kopii, automatycznie zapisuje w folderze bazy zapasową kopię Twoich dotychczasowych danych."
      },
      {
        q: "Co się stanie, jeśli rano w szkole nie będzie działać sieć i serwer PostgreSQL?",
        a: "Przy uruchamianiu program wykryje brak połączenia i zaproponuje tymczasowe przełączenie na lokalną bazę SQLite, żeby można było dalej pracować."
      },
      {
        q: "Czym różni się Miękkie przeniesienie od Twardego przeniesienia danych?",
        a: "Miękkie przeniesienie bezpiecznie łączy dane (dopisuje tylko braki i nie nadpisuje istniejących wpisów). Twarde przeniesienie całkowicie kasuje bazę docelową i zastępuje ją kopią z bazy źródłowej."
      }
    ]
  }
];
