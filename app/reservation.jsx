import { View, Text, ScrollView, TextInput, TouchableOpacity, Button } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from './header'
import tw, { style } from 'twrnc'
import Ionicons from 'react-native-vector-icons/Ionicons'
import {widthPercentageToDP as wp , heightPercentageToDP as hp} from 'react-native-responsive-screen'
import { chambre } from '../constants/fakeChambre'
import { homeStyle } from '../Style/style'
import { useRouter} from 'expo-router'
import { useNavigation } from '@react-navigation/native'
import axios from 'axios'

export default function Reservation() {
  const router = useRouter();
  const navigation = useNavigation();
  const [chambre, setChambre]= useState([]);
  const [nbrChambre, setnombreChambre] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([])
  const [searchQuery, setSearchQuery] = useState('');

  const handleClick =(chambres)=>{
    navigation.navigate('AddReservation', {chambres});
    console.log(chambres)
  }
  const handleClick2 =(chambres)=>{
    navigation.navigate('Historique', {chambres});
    console.log(chambres)
  }
  const fetch = async () =>{
    try {
        const result = await axios.get('http://192.168.1.100:3001/api/selectChambres');
        setChambre(result.data)
        setFilteredReservations(result.data)
    } catch (error) {
        console.log(error)
    }
}

const nombreChambre = async () =>{
  try {
      const result = await axios.get('http://192.168.1.100:3001/api/nombreChambre');
      setnombreChambre(result.data)
  } catch (error) {
      console.log(error)
  }
}

useEffect(() =>{
  fetch();
  nombreChambre();
}, [])
const handleSearch = (text) => {
  setSearchQuery(text);
  if (text) {
    const filteredData = chambre.filter((item) =>  
      item.numero.toString().includes(text)
    );
    setFilteredReservations(filteredData);
  } else {
    setFilteredReservations(chambre);
  }
};

  return (
    <View>
    <ScrollView>
      <Header/>

      <View>
        <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
          <TextInput style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]}
            placeholder='Recherche'
            value={searchQuery}
            onChangeText={handleSearch}
          />
          <TouchableOpacity style={tw`bg-white rounded-full p-3`}>
              <Ionicons name="search" size={25} color="#2E7D85"/>
          </TouchableOpacity>
        </View>

        <Text style={{marginTop: 15, fontSize: hp(2), fontWeight: 'bold'}}> Tous les chambres </Text>
        {chambre.length > 0 && (
          <View> 
          {filteredReservations.map((chambres, index)=>{
            return (
              <TouchableOpacity key={chambres.id} style={homeStyle.chambre}>
                <Text style={{fontWeight: 'bold', fontSize: hp(3)}}>{chambres.numero} | </Text>
                <View style={{flexDirection:'column', flex : 1, }}>
                  <Text style={{fontWeight: 'bold'}}>{chambres.etage} </Text>
                  <Text style={{fontWeight: 'bold', fontSize: 15}}>{chambres.detail}</Text>
                  <Text style={{fontWeight: 'bold', fontSize: 17}}>Loyer: {chambres.loyer} Ar/nuit</Text>
                </View>
                  
                <TouchableOpacity style={homeStyle.btn}>
                    <Text key={chambres.id} onPress={() => handleClick(chambres)}><Ionicons name="key-sharp" size={34} color="#3E3D54"/></Text>
                </TouchableOpacity>
                <TouchableOpacity style={homeStyle.btn1}>
                  <Text key={chambres.id} onPress={() => handleClick2(chambres)}><Ionicons name="eye-sharp" size={34} color="black"/></Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
        </View>
        )}
        
      </View>
    </ScrollView>
      <View>
        <TouchableOpacity style={homeStyle.addBtn} onPress={() => router.push('Addchambre')}>
          <Text><Ionicons name="add-circle" size={85} color="#15451C"/></Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}