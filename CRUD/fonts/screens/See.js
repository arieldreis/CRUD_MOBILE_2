import { useState, useEffect } from 'react';
import { Text, View, FlatList, Button, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { connection as db } from '../../connection/connect.js';
import { useNavigation } from '@react-navigation/native';

export default function See(){
    const nav = useNavigation();
    const [clients, setClients] = useState([]);
    const [remove, setRemove] = useState(0);
    const [seek, setSeek] = useState("");

    const findData = async(term = "") => {
        let query = db.from("Clientes").select("*");
        if(query !== ""){
            query.ilike('nome', `%${term}%`);
        }
        const { data, error } = await query.order('nome', {
            ascending: true
        });
        if(!error) setClients(data);
    }

    useEffect(() => {
        const unsubscribe = nav.addListener('focus', () => {
            setSeek("");
            findData();
        });

        findData();
        return unsubscribe;
    }, [nav, remove]);

    const removed = async(id) => {
        const { data, error } = await db.from("Clientes").delete().eq("id", id);
        if(!data){
            setRemove(prev => prev + 1);
        } else {
            window.alert("Erro ao excluir do banco de dados.");
        }
    }
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <View 
                style={{ 
                    paddingHorizontal: 15, 
                    paddingVertical: 10, 
                    flexDirection: 'row',
                    columnGap: 10
                }}>
                    <TextInput 
                        placeholder='Find by name' 
                        style={{ borderWidth: 1, 
                        borderColor: "#ccc", 
                        width: "80%", padding: 5 }}
                        value={seek}
                        onChangeText={setSeek}
                    />
                    <Button title='Submit' onPress={() => findData(seek)}/>
                </View>
                <View style={{
                    paddingHorizontal: 20,
                    paddingVertical: 10, 
                    flexDirection: "row"
                }}>
                    <Text style={{ 
                        fontSize: 22, 
                        fontWeight: 'bold', 
                        marginRight: 10
                    }}>Clients</Text>
                    <Button title='New Client' onPress={() => nav.navigate('Register')}/>
                </View>
                { /* Find Container: TextInput + Side Button */ }
                <FlatList
                    data={clients}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={{ 
                            padding: 20, 
                            borderBottomWidth: 1, 
                            borderColor: "#eee", 
                            flexDirection: 'column',
                            alignItems: "flex-start"
                        }}>
                            <View style={{ flex: 1 }}>
                                <Text style={{ fontSize: 18, fontWeight: '500 '}}>{item.nome}</Text>
                                <Text style={{ color: '#666' }}>{item.email}</Text>
                            </View>
                            <View style={{ 
                                flexDirection: 'row', 
                                marginTop: 10, 
                                columnGap: 10, 
                                justifyContent: 'flex-end',
                                width: "100%"
                                }}>
                                <Button title='Update' onPress={() => nav.navigate('Edit', {
                                    id: item.id,
                                    oldName: item.name,
                                    oldEmail: item.email
                                })}/>
                                <Button title='Remove' onPress={() => removed(item.id)} color="#ff0000"/>
                            </View>
                        </View>
                    )}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}