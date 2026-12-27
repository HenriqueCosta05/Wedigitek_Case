<h1 align="center">WeDigitek Case</h1>
<h3 align="center">Restaurant listing app built for a WeDigitek technical challenge</h3>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/React_Aria-E1251B?style=for-the-badge" alt="React Aria" />
  <img src="https://img.shields.io/badge/i18next-26A69A?style=for-the-badge&logo=i18next&logoColor=white" alt="i18next" />
  <img src="https://img.shields.io/badge/License-MIT-1E40AF?style=for-the-badge" alt="License MIT" />
</p>

A web app that lists restaurants from an external API, built as a job technical challenge.

## Features

- Restaurant list with infinite scroll and a detail view
- Favourites, saved in `localStorage`
- Portuguese (pt-BR), English (en-US) and Spanish, switched from the sidebar
- Loading and error feedback, ARIA-based components

## How it works

![Views use hooks and context, which call services that request the API; favourites go to localStorage](.github/assets/data-flow.svg)

```
src/
  components/   reusable components
  hooks/        custom hooks
  providers/    context providers
  services/     API access
  views/        Home and Restaurant screens
  i18n/         internationalisation setup
public/messages/  translation files
```

## Running locally

```sh
git clone https://github.com/HenriqueCosta05/Wedigitek_Case.git
cd Wedigitek_Case
yarn
yarn dev        # http://localhost:5173
```

Other scripts: `yarn build`, `yarn preview`, `yarn lint`, `yarn lint:fix`, `yarn prettier`. There are no automated tests.

## License

MIT © Henrique Costa
