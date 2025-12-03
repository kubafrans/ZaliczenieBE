# ComputerSets - Platforma Udostępniania Zestawów Komputerowych

## Opis Projektu

ComputerSets to kompleksowa platforma webowa zbudowana w Next.js 14+ z App Router, umożliwiająca użytkownikom tworzenie, udostępnianie, ocenianie i komentowanie zestawów komputerowych. Projekt wykorzystuje MongoDB jako bazę danych, system autentykacji next-auth, oraz obsługuje upload zdjęć.

## Funkcjonalności

- **Autentykacja użytkowników**: Rejestracja i logowanie z wykorzystaniem next-auth z credentials provider
- **CRUD zestawów komputerowych**: Tworzenie, edycja, usuwanie i przeglądanie zestawów
- **Kategorie zestawów**: Gaming, Workstation, Office, Budget, High-End, Server
- **System ocen**: Użytkownicy mogą oceniać zestawy w skali 1-5 (blokada oceniania własnych zestawów)
- **System komentarzy**: Możliwość dodawania i usuwania komentarzy
- **Ranking**: Wyświetlanie najlepiej ocenianych zestawów
- **Filtrowanie**: Filtrowanie według kategorii, ceny i sortowanie na stronie głównej
- **Upload zdjęć**: Możliwość dodawania i usuwania wielu zdjęć do każdego zestawu
- **Profil użytkownika**: Przeglądanie własnych zestawów
- **Ochrona tras**: Middleware zabezpieczający dostęp do szczegółów i rankingu dla niezalogowanych użytkowników

## Technologie

- **Next.js 14+** z App Router
- **TypeScript**
- **Tailwind CSS** - stylowanie
- **MongoDB** - baza danych
- **Mongoose** - ORM dla MongoDB
- **next-auth** - autentykacja
- **bcryptjs** - hashowanie haseł
- **Sharp** - optymalizacja obrazów
- **Zod** - walidacja danych
- **Docker** - konteneryzacja

## Struktura Projektu

```
ZaliczenieBE/
├── actions/                    # Server Actions
│   ├── auth.ts                # Akcje autentykacji (rejestracja)
│   ├── computerSets.ts        # CRUD dla zestawów komputerowych
│   ├── comments.ts            # Zarządzanie komentarzami
│   ├── ratings.ts             # Zarządzanie ocenami
│   └── ranking.ts             # Pobieranie rankingu
│
├── app/                        # Next.js App Router
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts   # Konfiguracja NextAuth
│   │   └── uploads/
│   │       └── [...path]/
│   │           └── route.ts   # API route do serwowania uploadów
│   ├── login/
│   │   └── page.tsx           # Strona logowania
│   ├── register/
│   │   └── page.tsx           # Strona rejestracji
│   ├── zestawy/
│   │   └── [id]/
│   │       └── page.tsx       # Szczegóły zestawu (dynamiczny routing)
│   ├── ranking/
│   │   └── page.tsx           # Ranking najlepszych zestawów
│   ├── profil/
│   │   └── page.tsx           # Profil użytkownika
│   ├── utworz-zestaw/
│   │   └── page.tsx           # Formularz tworzenia zestawu
│   ├── globals.css            # Globalne style
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Strona główna z filtrami
│
├── components/                 # Komponenty React
│   ├── CommentList.tsx        # Lista komentarzy z formularzem dodawania
│   ├── ComputerSetCard.tsx    # Karta zestawu komputerowego
│   ├── DeleteButton.tsx       # Przycisk usuwania zestawu
│   ├── EditForm.tsx           # Formularz edycji zestawu z zarządzaniem zdjęciami
│   ├── FilterBar.tsx          # Komponent filtrowania i sortowania
│   ├── Header.tsx             # Nagłówek z nawigacją
│   ├── RatingSystem.tsx       # System oceniania
│   └── SessionProvider.tsx    # Provider sesji NextAuth
│
├── lib/                        # Biblioteki i konfiguracje
│   ├── mongodb.ts             # Połączenie z MongoDB
│   └── authOptions.ts         # Konfiguracja autentykacji
│
├── models/                     # Modele Mongoose
│   ├── User.ts                # Model użytkownika
│   ├── ComputerSet.ts         # Model zestawu komputerowego
│   ├── Rating.ts              # Model oceny
│   └── Comment.ts             # Model komentarza
│
├── utils/                      # Funkcje pomocnicze
│   ├── validation.ts          # Schematy walidacji Zod
│   ├── formatting.ts          # Funkcje formatowania danych
│   ├── helpers.ts             # Funkcje pomocnicze
│   └── constants.ts           # Stałe konfiguracyjne
│
├── public/
│   └── uploads/               # Katalog na uploadowane pliki
│       └── .gitkeep
│
├── docker-compose.yml         # Konfiguracja Docker Compose
├── Dockerfile                 # Dockerfile dla Next.js
├── .dockerignore              # Pliki ignorowane przez Docker
├── .env.local                 # Zmienne środowiskowe (lokalne)
├── .gitignore                 # Pliki ignorowane przez Git
├── middleware.ts              # Middleware Next.js (ochrona tras)
├── next.config.js             # Konfiguracja Next.js
├── package.json               # Zależności projektu
├── postcss.config.js          # Konfiguracja PostCSS
├── tailwind.config.ts         # Konfiguracja Tailwind CSS
├── tsconfig.json              # Konfiguracja TypeScript
└── README.md                  # Dokumentacja projektu
```

