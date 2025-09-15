# Sistema de Tickets - React

Versão React do sistema de tickets.

## Como executar

1. **Instalar dependências:**
   ```bash
   cd react-app
   npm install
   ```

2. **Iniciar servidor backend (na pasta raiz):**
   ```bash
   cd ..
   node server.js
   ```

3. **Iniciar aplicação React:**
   ```bash
   cd react-app
   npm run dev
   ```

4. **Acessar:**
   - React App: http://localhost:3000
   - API Backend: http://localhost:5500

## Funcionalidades

- ✅ Login com validação de senha
- ✅ Sistema de tickets com CRUD completo
- ✅ Abas para tickets abertos/fechados
- ✅ Busca em tempo real
- ✅ Interface responsiva
- ✅ Mesmo design do projeto original

## Estrutura

```
react-app/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   └── Tickets.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── index.html
└── package.json
```