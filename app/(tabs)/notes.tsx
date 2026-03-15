import { View, TextInput, Button, FlatList, Text } from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Notes(){

const [note,setNote] = useState("");
const [notes,setNotes] = useState([]);

const addNote = () => {

setNotes([...notes,{id:Date.now().toString(),text:note}]);
setNote("");

};

const deleteNote = (id) => {
setNotes(notes.filter(n => n.id !== id));
};

return(

<View style={{flex:1,padding:20}}>

<TextInput
placeholder="Write a note..."
value={note}
onChangeText={setNote}
style={{borderWidth:1,padding:10}}
/>

<Button title="Add Note" onPress={addNote}/>

<Button title="Profile" onPress={()=>router.push("/profile")} />

<FlatList
data={notes}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<View style={{marginTop:10}}>

<Text>{item.text}</Text>

<Button title="Delete" onPress={()=>deleteNote(item.id)} />

</View>
)}
/>

</View>

);

}