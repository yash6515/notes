import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Signup(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

return(

<View style={{flex:1,justifyContent:"center",padding:20}}>

<Text style={{fontSize:24}}>Signup</Text>

<TextInput
placeholder="Name"
value={name}
onChangeText={setName}
style={{borderWidth:1,marginVertical:10,padding:10}}
/>

<TextInput
placeholder="Email"
value={email}
onChangeText={setEmail}
style={{borderWidth:1,marginVertical:10,padding:10}}
/>

<TextInput
placeholder="Password"
secureTextEntry
value={password}
onChangeText={setPassword}
style={{borderWidth:1,marginVertical:10,padding:10}}
/>

<Button title="Create Account" onPress={()=>router.push("/")} />

</View>

);

}