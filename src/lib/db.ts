import Database from 'better-sqlite3';

// Singleton pattern to prevent multiple DB instances in development hot-reloading
let db: Database.Database;

if (process.env.NODE_ENV === 'production') {
  db = new Database('./dev.db');
} else {
  if (!(global as any)._db) {
    (global as any)._db = new Database('./dev.db');
  }
  db = (global as any)._db;
}

export default db;
