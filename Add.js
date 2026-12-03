import React, { useState } from "react";
import { View, Text, TextInput, Button, StatusBar } from "react-native";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";


const Add = ({ navigation, route }) => {
    const [code, setCode] = useState("");
    const [grade, setGrade] = useState("A");

    const setData = async (value) => {
        await AsyncStorage.setItem("gpadata", value);
        navigation.navigate("Home");
    };

    return (
        <View>
            <StatusBar />
            <Text>Module Code:</Text>
            <TextInput maxLength={10} style={{ borderWidth: 1 }} onChangeText={(text) => setCode(text)} />
            <Text>Grade:</Text>
            <Picker selectedValue={grade} onValueChange={(value) => setGrade(value)}>
                <Picker.Item label="A" value="A" />
                <Picker.Item label="B" value="B" />
                <Picker.Item label="C" value="C" />
                <Picker.Item label="D" value="D" />
                <Picker.Item label="F" value="F" />
            </Picker>
            <Button title="Submit" color="black"
                onPress={() => {
                    let mydata = JSON.parse(route.params.datastring);
                    mydata.push({ key: code, grade: grade });
                    setData(JSON.stringify(mydata));
                }}
            />
        </View>
    );
};

export default Add;
