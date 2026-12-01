import React, {useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
	textStyle: {
    	fontSize: 15,
    	margin: 10,
   		textAlign: 'left',
 	 },
   opacityStyle: {
      borderWidth: 1,
   },
   headerText: {
    fontSize: 20,
    margin: 10,
    textAlign: 'center',
    fontWeight:'bold',
  },
});

const Home  = ({navigation}) => {

    const [mydata, setMydata] = useState([])

    const getData = async() => {
      let datastr = await AsyncStorage.getItem("alphadata");
      if(datastr!=null){
        let jsondata = JSON.parse(datastr)
        setMydata(jsondata);
      } else {
        setMydata(datasource)
      }
    };

    getData();

    const renderItem = ({item, index, section}) => {
      return (
      <TouchableOpacity style={styles.opacityStyle}
      onPress={()=>
        {
          let str = JSON.stringify(mydata);
          navigation.navigate("Edit",{index:index, type:section.title, key:item.key, datastring:str})
        }
      }>
      <Text style={styles.textStyle}>{item.key}</Text>
      </TouchableOpacity>
      );
    };

   return (
    <View>
      <StatusBar/>
      <SectionList sections={mydata} renderItem={renderItem} 
      renderSectionHeader={({section:{title,bgcolor}})=>(
      <Text style={[styles.headerText,{backgroundColor:bgcolor}]}>
        {title}
      </Text>
      )}/>
      <Button title='Add Letter'onPress={()=>{
        let datastr =JSON.stringify(mydata)
        navigation.navigate("Add",{datastring:datastr});
        }}/>
    </View>
  );
};

export default Home;