import React, {useState} from "react";
// import { datasource } from "./Data.js";
import { View, Text, TextInput, Button, StatusBar } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Add = ({navigation, route}) => {
    const [letter, setLetter] = useState("");
    const [letterType, setLetterType] = useState("Vowels");

    const setData = async(value) => {
        AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home");
       }

    return (
        <View>
            <StatusBar/>
            <Text>Letter:</Text>
            <TextInput maxLength={1} style={{borderWidth:1}} onChangeText={(text)=>setLetter(text)}/>
            <Picker onValueChange={(value)=> setLetterType(value)}>
                <Picker.Item label="Vowels" value='Vowels'/>
                <Picker.Item label="Consonants" value='Consonants'/>
            </Picker> 
            <Button title="Submit" 
            onPress={()=>{
                let mydata = JSON.parse(route.params.datastring)
                let item = {key:letter}; 
                let indexnum =1; 
                if(letterType=="Vowels")
                {indexnum=0;

                }
                // datasource[indexnum].data.push(item);
                mydata[indexnum].data.push(item);
                let stringdata = JSON.stringify(mydata);
                setData(stringdata);
                navigation.navigate("Home");
                }
                }
                />
        </View> 
    );
};

export default Add;