import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import type { SQLiteDatabase } from 'expo-sqlite';

type BackupData = { version:number; createdAt:string; clients:any[]; budgets:any[]; transactions:any[]; profile:any|null };
export async function exportBackup(db:SQLiteDatabase) {
 const data:BackupData={version:1,createdAt:new Date().toISOString(),clients:await db.getAllAsync('SELECT * FROM clients'),budgets:await db.getAllAsync('SELECT * FROM budgets'),transactions:await db.getAllAsync('SELECT * FROM transactions'),profile:await db.getFirstAsync('SELECT * FROM app_profile WHERE id=1')};
 const uri=(FileSystem.documentDirectory||'')+'fechaconta-backup-'+new Date().toISOString().slice(0,10)+'.json';
 await FileSystem.writeAsStringAsync(uri,JSON.stringify(data,null,2),{encoding:FileSystem.EncodingType.UTF8});
 if(await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri,{mimeType:'application/json',dialogTitle:'Salvar backup do FechaConta'});
 else throw new Error('Compartilhamento não disponível neste aparelho.');
}
export async function importBackup(db:SQLiteDatabase) {
 const picked=await DocumentPicker.getDocumentAsync({type:['application/json','text/json'],copyToCacheDirectory:true});
 if(picked.canceled||!picked.assets?.[0]) return false;
 const raw=await FileSystem.readAsStringAsync(picked.assets[0].uri,{encoding:FileSystem.EncodingType.UTF8});
 const data=JSON.parse(raw) as BackupData;
 if(data.version!==1||!Array.isArray(data.clients)||!Array.isArray(data.budgets)||!Array.isArray(data.transactions)) throw new Error('Este arquivo não é um backup válido do FechaConta.');
 await db.withTransactionAsync(async()=>{
  await db.execAsync('DELETE FROM budgets; DELETE FROM transactions; DELETE FROM clients; DELETE FROM app_profile;');
  for(const c of data.clients) await db.runAsync('INSERT INTO clients(id,name,phone,email,notes,created_at) VALUES(?,?,?,?,?,?)',c.id,c.name,c.phone||'',c.email||'',c.notes||'',c.created_at||null);
  for(const b of data.budgets) await db.runAsync('INSERT INTO budgets(id,title,amount_cents,status,created_at,client_id,due_date,notes,updated_at) VALUES(?,?,?,?,?,?,?,?,?)',b.id,b.title,b.amount_cents,b.status||'pending',b.created_at||null,b.client_id||null,b.due_date||null,b.notes||'',b.updated_at||null);
  for(const t of data.transactions) await db.runAsync('INSERT INTO transactions(id,description,type,amount_cents,date,category,due_date,paid,client_id,notes,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)',t.id,t.description,t.type,t.amount_cents,t.date||null,t.category||'Geral',t.due_date||null,t.paid??1,t.client_id||null,t.notes||'',t.updated_at||null);
  if(data.profile) await db.runAsync('INSERT INTO app_profile(id,business_name,owner_name,phone,email,updated_at) VALUES(1,?,?,?,?,?)',data.profile.business_name||'',data.profile.owner_name||'',data.profile.phone||'',data.profile.email||'',data.profile.updated_at||null);
 });
 return true;
}
