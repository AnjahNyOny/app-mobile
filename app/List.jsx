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

export default function List() {
    const [reservation , setReservation] = useState([])
    const [filteredReservations, setFilteredReservations] = useState([])
    const [searchQuery, setSearchQuery] = useState('');
    const fetch = async () =>{
        try {
            const result = await axios.get('http://192.168.1.100:3001/api/selectReserv');
            setReservation(result.data)
            setFilteredReservations(result.data)
        } catch (error) {
            console.log(error)
        }
    }
    
    useEffect(() =>{
      fetch();
    }, [])
    const handleSearch = (text) => {
      setSearchQuery(text);
      if (text) {
        const filteredData = reservation.filter((item) => 
          item.nom_cli.toLowerCase().includes(text.toLowerCase()) || 
          item.num_chambre.toString().includes(text)
        );
        setFilteredReservations(filteredData);
      } else {
        setFilteredReservations(reservation);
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
              <View style={tw`bg-white rounded-full p-3`}>
                  <Ionicons name="search" size={25} color="#2E7D85"/>
              </View>
            </View>
    
            <Text style={{marginTop: 15, fontSize: hp(2), fontWeight: 'bold'}}> Tous les réservations  </Text>
            {reservation.length > 0 && (
              <View> 
              {filteredReservations.map((reservations, index)=>{
                return (
                  <TouchableOpacity key={reservations.id} style={homeStyle.chambre}>
                    <View style={{backgroundColor:'#227055', paddingLeft: 10, paddingRight: 10, paddingBottom: 10,
                      paddingTop: 10, borderRadius: 10, marginLeft: 5
                    }}>
                      <Text style={{fontWeight: 'bold', fontSize: hp(2.6), color: 'white'}}>{reservations.num_chambre} </Text>
                    </View>
                    <View>
                      <Text style={{fontWeight: 'bold', fontSize: hp(1.9)}}>  {reservations.nom_cli} |nombre(s) sejour(s): {reservations.nombre_sejour} jour(s)</Text>
                      <Text style={{fontWeight: 'bold', fontSize: hp(1.8)}}>  Date de début : {reservations.debut}</Text>
                      <Text style={{fontWeight: 'bold', fontSize: hp(1.8)}}>  Date de fin : {reservations.fin}</Text>
                      <Text style={{fontWeight: 'bold'}}>  Net à payé : {reservations.total} Ar</Text>
                    </View>
                    <TouchableOpacity style={homeStyle.btn}>
                        <Text ><Ionicons name="trash-sharp" size={34} color="red"/></Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })}
            </View>
            )}
            
          </View>
        </ScrollView>
    </View>
  )
}