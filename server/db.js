import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DB_PATH = join(__dirname, 'db.json');

// Inicializar base de datos JSON si no existe
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify({ subscribers: [], messages: [], club_members: [] }, null, 2));
}

const readDB = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
const writeDB = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

const db = {
  prepare: (query) => {
    const data = readDB();
    if (query.includes('INSERT INTO subscribers')) {
      return {
        run: (email) => {
          if (data.subscribers.find(s => s.email === email)) {
            const err = new Error('Email already exists');
            err.code = 'SQLITE_CONSTRAINT';
            throw err;
          }
          data.subscribers.push({ id: Date.now(), email, created_at: new Date() });
          writeDB(data);
        }
      };
    }
    if (query.includes('INSERT INTO messages')) {
      return {
        run: (name, email, content) => {
          data.messages.push({ id: Date.now(), name, email, content, created_at: new Date() });
          writeDB(data);
        }
      };
    }
    if (query.includes('INSERT INTO club_members')) {
      return {
        run: (name, email) => {
          if (data.club_members.find(m => m.email === email)) {
            const err = new Error('Email already exists');
            err.code = 'SQLITE_CONSTRAINT';
            throw err;
          }
          data.club_members.push({ id: Date.now(), name, email, created_at: new Date() });
          writeDB(data);
        }
      };
    }
    if (query.includes('SELECT * FROM subscribers')) {
      return {
        all: () => data.subscribers
      };
    }
    return { run: () => {}, all: () => [], get: () => null };
  },
  exec: () => {} // No-op for compatibility
};

export default db;