## Architektura

### Baza Danych

Projekt wykorzystuje MongoDB z następującymi kolekcjami:

#### Users

- `email` - unikalny adres email
- `password` - zahashowane hasło (bcrypt)
- `username` - unikalna nazwa użytkownika
- `firstName` - imię
- `lastName` - nazwisko
- `createdAt`, `updatedAt` - znaczniki czasowe

#### ComputerSets

- `title` - tytuł zestawu
- `description` - szczegółowy opis
- `processor` - procesor
- `motherboard` - płyta główna
- `ram` - pamięć RAM
- `gpu` - karta graficzna
- `storage` - pamięć masowa
- `powerSupply` - zasilacz
- `pcCase` - obudowa
- `cooling` - system chłodzenia
- `category` - kategoria (Gaming, Workstation, Office, Budget, High-End, Server)
- `totalPrice` - łączna cena
- `images` - tablica ścieżek do zdjęć
- `author` - referencja do User
- `averageRating` - średnia ocena
- `ratingsCount` - liczba ocen
- `createdAt`, `updatedAt` - znaczniki czasowe

#### Ratings

- `computerSet` - referencja do ComputerSet
- `user` - referencja do User
- `rating` - ocena (1-5)
- Unikalny indeks: kombinacja computerSet + user

#### Comments

- `computerSet` - referencja do ComputerSet
- `user` - referencja do User
- `content` - treść komentarza
- `createdAt`, `updatedAt` - znaczniki czasowe

### Routing (Next.js App Router)

Projekt wykorzystuje automatyczne generowanie podstron Next.js:

- `/` - strona główna z listą zestawów i filtrami (kategoria, cena, sortowanie)
- `/login` - logowanie
- `/register` - rejestracja
- `/zestawy/[id]` - dynamiczny routing do szczegółów zestawu (wymaga logowania)
- `/ranking` - ranking najlepszych zestawów (wymaga logowania)
- `/profil` - profil zalogowanego użytkownika (chroniony)
- `/utworz-zestaw` - formularz tworzenia nowego zestawu (chroniony)
- `/api/uploads/[...path]` - API route do serwowania uploadowanych plików

### Middleware

Middleware chroni trasy wymagające autentykacji:

- `/profil` - wymaga zalogowania
- `/utworz-zestaw` - wymaga zalogowania
- `/zestawy/[id]` - wymaga zalogowania
- `/ranking` - wymaga zalogowania
- `/login`, `/register` - przekierowuje zalogowanych użytkowników

### Server Actions

Projekt wykorzystuje Server Actions do:

- Rejestracji użytkowników
- CRUD operacji na zestawach
- Dodawania/usuwania ocen
- Dodawania/usuwania/edycji komentarzy
- Pobierania rankingu
- Upload plików

### Upload Zdjęć

Zdjęcia są przechowywane w katalogu `public/uploads/` i serwowane przez dedykowany API route `/api/uploads/[...path]`.

**Funkcjonalności:**

