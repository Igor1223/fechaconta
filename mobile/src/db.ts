import type { SQLiteDatabase } from 'expo-sqlite';
export async function initializeDatabase(db: SQLiteDatabase) {
 await db.execAsync("PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS clients(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,phone TEXT DEFAULT '',email TEXT DEFAULT '',notes TEXT DEFAULT '',created_at TEXT DEFAULT CURRENT_TIMESTAMP); CREATE TABLE IF NOT EXISTS budgets(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,amount_cents INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending',created_at TEXT DEFAULT CURRENT_TIMESTAMP); CREATE TABLE IF NOT EXISTS transactions(id INTEGER PRIMARY KEY AUTOINCREMENT,description TEXT NOT NULL,type TEXT NOT NULL CHECK(type IN ('income','expense')),amount_cents INTEGER NOT NULL,date TEXT DEFAULT CURRENT_DATE);");
}
export const money=(cents:number)=>(cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export function parseMoney(value:string){const amount=Number(value.trim().replace(/\./g,'').replace(',','.'));return Number.isFinite(amount)&&amount>0?Math.round(amount*100):0;}
