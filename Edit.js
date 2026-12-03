import { Text, TextInput, Button, View, Alert, StatusBar, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'center',
        color: 'white',
    },
    buttonView: {
        flexDirection: 'column',
        alignItems: 'center',
        margin: 5,
    },
    viewStyle: {
        margin: 10,
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
});

const Edit = ({ navigation, route }) => {
    const [code, setCode] = useState(route.params.key);
    const [grade, setGrade] = useState(route.params.grade);

    const setData = async (value) => {
        await AsyncStorage.setItem("gpadata", value);
        navigation.navigate("Home");
    };

    return (
        <View>
            <StatusBar />
            <Text>Module Code:</Text>
            <TextInput value={code} maxLength={10} style={{ borderWidth: 1 }} onChangeText={(text) => setCode(text)} />
            <Text>Grade:</Text>
            <Picker selectedValue={grade} onValueChange={(value) => setGrade(value)}>
                <Picker.Item label="A" value="A" />
                <Picker.Item label="B" value="B" />
                <Picker.Item label="C" value="C" />
                <Picker.Item label="D" value="D" />
                <Picker.Item label="F" value="F" />
            </Picker>
            <View>
                <View style={styles.buttonView}>
                    <Button title="Save" color="black"
                        onPress={() => {
                            let mydata = JSON.parse(route.params.datastring);
                            mydata[route.params.index].key = code;
                            mydata[route.params.index].grade = grade;
                            setData(JSON.stringify(mydata));
                        }}
                    />
                    <Button title="Delete" color="pink"
                        onPress={() => {
                            Alert.alert("Are you sure?", " ",
                                [{
                                    text: 'Yes', onPress: () => {
                                        let mydata = JSON.parse(route.params.datastring);
                                        mydata.splice(route.params.index, 1);
                                        setData(JSON.stringify(mydata));
                                    }
                                },
                                { text: 'No' }]);
                        }}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;
