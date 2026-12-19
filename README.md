# Recipe Planner

Каталог рецептів і план харчування на тиждень на Vue 3 + TypeScript. Фінальний проєкт (лабораторна робота №7), Team 4.

Рецепти беруться з [DummyJSON](https://dummyjson.com/docs/recipes). Обране, план харчування, власні рецепти й тема зберігаються в `localStorage`.

**Демо:** https://recipe-planner-navy-seven.vercel.app

**Дошка задач:** https://github.com/users/LabunetsVolodymyr/projects/2

## Команда

| Учасник                     | GitHub                                                     | Що робив                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Володимир Лабунець (тімлід) | [@LabunetsVolodymyr](https://github.com/LabunetsVolodymyr) | Каркас проєкту (FSD, axios-клієнт, правила FSD в ESLint, Husky, commitlint, CI, деплой на Vercel); `entities/recipe` (DTO, мапери, Repository, `useRecipes`, `RecipeCard`); `widgets/recipe-list`; `pages/catalog` із синхронізацією з `route.query`; пошук із debounce (`features/search-recipes`) і сортування (`features/sort-recipes`); `<KeepAlive>`, переходи між сторінками та відновлення скролу; обране на картках рецептів |
| Ангеліна Кузьміч            | [@Anhelina-Kuzmich](https://github.com/Anhelina-Kuzmich)   | UI-компоненти `shared/ui` (`BaseCard`, `StateView`, `AppPagination`); обране (`features/toggle-favorite`, `pages/favorites`); `entities/meal-plan` (типи, store із CRUD і persistence); план на тиждень (`widgets/meal-plan-week`, `pages/meal-plan`) з `<TransitionGroup>`; форма запису плану на VeeValidate + Zod (`features/add-to-meal-plan`)                                                                                   |
| Юрій Мазур                  | [@TockerW](https://github.com/TockerW)                     | `widgets/header` з мобільним меню; темна тема (`features/toggle-theme`); `pages/not-found`; сторінка рецепта (`pages/recipe-details`), кеш і prefetch рецептів; `entities/tag` і фільтри (`features/filter-by-tag`), поєднання пошуку з фільтрами; створення рецепта з POST і формою на VeeValidate + Zod (`features/create-recipe`), `pages/my-recipes`                                                                             |

## Що вміє

- Каталог із пошуком, фільтрами за тегом і типом страви, сортуванням і пагінацією. Параметри зберігаються в URL.
- Сторінка рецепта: інгредієнти, кроки, час, калорійність, теги.
- Обране з каталогу та сторінки рецепта.
- План харчування: додати страву на день, змінити, видалити.
- Власні рецепти: створення через форму з валідацією, видалення.
- Стани завантаження, порожнього результату та помилки з кнопкою повтору.
- Світла й темна тема, адаптивна верстка.

DummyJSON не зберігає створені дані, тому рецепт відправляється на `POST /recipes/add`, а потім зберігається локально з власним id.

## Стек

- Vue 3.5, TypeScript 6, Vite 8
- Vue Router 5, Pinia 4 + pinia-plugin-persistedstate
- PrimeVue 4 і Tailwind CSS 4
- axios
- VeeValidate + Zod
- ESLint, oxlint, Prettier, husky, commitlint

## Запуск локально

Потрібен Node.js 22.22+.

```sh
git clone https://github.com/LabunetsVolodymyr/recipe-planner.git
cd recipe-planner
npm ci
npm run dev
```


Щоб змінити адресу API, створіть файл `.env.local`:

```sh
VITE_API_URL=https://dummyjson.com
```

## Архітектура

Код організовано за Feature-Sliced Design:

```text
src/
├── app/                    # запуск, Pinia, глобальні стилі, router
├── pages/
│   ├── catalog/            # каталог, синхронізація з URL
│   ├── recipe-details/     # сторінка рецепта
│   ├── favorites/          # обране
│   ├── meal-plan/          # план харчування
│   ├── my-recipes/         # власні рецепти
│   └── not-found/          # 404
├── widgets/
│   ├── header/             # навігація, мобільне меню
│   ├── recipe-list/        # сітка рецептів, пагінація
│   └── meal-plan-week/     # тиждень, діалог редагування
├── features/
│   ├── search-recipes/     # пошук із debounce
│   ├── filter-by-tag/      # фільтр за тегом і типом страви
│   ├── sort-recipes/       # сортування
│   ├── toggle-favorite/    # store обраного, кнопка-сердечко
│   ├── add-to-meal-plan/   # форма запису плану
│   ├── create-recipe/      # форма рецепта, store власних рецептів
│   └── toggle-theme/       # store теми, перемикач
├── entities/
│   ├── recipe/             # Repository, мапери, useRecipes, кеш, RecipeCard
│   ├── tag/                # Repository, useTags, TagChip
│   └── meal-plan/          # типи, store плану
└── shared/
    ├── api/                # HTTP-клієнт
    ├── config/             # змінні оточення
    └── ui/                 # BaseCard, StateView, AppPagination
```

- Шар імпортує лише нижчі шари, слайси одного шару не імпортують один одного.
- Ззовні слайс доступний тільки через `index.ts`.
- DTO знають лише файли в `entities/recipe/api`, решта коду працює з моделлю після мапера.

Перші два правила перевіряє ESLint у CI.

## Server state та client state

- **Server state** (рецепти, теги): отримується через Repository, стани запиту - у `useRecipes`, `useRecipeDetails`, `useTags`.
- **Client state:** Pinia stores `useFavoritesStore`, `useMealPlanStore`, `useMyRecipesStore`, `useThemeStore` з persistence. Обране та план зберігають лише `id` рецептів, тому дані сервера не дублюються.
- **Пошук, фільтри, сортування, сторінка:** `route.query`.

## Маршрути

| Шлях            | Сторінка                                                          |
| --------------- | ----------------------------------------------------------------- |
| `/`             | каталог (`?q`, `?tag`, `?mealType`, `?sortBy`, `?order`, `?page`) |
| `/recipes/:id`  | рецепт                                                            |
| `/favorites`    | обране                                                            |
| `/meal-plan`    | план харчування                                                   |
| `/my-recipes`   | власні рецепти                                                    |
| будь-який інший | 404                                                               |

## Розширення

- **VeeValidate + Zod** - форми рецепта й запису плану, помилки біля полів.
- **Lazy routes** - кожна сторінка завантажується окремо.
- **Prefetch** - рецепт завантажується при наведенні на картку.
- **`<Transition>` і `<TransitionGroup>`** - переходи між сторінками, анімація записів плану.
- **`<KeepAlive>`** - каталог зберігає стан після повернення з рецепта.
- **Темна тема** - враховує системну й запам'ятовує вибір.

CI (GitHub Actions) на кожен PR і push у `main` запускає: oxlint + ESLint → vue-tsc → vite build.
