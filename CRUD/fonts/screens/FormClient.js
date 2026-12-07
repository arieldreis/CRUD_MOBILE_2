import { useState } from "react";
import { Text, Button, StyleSheet, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from  "@react-navigation/native"
import { connection as db } from '../../connection/connect.js';

export default function RegisterUser(){
    const nav = useNavigation();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    async function save(){
        if(name === "" || email === ""){
            window.alert("Fill out your name and email");
            return;
        }
        const { data, error } = await db.from("Clientes").
        insert(
            [{ nome: name, email: email }]
        );

        if(!data){
            setName("");
            setEmail("");
            nav.goBack();
        } else {
            window.alert("Error registering customer: " + error.message);
        }
    }
    return (
        <SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.body}>
                <Text style={styles.label}>Name:</Text>
                <TextInput 
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    placeholder="Type your Name..."
                />
                <Text style={styles.label}>Email:</Text>
                <TextInput 
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholder="Type your email"
                />
                <Button title="Create" color={`#FF0000`} onPress={save}/>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
        alignItems: "center",
        paddingTop: 50,
        flexDirection: "row",
        justifyContent: "center"
    },
    body: {
        flex: 1,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center"
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        width: "80%",
        padding: 12,
        marginBottom: 15,
        borderRadius: 5
    },
    label: {
        textAlign: "left",
        width: "78%",
        paddingBottom: 3
    }
});