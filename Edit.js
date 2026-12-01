import { Text, TextInput, Button, View, Alert, StatusBar } from "react-native";
// import { datasource } from "./Data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

const Edit = ({navigation, route}) => {
    const [letter, setLetter] = useState(route.params.key);

    const setData = async(value) => {
        AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home");
       };

    return (
        <View>
            <StatusBar/>
            <Text>Letter:</Text>
            <TextInput value={letter} maxLength={1} style={{borderWidth:1}} onChangeText={(text)=>setLetter(text)}/>
            <View style={{flexDirection:"row"}}>
                <View style={{margin:10,flex:1}}>
                    <Button title="Save" 
                     onPress={()=>{
                        let indexnum =1; 
                        if(route.params.type=="Vowels") {
                            indexnum=0;
                        }
                        let mydata = JSON.parse(route.params.datastring);
                        mydata[indexnum].data[route.params.index].key = letter;
                        let stringdata = JSON.stringify(mydata);
                        setData(stringdata);
                        navigation.navigate("Home");
                            }
                        }
                        />
                    <Button title="Delete"
                    onPress={()=>{
                        let indexnum = 1
                        if(route.params.type=="Vowels"){
                            indexnum = 0;
                        }
                        Alert.alert("Are you sure?", " ",
                            [{text:'Yes', onPress:()=>{
                                // datasource[indexnum].data.splice(route.params.index,1);
                                let mydata = JSON.parse(route.params.datastring);
                                mydata[indexnum].data.splice(route.params.index, 1);
                                let stringdata = JSON.stringify(mydata);
                                setData(stringdata); 
                                navigation.navigate("Home")
                            }},
                            {text:'No'}])
                    }}
                    />    
                </View>
            </View>
        </View>
    );
};

export default Edit;