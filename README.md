# JavaScript QA Automation

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![Jest](https://img.shields.io/badge/Jest-Unit%20Tests-C21325?logo=jest&logoColor=white)
![Puppeteer](https://img.shields.io/badge/Puppeteer-UI%20Tests-40B5A4?logo=puppeteer&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-E2E-17202C?logo=cypress&logoColor=white)

Коллекция учебных проектов по автоматизации тестирования на **JavaScript**: настройка линтеров, модульное тестирование, UI/E2E-автотесты и BDD-сценарии.

## Содержание

| № | Папка | Тема | Инструменты |
|---|---|---|---|
| 01 | [`01-html-basics`](./01-html-basics/) | Базовая вёрстка и подготовка рабочего окружения | HTML |
| 02 | [`02-eslint-prettier-setup`](./02-eslint-prettier-setup/) | Настройка статического анализа и форматирования кода | ESLint, Prettier, Node.js |
| 03 | [`03-jest-unit-tests`](./03-jest-unit-tests/) | Модульное тестирование функции сортировки (`sortByName`) | Jest |
| 04 | [`04-puppeteer-github-tests`](./04-puppeteer-github-tests/) | UI-тестирование страниц GitHub | Jest, Puppeteer |
| 05 | [`05-puppeteer-bdd-cinema-booking`](./05-puppeteer-bdd-cinema-booking/) | Автоматизация бронирования билетов в кино (BDD + Jest) | Puppeteer, Cucumber (Gherkin), Jest |
| 06 | [`06-playwright-auth-e2e`](./06-playwright-auth-e2e/) | E2E-тестирование позитивной и негативной авторизации | Playwright |
| 07 | [`07-cypress-books-app`](./07-cypress-books-app/) | E2E-тестирование веб-приложения «Книги» (desktop и mobile профили) | Cypress |
| 08 | [`08-cypress-cinema-booking`](./08-cypress-cinema-booking/) | E2E-тестирование бронирования кино и работы с админ-панелью | Cypress |

## Запуск проектов

Перейдите в нужную директорию, установите зависимости и запустите тесты:

```bash
cd <папка-проекта>
npm install
npm test
```

> Для проекта `06-playwright-auth-e2e` необходимо создать локальный файл `test/user.js` (добавлен в `.gitignore`) с экспортом тестовых учётных данных `{ email, pass }`.
