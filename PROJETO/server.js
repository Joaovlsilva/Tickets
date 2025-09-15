const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 5500;

// Middlewares
app.use(cors());
app.use(express.json());

// Banco de dados SQLite
const db = new sqlite3.Database("./tickets.db", (err) => {
  if (err) console.error("Erro ao abrir banco:", err.message);
  else console.log("✅ Banco SQLite conectado.");
});

// Criar tabela de tickets, se não existir
db.run(`
  CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT,
    atendente TEXT,
    titulo TEXT,
    descricao TEXT,
    prioridade TEXT,
    status TEXT,
    dataHora TEXT
  )
`);

// ROTAS ------------------

// Listar tickets
app.get("/tickets", (req, res) => {
  db.all("SELECT * FROM tickets", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Criar ticket
app.post("/tickets", (req, res) => {
  const { cliente, atendente, titulo, descricao, prioridade } = req.body;
  const dataHora = new Date().toLocaleString("pt-BR");
  const status = "Aberto";

  db.run(
    `INSERT INTO tickets (cliente, atendente, titulo, descricao, prioridade, status, dataHora)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [cliente, atendente, titulo, descricao, prioridade, status, dataHora],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, cliente, atendente, titulo, descricao, prioridade, status, dataHora });
    }
  );
});

// Editar ticket
app.put("/tickets/:id", (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  // Se for apenas atualização de status
  if (Object.keys(updates).length === 1 && updates.status) {
    db.run(
      `UPDATE tickets SET status=? WHERE id=?`,
      [updates.status, id],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id, status: updates.status });
      }
    );
  } else {
    // Atualização completa
    const { cliente, atendente, titulo, descricao, prioridade, status } = updates;
    db.run(
      `UPDATE tickets SET cliente=?, atendente=?, titulo=?, descricao=?, prioridade=?, status=? WHERE id=?`,
      [cliente, atendente, titulo, descricao, prioridade, status, id],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id, cliente, atendente, titulo, descricao, prioridade, status });
      }
    );
  }
});

// Fechar (deletar) ticket
app.delete("/tickets/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM tickets WHERE id=?", id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Ticket removido" });
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
