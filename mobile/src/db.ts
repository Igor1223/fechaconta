import type { SQLiteDatabase } from 'expo-sqlite';

async function ensureColumn(db: SQLiteDatabase, table: string, column: string, definition: string) {
  const columns = await db.getAllAsync<{ name: string }>('PRAGMA table_info(' + table + ')');
  if (!columns.some(item => item.name === column)) {
    await db.execAsync('ALTER TABLE ' + table + ' ADD COLUMN ' + column + ' ' + definition);
  }
}

export async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS clients (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT DEFAULT '', email TEXT DEFAULT '', notes TEXT DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS budgets (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, amount_cents INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, description TEXT NOT NULL, type TEXT NOT NULL CHECK(type IN ('income','expense')), amount_cents INTEGER NOT NULL, date TEXT DEFAULT CURRENT_DATE);
    CREATE TABLE IF NOT EXISTS app_profile (id INTEGER PRIMARY KEY CHECK(id = 1), business_name TEXT NOT NULL DEFAULT '', owner_name TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '', updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
  `);
  await ensureColumn(db, 'budgets', 'client_id', 'INTEGER REFERENCES clients(id) ON DELETE SET NULL');
  await ensureColumn(db, 'budgets', 'due_date', 'TEXT');
  await ensureColumn(db, 'budgets', 'notes', "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, 'budgets', 'updated_at', 'TEXT');
  await ensureColumn(db, 'transactions', 'category', "TEXT NOT NULL DEFAULT 'Geral'");
  await ensureColumn(db, 'transactions', 'due_date', 'TEXT');
  await ensureColumn(db, 'transactions', 'paid', 'INTEGER NOT NULL DEFAULT 1');
  await ensureColumn(db, 'transactions', 'client_id', 'INTEGER REFERENCES clients(id) ON DELETE SET NULL');
  await ensureColumn(db, 'transactions', 'notes', "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, 'transactions', 'updated_at', 'TEXT');
  await db.execAsync('CREATE INDEX IF NOT EXISTS idx_clients_name ON clients(name); CREATE INDEX IF NOT EXISTS idx_budgets_status ON budgets(status); CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date); CREATE INDEX IF NOT EXISTS idx_transactions_due ON transactions(due_date, paid);');
}

export const money = (cents: number) => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export function parseMoney(value: string) { const normalized = value.trim().replace(/R\\$\\s?/i, '').replace(/\\./g, '').replace(',', '.'); const amount = Number(normalized); return Number.isFinite(amount) && amount > 0 ? Math.round(amount * 100) : 0; }
export function todayISO() { const now = new Date(); return now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0'); }
