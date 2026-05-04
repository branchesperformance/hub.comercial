/*
  ╔══════════════════════════════════════════╗
  ║   SERVIDOR DO SISTEMA DE VENDAS          ║
  ║   Não precisa alterar nada aqui!         ║
  ╚══════════════════════════════════════════╝
*/
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname));

// ── Lê o banco de dados
function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) return {};
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch (e) {
    return {};
  }
}

// ── Salva no banco de dados
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// ── GET: busca uma chave
app.get('/api/:key', (req, res) => {
  const db = readDB();
  const val = db[req.params.key];
  if (val === undefined) return res.status(404).json({ error: 'not found' });
  res.json({ value: val });
});

// ── POST: salva uma chave
app.post('/api/:key', (req, res) => {
  const db = readDB();
  db[req.params.key] = req.body.value;
  writeDB(db);
  res.json({ ok: true });
});

// ── DELETE: remove uma chave
app.delete('/api/:key', (req, res) => {
  const db = readDB();
  delete db[req.params.key];
  writeDB(db);
  res.json({ ok: true });
});

// ── Qualquer rota não encontrada → retorna o index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Sistema rodando na porta ${PORT}`);
});
