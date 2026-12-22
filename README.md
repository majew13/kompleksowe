# Kompleksowe Sprzątanie: strona internetowa

Gotowa strona statyczna. Nie wymaga instalacji ani budowania: wystarczy otworzyć `index.html`.

## Pliki
| Plik | Do czego służy |
|---|---|
| `index.html` | treść strony |
| `404.html` | strona błędu |
| `assets/style.css` | wygląd; kolory są na początku, w `:root` |
| `assets/script.js` | ściągaczka, wybór usług, formularz, opinie |
| `assets/szyba-brud.webp` | obraz brudu na szybie w nagłówku |
| `assets/fonts/` | kroje pisma z licencjami OFL |
| `robots.txt`, `sitemap.xml` | informacje dla wyszukiwarek |

## Wgranie na GitHub
1. Rozpakuj ZIP na komputerze.
2. Na github.com kliknij **New repository**, wpisz nazwę, na przykład `kompleksowe-sprzatanie`, i utwórz repozytorium.
3. Kliknij **uploading an existing file**.
4. Przeciągnij **zawartość** rozpakowanego folderu, razem z folderem `assets`. Plik `index.html` musi być na samej górze, nie w podfolderze.
5. Kliknij **Commit changes**.

## Podgląd w internecie (GitHub Pages)
1. W repozytorium otwórz **Settings**, potem **Pages**.
2. W polu Source wybierz **Deploy from a branch**, gałąź `main`, folder `/ (root)`, i kliknij **Save**.
3. Po chwili pojawi się adres `https://TWOJA-NAZWA.github.io/kompleksowe-sprzatanie/`.

W darmowym planie GitHub Pages wymaga publicznego repozytorium. Nie wgrywaj do niego haseł.
Nie podłączaj jeszcze domeny kompleksowesprzatanie.pl: zastąpiłoby to obecną stronę na WordPressie.

## Ściągaczka
Pierwsze wejście danego dnia pokazuje brudne okno. Gdy gość przesunie ściągaczkę, jej pozycja zapisuje się w jego przeglądarce (localStorage, wpis `sciagaczka`) i znika po północy według zegara jego urządzenia. Zapis zawiera tylko datę i pozycję i nie jest nigdzie wysyłany.

## Formularz
GitHub Pages nie wysyła wiadomości. Formularz sprawdza dane i otwiera gotowy e-mail w programie pocztowym klienta, który musi kliknąć „Wyślij”. Strona nie zapisuje danych. Zwykła wysyłka wymaga usługi formularzy albo WordPressa oraz polityki prywatności.

## Opinie z Google
Na stronie są średnia i liczba opinii z 22 grudnia 2026 oraz jeden fragment. Żeby opinie wczytywały się same:
1. W Google Cloud włącz **Places API (New)** i płatności. Usługa może być płatna, ustaw limit zapytań.
2. Utwórz klucz i ogranicz go do adresu strony (Websites) oraz do Places API (New).
3. Wpisz klucz w `assets/script.js`, w polu `GOOGLE_API_KEY`.

Ta część nie była testowana z prawdziwym kluczem. Przed jej włączeniem sprawdź aktualne zasady Google dotyczące oznaczania i przechowywania opinii. Bez klucza zaktualizuj średnią i datę ręcznie w `index.html`.

## Do zrobienia
- Porównać dane firmy z CEIDG.
- Przygotować politykę prywatności przed włączeniem zwykłego formularza lub statystyk.
- Sprawdzić z prawnikiem zdanie o pochodzeniu opinii.