- Walidacja rozmiaru pliku (max 10MB każde)
- Zapis plików na dysku z unikalną nazwą (timestamp + nazwa pliku)
- Przechowywanie ścieżek w bazie danych
- Serwowanie przez API route dla poprawnego działania w trybie standalone
- Volume Docker dla trwałości danych między przebudowaniami
- Możliwość usuwania zdjęć przy edycji zestawu
- Natychmiastowe wyświetlanie po uploadzieu bez konieczności rebuildu

## Instalacja i Uruchomienie

### Wymagania

- Node.js 20+
- Docker i Docker Compose (opcjonalnie)
- npm lub yarn

### Krok 1: Klonowanie Repozytorium

```bash
git clone <repository-url>
cd ZaliczenieBE
```

### Krok 2: Instalacja Zależności

```bash
npm install
```

### Krok 3: Konfiguracja Zmiennych Środowiskowych

Edytuj plik `.env.local`:

```env
MONGODB_URI=mongodb://admin:adminpassword@localhost:27017/computer_sets_db?authSource=admin
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
```

**UWAGA**: Zmień `NEXTAUTH_SECRET` na bezpieczny klucz w środowisku produkcyjnym!

### Krok 4: Uruchomienie z Docker Compose (Zalecane)

Docker Compose uruchomi MongoDB (kontener **Zaliczenie_BE**) i aplikację Next.js:

```bash
docker-compose up -d --build
```

Aplikacja będzie dostępna pod adresem: http://localhost:3000
MongoDB będzie dostępna na porcie: 27017

**Uwaga:** Zdjęcia są przechowywane w woluminie Docker (`./public/uploads` montowany do kontenera), więc pozostaną zachowane między restartami.

### Krok 5: Uruchomienie Lokalne (Bez Dockera)

#### Uruchom MongoDB:

```bash
# Opcja 1: Docker tylko dla MongoDB
docker run -d -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=adminpassword \
  --name mongodb mongo:7.0

# Opcja 2: Zainstaluj MongoDB lokalnie
# Instrukcje: https://www.mongodb.com/docs/manual/installation/
```

#### Uruchom aplikację Next.js:

```bash
# Tryb deweloperski
npm run dev

# Tryb produkcyjny
npm run build
npm start
```

Aplikacja będzie dostępna pod adresem: http://localhost:3000

## Użytkowanie

### Rejestracja i Logowanie

1. Przejdź do `/register`
2. Wypełnij formularz rejestracji
3. Po rejestracji zaloguj się w `/login`

### Tworzenie Zestawu

1. Po zalogowaniu kliknij "Dodaj zestaw" lub przejdź do `/utworz-zestaw`
2. Wypełnij wszystkie wymagane pola
3. Wybierz kategorię z listy rozwijanej (Gaming, Workstation, Office, Budget, High-End, Server)
4. Opcjonalnie dodaj zdjęcia (max 10MB każde)
5. Kliknij "Dodaj zestaw"

### Edycja Zestawu

1. Przejdź do szczegółów swojego zestawu
2. Kliknij "Edytuj zestaw" (widoczny tylko dla autora)
3. Zmień dowolne pola
4. Usuń stare zdjęcia klikając × na miniaturze
5. Dodaj nowe zdjęcia
6. Kliknij "Zapisz zmiany"

### Usuwanie Zestawu

1. Przejdź do szczegółów swojego zestawu
2. Kliknij "Usuń zestaw" (widoczny tylko dla autora)
3. Potwierdź usunięcie

### Filtrowanie Zestawów

Na stronie głównej dostępne są filtry:

- **Kategoria** - wybierz jedną z 6 kategorii lub "Wszystkie"
- **Cena min/max** - ustaw zakres cenowy
- **Sortowanie** - najnowsze, najwyżej oceniane, cena rosnąco/malejąco
- Kliknij "Wyczyść filtry" aby zresetować

### Ocenianie i Komentowanie

1. Przejdź do szczegółów zestawu `/zestawy/[id]` (wymaga zalogowania)
2. Oceń zestaw klikając na gwiazdki (1-5) - nie możesz ocenić własnego zestawu
3. Dodaj komentarz w formularzu poniżej
4. Usuń własne komentarze klikając przycisk "Usuń"

### Ranking

Przejdź do `/ranking` (wymaga zalogowania) aby zobaczyć najlepiej oceniane zestawy (sortowane według średniej oceny i liczby ocen)

