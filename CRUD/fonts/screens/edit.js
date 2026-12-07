import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from "@react-navigation/native";
import { connection as db } from '../../connection/connect.js';
import FormClient from './FormClient.js';

export default function edit(){
    const nav = useNavigation();
    const route = useRoute();

    const { id, oldName, oldEmail } = route.params;
    const [ name, setName ] = useState(oldName);
    const [ email, setEmail ] = useState(oldEmail);

    async function save(){
        if(name === "" || email === ""){
            window.alert("Fill out your name and email");
            return;
        }

        const { data, error } = await db.from("Cliente").
        update({ nome: name, email: email }).
        eq('id', id);

        if(!data){
            nav.goBack();
        } else {
            window.alert("Error registering customer:", error.message);
        }
    }
    return(
        <SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.body}>
                <FormClient 
                    name={name}
                    setName={setName}
                    email={email}
                    setEmail={setEmail}
                    clickEvent={save}
                    ButtonTitle={`Save Changes`}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    container:{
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
    }
});