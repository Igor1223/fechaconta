import {useCallback,useState} from 'react';
import {View,Text,TextInput,FlatList,Alert,Pressable,StyleSheet} from 'react-native';
import {useSQLiteContext} from 'expo-sqlite';import {useFocusEffect} from 'expo-router';
import {useTheme} from '../../src/theme/ThemeProvider';import {Button} from '../../src/components/Button';import {money,parseMoney} from '../../src/db';
type Budget={id:number;title:string;amount_cents:number;status:string;due_date:string|null;notes:string};
const statuses=[{key:'pending',label:'Em aberto'},{key:'approved',label:'Aprovado'},{key:'completed',label:'Concluído'},{key:'rejected',label:'Recusado'}];
export default function Budgets(){
 const db=useSQLiteContext();const {colors}=useTheme();const [items,setItems]=useState<Budget[]>([]);const [title,setTitle]=useState('');const [amount,setAmount]=useState('');const [due,setDue]=useState('');const [notes,setNotes]=useState('');const [editing,setEditing]=useState<number|null>(null);
 const load=useCallback(async()=>setItems(await db.getAllAsync<Budget>('SELECT id,title,amount_cents,status,due_date,notes FROM budgets ORDER BY id DESC')),[db]);useFocusEffect(useCallback(()=>{load()},[load]));
 function reset(){setTitle('');setAmount('');setDue('');setNotes('');setEditing(null);}
 async function save(){const cents=parseMoney(amount);if(!title.trim()||!cents){Alert.alert('Dados incompletos','Informe a descrição e um valor válido.');return;}
  if(editing!==null) await db.runAsync('UPDATE budgets SET title=?,amount_cents=?,due_date=?,notes=?,updated_at=CURRENT_TIMESTAMP WHERE id=?',title.trim(),cents,due.trim()||null,notes.trim(),editing);
  else await db.runAsync('INSERT INTO budgets(title,amount_cents,due_date,notes) VALUES(?,?,?,?)',title.trim(),cents,due.trim()||null,notes.trim());
  reset();load();
 }
 async function changeStatus(id:number,status:string){await db.runAsync('UPDATE budgets SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?',status,id);load();}
 async function remove(id:number){await db.runAsync('DELETE FROM budgets WHERE id=?',id);load();}
 const startEdit=(item:Budget)=>{setEditing(item.id);setTitle(item.title);setAmount((item.amount_cents/100).toFixed(2).replace('.',','));setDue(item.due_date||'');setNotes(item.notes||'');};
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <Text style={[s.title,{color:colors.text}]}>Orçamentos</Text><Text style={{color:colors.muted,marginBottom:16}}>Propostas, prazos e andamento dos serviços.</Text>
  <View style={[s.form,{backgroundColor:colors.card,borderColor:colors.border}]}>
   <Text style={{color:colors.text,fontWeight:'800'}}>{editing!==null?'Editar orçamento':'Novo orçamento'}</Text>
   <TextInput value={title} onChangeText={setTitle} placeholder="Descrição do serviço" placeholderTextColor={colors.muted} style={[s.input,{color:colors.text,borderColor:colors.border}]}/>
   <TextInput value={amount} onChangeText={setAmount} placeholder="Valor (ex.: 350,00)" keyboardType="decimal-pad" placeholderTextColor={colors.muted} style={[s.input,{color:colors.text,borderColor:colors.border}]}/>
   <TextInput value={due} onChangeText={setDue} placeholder="Prazo (AAAA-MM-DD)" placeholderTextColor={colors.muted} style={[s.input,{color:colors.text,borderColor:colors.border}]}/>
   <TextInput value={notes} onChangeText={setNotes} placeholder="Detalhes / condições" placeholderTextColor={colors.muted} multiline style={[s.input,{color:colors.text,borderColor:colors.border}]}/>
   <Button title={editing!==null?'Salvar alterações':'Salvar orçamento'} onPress={save}/>
   {editing!==null&&<Pressable onPress={reset} style={{padding:7,alignItems:'center'}}><Text style={{color:colors.muted}}>Cancelar edição</Text></Pressable>}
  </View>
  <FlatList data={items} keyExtractor={x=>String(x.id)} ListEmptyComponent={<Text style={{color:colors.muted,textAlign:'center',marginTop:28}}>Nenhum orçamento cadastrado.</Text>} renderItem={({item})=><View style={[s.item,{backgroundColor:colors.card,borderColor:colors.border}]}>
   <View style={{flex:1}}><Text style={{color:colors.text,fontWeight:'700'}}>{item.title}</Text><Text style={{color:colors.primary,fontWeight:'800',marginTop:6}}>{money(item.amount_cents)}</Text><Text style={{color:colors.muted,fontSize:12,marginTop:3}}>{item.due_date?'Prazo: '+item.due_date:'Sem prazo definido'}</Text>
   <View style={s.statuses}>{statuses.map(st=><Pressable key={st.key} onPress={()=>changeStatus(item.id,st.key)} style={[s.status,{borderColor:colors.border,backgroundColor:item.status===st.key?colors.primary:colors.background}]}><Text style={{fontSize:10,color:item.status===st.key?'white':colors.text}}>{st.label}</Text></Pressable>)}</View>
   </View><View style={{gap:12,marginLeft:8}}><Pressable onPress={()=>startEdit(item)}><Text style={{color:colors.primary,fontWeight:'700'}}>Editar</Text></Pressable><Pressable onPress={()=>Alert.alert('Excluir orçamento?',item.title,[{text:'Cancelar',style:'cancel'},{text:'Excluir',style:'destructive',onPress:()=>remove(item.id)}])}><Text style={{color:colors.danger}}>Excluir</Text></Pressable></View>
  </View>}/>
 </View>;
}
const s=StyleSheet.create({page:{flex:1,padding:20,paddingTop:54},title:{fontSize:28,fontWeight:'800'},form:{borderWidth:1,borderRadius:18,padding:14,marginBottom:14,gap:10},input:{borderWidth:1,borderRadius:12,padding:12},item:{borderWidth:1,borderRadius:14,padding:14,marginBottom:9,flexDirection:'row',alignItems:'center'},statuses:{flexDirection:'row',flexWrap:'wrap',gap:5,marginTop:10},status:{paddingHorizontal:8,paddingVertical:6,borderWidth:1,borderRadius:8}});
