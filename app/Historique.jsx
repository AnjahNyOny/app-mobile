import { View, Text, ScrollView, TextInput, TouchableOpacity, Button } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from './header'
import tw, { style } from 'twrnc'
import Ionicons from 'react-native-vector-icons/Ionicons'
import {widthPercentageToDP as wp , heightPercentageToDP as hp} from 'react-native-responsive-screen'
import { homeStyle } from '../Style/style'
import { useRouter} from 'expo-router'
import { useNavigation, useRoute } from '@react-navigation/native'
import axios from 'axios'

export default function Historique() {
    const [reservation , setReservation] = useState([])
    const route = useRoute()
    const {chambres} = route.params || {};
    const numChambre = chambres?.numero ;
    const num_Chambre = numChambre ;

    const fetch = async () =>{
      try {
        const resp = await axios.get('http://192.168.1.100:3001/api/detail/'+num_Chambre);
        setReservation(resp.data)
        console.log(resp.data)
      } catch (error) {
        console.log(error);
      }
    }
    
    useEffect(() =>{
      fetch();
    }, [])
  return (
    <View>
        <ScrollView>
          <Header/>
    
          <View>
            <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
              <TextInput style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]}
                placeholder='Recherche'
              />
              <View style={tw`bg-white rounded-full p-3`}>
                  <Ionicons name="search" size={25} color="#2E7D85"/>
              </View>
            </View>
    
            <Text style={{marginTop: 15, fontSize: hp(2), fontWeight: 'bold'}}> Historique du chambre numéro : {num_Chambre}  </Text>
            {reservation.length > 0 && (
              <View> 
              {reservation.map((reservations, index)=>{
                return (
                  <TouchableOpacity key={reservations.id} style={homeStyle.chambre}>
                    <View style={{backgroundColor:'#227015', paddingLeft: 10, paddingRight: 10, paddingBottom: 10,
                      paddingTop: 10, borderRadius: 10, marginLeft: 5
                    }}>
                      {/* <Text style={{fontWeight: 'bold', fontSize: hp(2.6), color: 'white'}}>{reservations.nom_cli} </Text> */}
                    </View>
                    <View>
                      <Text style={{fontWeight: 'bold', fontSize: hp(1.9)}}>  {reservations.nom_cli} |nombre(s) sejour(s): {reservations.nombre_sejour} jour(s)</Text>
                      <Text style={{fontWeight: 'bold', fontSize: hp(1.8)}}>  Date de début : {reservations.debut}</Text>
                      <Text style={{fontWeight: 'bold', fontSize: hp(1.8)}}>  Date de fin : {reservations.fin}</Text>
                      <Text style={{fontWeight: 'bold'}}>  Net à payé : {reservations.total} Ar</Text>
                    </View>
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