import {useCallback,useState} from 'react';
import {View,Text,TextInput,FlatList,Pressable,Alert,StyleSheet} from 'react-native';
import {useSQLiteContext} from 'expo-sqlite';
import {useFocusEffect} from 'expo-router';
import {useTheme} from '../../src/theme/ThemeProvider';
import {Button} from '../../src/components/Button';
type Client={id:number;name:string;phone:string;email:string;notes:string};
export default function Clients(){
 const db=useSQLiteContext();const {colors}=useTheme();const [items,setItems]=useState<Client[]>([]);
 const [name,setName]=useState('');const [phone,setPhone]=useState('');const [email,setEmail]=useState('');const [notes,setNotes]=useState('');const [search,setSearch]=useState('');const [editing,setEditing]=useState<number|null>(null);
 const load=useCallback(async()=>setItems(await db.getAllAsync<Client>('SELECT id,name,phone,email,notes FROM clients ORDER BY name')),[db]);
 useFocusEffect(useCallback(()=>{load()},[load]));
 const reset=()=>{setName('');setPhone('');setEmail('');setNotes('');setEditing(null);};
 async function save(){if(!name.trim()){Alert.alert('Informe o nome','O nome do cliente é obrigatório.');return;}
  if(editing!==null) await db.runAsync('UPDATE clients SET name=?,phone=?,email=?,notes=? WHERE id=?',name.trim(),phone.trim(),email.trim(),notes.trim(),editing);
  else await db.runAsync('INSERT INTO clients(name,phone,email,notes) VALUES(?,?,?,?)',name.trim(),phone.trim(),email.trim(),notes.trim());
  reset();load();
 }
 function edit(item:Client){setEditing(item.id);setName(item.name);setPhone(item.phone||'');setEmail(item.email||'');setNotes(item.notes||'');}
 async function remove(id:number){await db.runAsync('DELETE FROM clients WHERE id=?',id);load();}
 const filtered=items.filter(x=>(x.name+' '+x.phone+' '+x.email).toLowerCase().includes(search.toLowerCase()));
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <Text style={[s.title,{color:colors.text}]}>Clientes</Text><Text style={{color:colors.muted,marginBottom:16}}>{items.length} contato(s) na sua carteira</Text>
  <View style={[s.form,{backgroundColor:colors.card,borderColor:colors.border}]}>
   <Text style={{color:colors.text,fontWeight:'800',fontSize:16}}>{editing!==null?'Editar cliente':'Novo cliente'}</Text>
   <TextInput value={name} onChangeText={setName} placeholder="Nome completo *" placeholderTextColor={colors.muted} style={[s.input,{color:colors.text,borderColor:colors.border}]}/>
   <TextInput value={phone} onChangeText={setPhone} placeholder="Telefone / WhatsApp" keyboardType="phone-pad" placeholderTextColor={colors.muted} style={[s.input,{color:colors.text,borderColor:colors.border}]}/>
   <TextInput value={email} onChangeText={setEmail} placeholder="E-mail" keyboardType="email-address" autoCapitalize="none" placeholderTextColor={colors.muted} style={[s.input,{color:colors.text,borderColor:colors.border}]}/>
   <TextInput value={notes} onChangeText={setNotes} placeholder="Observações (opcional)" placeholderTextColor={colors.muted} multiline style={[s.input,{color:colors.text,borderColor:colors.border,minHeight:64,textAlignVertical:'top'}]}/>
   <Button title={editing!==null?'Salvar alterações':'Adicionar cliente'} onPress={save}/>
   {editing!==null&&<Pressable onPress={reset} style={{padding:8,alignItems:'center'}}><Text style={{color:colors.muted}}>Cancelar edição</Text></Pressable>}
  </View>
  <TextInput value={search} onChangeText={setSearch} placeholder="Buscar cliente..." placeholderTextColor={colors.muted} style={[s.input,{color:colors.text,borderColor:colors.border,marginBottom:12}]}/>
  <FlatList data={filtered} keyExtractor={x=>String(x.id)} keyboardShouldPersistTaps="handled" ListEmptyComponent={<Text style={{color:colors.muted,textAlign:'center',marginTop:28}}>Nenhum cliente encontrado.</Text>} renderItem={({item})=><View style={[s.item,{backgroundColor:colors.card,borderColor:colors.border}]}>
   <View style={{flex:1}}><Text style={{color:colors.text,fontWeight:'700'}}>{item.name}</Text><Text style={{color:colors.muted,marginTop:4}}>{item.phone||item.email||'Sem contato informado'}</Text>{!!item.email&&!!item.phone&&<Text style={{color:colors.muted,fontSize:12}}>{item.email}</Text>}</View>
   <View style={{gap:12,alignItems:'flex-end'}}><Pressable onPress={()=>edit(item)}><Text style={{color:colors.primary,fontWeight:'700'}}>Editar</Text></Pressable><Pressable onPress={()=>Alert.alert('Excluir cliente?',item.name,[{text:'Cancelar',style:'cancel'},{text:'Excluir',style:'destructive',onPress:()=>remove(item.id)}])}><Text style={{color:colors.danger}}>Excluir</Text></Pressable></View>
  </View>}/>
 </View>;
}
const s=StyleSheet.create({page:{flex:1,padding:20,paddingTop:54},title:{fontSize:28,fontWeight:'800'},form:{borderWidth:1,borderRadius:18,padding:14,marginBottom:14,gap:10},input:{borderWidth:1,borderRadius:12,padding:12},item:{borderWidth:1,borderRadius:14,padding:15,marginBottom:9,flexDirection:'row',alignItems:'center'}});
