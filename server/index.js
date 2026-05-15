import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import db from './db.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// API Endpoints

// Suscribirse al newsletter
app.post('/api/subscribe', (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ error: 'El email es requerido' });
  }

  try {
    const stmt = db.prepare('INSERT INTO subscribers (email) VALUES (?)');
    stmt.run(email);
    res.status(201).json({ message: 'Suscripción exitosa' });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT') {
      return res.status(400).json({ error: 'Este email ya está suscrito' });
    }
    res.status(500).json({ error: 'Error al procesar la suscripción' });
  }
});

// Unirme al club
app.post('/api/join-club', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Nombre y email son requeridos' });
  }

  try {
    const stmt = db.prepare('INSERT INTO club_members (name, email) VALUES (?, ?)');
    stmt.run(name, email);
    res.status(201).json({ message: 'Bienvenido al club' });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT') {
      return res.status(400).json({ error: 'Este email ya es parte del club' });
    }
    res.status(500).json({ error: 'Error al unirse al club' });
  }
});

// Enviar mensaje de contacto
app.post('/api/contact', (req, res) => {
  const { name, email, content } = req.body;

  if (!name || !email || !content) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
    const stmt = db.prepare('INSERT INTO messages (name, email, content) VALUES (?, ?, ?)');
    stmt.run(name, email, content);
    res.status(201).json({ message: 'Mensaje enviado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al enviar el mensaje' });
  }
});

// Obtener suscriptores (para pruebas)
app.get('/api/subscribers', (req, res) => {
  const subscribers = db.prepare('SELECT * FROM subscribers').all();
  res.json(subscribers);
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
