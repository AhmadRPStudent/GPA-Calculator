import React, { useState } from 'react';
import { StatusBar, Button, FlatList, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'center',
        color: 'white',
    },
    opacityStyle: {
        borderWidth: 2,
        borderColor: 'lightpink',
        backgroundColor: '#D71920',
    },
    buttonView: {
        flexDirection: 'column',
        alignItems: 'center',
        margin: 10,
    },
    viewStyle: {
        margin: 10,
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
});

const gradePoints = { A: 4, B: 3, C: 2, D: 1, F: 0 };

const Home = ({ navigation }) => {
    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem("gpadata");
        if (datastr != null) {
            setMydata(JSON.parse(datastr));
        } else {
            setMydata(datasource);
        }
    };

    getData();

    const calculateGPA = () => {
        if (mydata.length == 0) {
            Alert.alert("Overall GPA: 0.0");
            return;
        }
        let total = 0;
        for (let i = 0; i < mydata.length; i++) {
            total = total + gradePoints[mydata[i].grade];
        }
        let gpa = total / mydata.length;
        Alert.alert("Overall GPA: " + gpa.toFixed(1));
    };

    const renderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={styles.opacityStyle}
                onPress={() => {
                    let str = JSON.stringify(mydata);
                    navigation.navigate("Edit", { index: index, key: item.key, grade: item.grade, datastring: str });
                }}>
                <Text style={styles.textStyle}>Module:{item.key} - Grade:{item.grade}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.viewStyle}>
            <StatusBar />
            <FlatList data={mydata} renderItem={renderItem} />
            <View style={styles.buttonView}>
                <Button title="Add New Module" color="black" onPress={() => {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate("Add", { datastring: datastr });
                }} />
            </View>
            <View style={styles.buttonView}>
                <Button title="Calculate GPA" color="pink" onPress={calculateGPA} />
            </View>
        </View>
    );
};

export default Home;
