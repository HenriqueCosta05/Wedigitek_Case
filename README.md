# WeDigitek Case

Este projeto é uma aplicação web para gerenciamento e visualização de restaurantes, desenvolvida com React, TypeScript e Vite. Ele oferece uma experiência moderna, responsiva e acessível, com suporte a internacionalização (i18n), gerenciamento de estado eficiente e integração com uma API externa.

## Funcionalidades

- Listagem de restaurantes com rolagem infinita (infinite scroll)
- Visualização detalhada de cada restaurante
- Favoritar e desfavoritar restaurantes (persistência em localStorage)
- Suporte a múltiplos idiomas (Português, Inglês, Espanhol)
- Interface responsiva e acessível (ARIA)
- Gerenciamento global de estado com Context API
- Loader e feedbacks de carregamento/erro
- Sidebar com seleção de idioma e navegação
- Código padronizado com ESLint, Prettier e Husky

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/)
- [React Router](https://reactrouter.com/)
- [i18next](https://www.i18next.com/)
- [Axios](https://axios-http.com/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)
- [Husky](https://typicode.github.io/husky/)

## Como rodar o projeto

1. **Clone o repositório:**

   ```sh
   git clone https://github.com/HenriqueCosta05/Wedigitek_Case.git
   cd Wedigitek_Case
   ```

2. **Instale as dependências:**

   ```sh
   npm install
   # ou
   yarn
   ```

3. **Inicie o servidor de desenvolvimento:**

   ```sh
   npm run dev
   # ou
   yarn dev
   ```

4. **Acesse no navegador:**

   ```
   http://localhost:5173
   ```

## Scripts Disponíveis

- `dev` — Inicia o servidor de desenvolvimento
- `build` — Gera a build de produção
- `preview` — Visualiza a build de produção localmente
- `lint` — Executa o ESLint
- `lint:fix` — Corrige problemas de lint automaticamente
- `prettier` — Formata o código com Prettier

## Estrutura do Projeto

```
├── src/
│   ├── components/         # Componentes reutilizáveis
│   ├── hooks/              # Hooks customizados
│   ├── providers/          # Providers de contexto
│   ├── services/           # Serviços de API
│   ├── views/              # Telas principais (Home, Restaurant)
│   ├── @types/             # Tipos TypeScript globais
│   ├── i18n/               # Configuração de internacionalização
│   └── app.tsx             # Componente principal da aplicação
├── public/messages/        # Arquivos de tradução (i18n)
├── package.json
├── vite.config.ts
└── ...
```

## Internacionalização

O projeto suporta os idiomas:

- Português (pt-BR)
- Inglês (en-US)
- Espanhol (es-ES)

Você pode trocar o idioma pelo menu lateral (Sidebar).

## Licença

MIT © Henrique Costa

---

> Projeto desenvolvido para o desafio técnico da WeDigitek.
