# minicurso-react-front

Front-end em React + Vite usado no mini-curso **Introdução ao React, Git e Boas Práticas**.

Faz uma requisição para o back-end ([`minicurso-react-back`](https://github.com/bismarckparentedev-bit/minicurso-react-back)) e exibe a mensagem `Hello World` retornada pela API.

## Como rodar

```bash
npm install
npm run dev
```

A aplicação abre em [http://localhost:5173](http://localhost:5173).

> O back-end precisa estar rodando em `http://localhost:3001`. Se for outro endereço, crie um arquivo `.env` com `VITE_API_URL=http://...`.

## Stack

- React 19
- Vite
- ESLint