## API Endpoints

### NextAuth API

- `POST /api/auth/signin` - logowanie
- `POST /api/auth/signout` - wylogowanie
- `GET /api/auth/session` - pobieranie sesji

### Uploads API

- `GET /api/uploads/[...path]` - serwowanie uploadowanych zdjęć

### Server Actions (wywoływane przez formularze)

- `registerUser` - rejestracja
- `createComputerSet` - tworzenie zestawu
- `updateComputerSet` - aktualizacja zestawu
- `deleteComputerSet` - usuwanie zestawu
- `getComputerSets` - pobieranie listy zestawów
- `getComputerSetById` - pobieranie szczegółów zestawu
- `getUserComputerSets` - pobieranie zestawów użytkownika
- `addOrUpdateRating` - dodawanie/aktualizacja oceny
- `getUserRating` - pobieranie oceny użytkownika
- `addComment` - dodawanie komentarza
- `deleteComment` - usuwanie komentarza
- `updateComment` - aktualizacja komentarza
- `getCommentsForComputerSet` - pobieranie komentarzy
- `getTopRatedComputerSets` - pobieranie rankingu

## Bezpieczeństwo

- Hasła są hashowane przy użyciu bcryptjs (12 rund)
- Sesje zarządzane przez NextAuth z JWT
- Middleware chroni trasy wymagające autentykacji
- Walidacja danych wejściowych z użyciem Zod
- CORS i zabezpieczenia Next.js

## Rozwiązywanie Problemów

### Problem: Nie można połączyć się z MongoDB

**Rozwiązanie**:

- Sprawdź czy kontener MongoDB działa: `docker ps`
- Sprawdź logi: `docker logs Zaliczenie_BE`
- Upewnij się, że port 27017 nie jest zajęty

### Problem: Błąd "Module not found"

**Rozwiązanie**:

- Usuń `node_modules` i zainstaluj ponownie: `rm -rf node_modules && npm install`
- Sprawdź czy wszystkie zależności są w `package.json`

### Problem: Zdjęcia nie są wyświetlane

**Rozwiązanie**:

- Sprawdź czy katalog `public/uploads` istnieje w kontenerze: `docker exec nextjs-app ls -la /app/public/uploads`
- Sprawdź uprawnienia: katalog powinien należeć do użytkownika `nextjs` (UID 1001)
- Sprawdź czy volume jest prawidłowo zamontowany: `docker inspect nextjs-app | grep uploads`
- Upewnij się, że ścieżki w bazie danych zaczynają się od `/api/uploads/`
- Sprawdź logi: `docker logs nextjs-app`
- Zdjęcia są serwowane przez API route `/api/uploads/[...path]`, nie przez statyczne pliki

### Problem: Server Actions nie działają

**Rozwiązanie**:

- Upewnij się, że plik zawiera dyrektywę `'use server'` na początku
- Sprawdź czy zmienne środowiskowe są poprawnie ustawione
- Sprawdź logi serwera w terminalu

## Docker

### Budowanie obrazu lokalnie

```bash
docker build -t computersets-app .
```

### Zatrzymanie kontenerów

```bash
docker-compose down
```

### Usunięcie danych MongoDB (i zdjęć)

```bash
docker-compose down -v
```

**Uwaga:** Katalog `./public/uploads` na hoście pozostanie - usuń go ręcznie jeśli potrzeba.

## Rozwój Projektu

### Dodanie nowych funkcjonalności

1. Modele - dodaj w `models/`
2. Server Actions - dodaj w `actions/`
3. Komponenty - dodaj w `components/`
4. Strony - dodaj w `app/`

### Stylowanie

Projekt wykorzystuje Tailwind CSS. Wszystkie klasy są dostępne w komponentach. Edytuj `tailwind.config.ts` aby dostosować konfigurację.

### TypeScript

Projekt jest w pełni typowany. Typy są definiowane w:

- Interfejsach modeli (`models/`)
- Props komponentów
- Parametrach funkcji

## Licencja

Projekt edukacyjny - do użytku akademickiego.

## Autor

Projekt stworzony jako zaliczenie z BackEnd Development.

---

**UWAGA**: Pamiętaj o zmianie `NEXTAUTH_SECRET` przed wdrożeniem na produkcję!
