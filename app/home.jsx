import { View, Text, ScrollView, Image, FlatList, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import {widthPercentageToDP as wp , heightPercentageToDP as hp} from 'react-native-responsive-screen'
import tw from 'twrnc'
import { FakeActivity } from '../constants/fakeActivity'
import { homeStyle } from '../Style/style'
import Ionicons from 'react-native-vector-icons/Ionicons'
import {LineChart, ProgressChart} from 'react-native-chart-kit'
import Activity from '../components/Activity'
import Header from './header'
import axios from 'axios'

export default function Home() {
  const [reservation , setReservation] = useState([])
  const fetch = async () =>{
    try {
        const result = await axios.get('http://192.168.1.100:3001/api/tableau');
        setReservation(result.data)
    } catch (error) {
        console.log(error)
    }
}

useEffect(() =>{
  fetch();
}, [])
  return (
    <ScrollView>

      {/* Header */}
        <Header/>
      {/* Fin header */}

      {/* Liste des activités */}

      <FlatList
        horizontal={true}
        data={FakeActivity}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        style={homeStyle.flatList}
        renderItem={({item})=>{
          return <Activity item={item} />;
        }}
      />
      <View>
      <Text style={{marginTop: 15, fontSize: hp(2), fontWeight: 'bold'}}> Réservation le plus élévé </Text> 
        {reservation.length > 0 && (
              <View> 
              {reservation.map((reservations, index)=>{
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
                  </TouchableOpacity>
                );
              })}
            </View>
            )}
        
      </View>
    
      {/* Fin liste des activités */}
    </ScrollView>
  )
}