# Дельта — сайт репетитора математики

Одностраничный React/Vite-сайт репетитора Олега Александровича Тыртышного.

## Что готово

- адаптивный дизайн от 390 px и шире;
- Hero с фотографией, опытом, ценой и пробным занятием;
- блоки подхода, тем занятий, стоимости, отзывов и контактов;
- плавная прокрутка, появления при прокрутке, ticker и мобильное меню;
- запись через Google Календарь, контакты MAX и ВКонтакте;
- форма отзывов с Supabase без имитации отправки;
- отдельный `src/config.js`;
- GitHub Actions и SQL-файл для отзывов.

## Скачать и открыть проект

Через Git:

```bash
git clone ВАША_ССЫЛКА
cd НАЗВАНИЕ_РЕПОЗИТОРИЯ
```

Можно также распаковать ZIP-архив и открыть папку в VS Code через **Файл → Открыть папку**.

## Установка Node.js

Установите Node.js 20 LTS с https://nodejs.org/. Перезапустите VS Code.

```bash
node --version
npm --version
```

## Установка и запуск

```bash
npm install
npm run dev
```

Откройте адрес Vite, обычно `http://localhost:5173/`.

Проверка production-сборки:

```bash
npm run build
npm run preview
```

## Изменение текста и фотографий

Основные изменяемые данные находятся в `src/config.js`:

- имя репетитора;
- название сайта;
- опыт;
- цена;
- ссылка ВКонтакте;
- ссылка MAX и номер для поиска;
- URL и ключ Supabase.

Фотографии находятся в `public/images/`. Основное фото: `main.jpeg`; его путь настраивается в `src/config.js` через `heroPhoto`.

Цветовая палитра сайта собрана под фото: тёплый цвет бумаги и песочные нейтрали, графитово-синий текст и поверхности, приглушённый бордовый для основных кнопок и небольших акцентов. Базовые цвета задаются CSS-переменными в `src/index.css`.

Все основные текстовые блоки можно редактировать прямо в `src/App.jsx`.

## Подключение Supabase

1. Создайте проект на https://supabase.com/.
2. Откройте SQL Editor.
3. Вставьте и выполните содержимое `supabase/reviews.sql`.
4. В Supabase откройте **Project Settings → API**.
5. Скопируйте Project URL и публичный `anon` key.
6. Создайте в корне проекта файл `.env`:

```text
VITE_SUPABASE_URL=https://ВАШ_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=ВАШ_PUBLIC_ANON_KEY
```

`anon` key — публичный ключ frontend. Никогда не помещайте в проект `service_role` key.

## Модерация отзывов

Откройте в Supabase **Table Editor → reviews**.

- `pending` — не публикуется;
- `approved` — публикуется;
- `rejected` — отклонённый отзыв.

Измените статус записи вручную. Сайт показывает только отзывы со статусом `approved`.

## Настройка MAX

Номер MAX и ссылка на форму записи задаются в `src/config.js`:

```js
bookingUrl: 'https://calendar.app.google/21vuJxQrYEQMitGd7',
maxPhoneNumber: '89614049153',
```

Кнопки записи открывают Google Календарь в новой вкладке. В блоке контактов номер MAX показан отдельно; нажмите на него, чтобы скопировать. Ссылка ВКонтакте ведёт на `https://vk.ru/aku97`.

## Публикация через GitHub Pages

1. Создайте репозиторий на GitHub.
2. В репозитории откройте **Settings → Pages → Source → GitHub Actions**.
3. Подключите Supabase-секреты в **Settings → Secrets and variables → Actions**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Выполните:

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/АККАУНТ/РЕПОЗИТОРИЙ.git
git push -u origin main
```

Vite использует имя GitHub-репозитория как базовый путь. Action публикации находится в `.github/workflows/deploy.yml`.

Адрес сайта будет примерно таким:

```text
https://АККАУНТ.github.io/РЕПОЗИТОРИЙ/
```

Для обновления:

```bash
git add .
git commit -m "Обновление сайта"
git push
```
