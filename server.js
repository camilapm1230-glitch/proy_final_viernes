const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(express.json());

const db = new sqlite3.Database('./datos.db');
db.run('CREATE TABLE IF NOT EXISTS mensajes (id INTEGER PRIMARY KEY AUTOINCREMENT, texto TEXT)');

// Pantalla mínima sin estilos (solo input y botón)
app.get('/', (req, res) => {
  res.send(`
    <input id="dato" />
    <button onclick="guardar()">Guardar</button>
    <p id="msg"></p>
    <script>
      async function guardar() {
        const res = await fetch('/guardar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dato: document.getElementById('dato').value })
        });
        const data = await res.json();
        document.getElementById('msg').textContent = data.mensaje;
      }
    </script>
  `);
});

app.post('/guardar', (req, res) => {
  const { dato } = req.body;

  db.run(`INSERT INTO mensajes (texto) VALUES ('${dato}')`, (err) => {
    if (err) return res.status(500).json({ mensaje: 'Error al guardar' });
    res.json({ mensaje: 'Guardado en la base de datos' });
  });
});

app.listen(3000, () => {
  console.log('Corriendo en http://localhost:3000');
});