import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import {widthPercentageToDP as wp , heightPercentageToDP as hp} from 'react-native-responsive-screen'
import { homeStyle } from '../Style/style'
import Ionicons from 'react-native-vector-icons/Ionicons'
import axios from 'axios'

const  Activity = ({item})=> {

  const [max, setMax]= useState("")
  useEffect(() =>{
    const fectMax = async () => {
        try {
            const res = await axios.get("http://192.168.1.100:3001/api/selectTotChambre");
            setMax(res.data[0].chambre);
        } catch (error) {
            
        }
        
    }
    fectMax();
}, []);
  return (
    <View style={homeStyle.flatListItem}>
        <Ionicons name={item.icon} size={30} color={item.color}/>
        <Text style={homeStyle.flatListItemText}>{item.mainText}</Text>
        <Text style={homeStyle.subText}>{max}</Text>
    </View>
  );
};

export default Activity;