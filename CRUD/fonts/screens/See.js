import { useState, useEffect } from 'react';
import { Text, View, FlatList, Button, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { connection as db } from '../../connection/connect.js';
import { useNavigation } from '@react-navigation/native';

export default function See(){
    const nav = useNavigation();
    const [clients, setClients] = useState([]);
    useEffect(() => {
        const findData = async() => {
            const { data, error } = await db.from("Clientes").select("*");
            if (!error) setClients(data);
        };

        const unsubscribe = nav.addListener('focus', () => {
            findData();
        });

        findData();
        return unsubscribe;
    }, [nav])
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <View 
                style={{ 
                    paddingHorizontal: 15, 
                    paddingVertical: 10, 
                    flexDirection: 'row'
                }}>
                    <Text style={{ 
                        fontSize: 22, 
                        fontWeight: 'bold', 
                        marginRight: 10}}>Clientes</Text>
                    <Button title='New Client' onPress={() => nav.navigate('Register')}/>
                </View>
                <FlatList
                    data={clients}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={{ padding: 20, borderBottomWidth: 1, borderColor: "#eee"}}>
                            <Text>{item.nome}</Text>
                            <Text>{item.email}</Text>
                        </View>
                    )}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}