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

export default function Client() {
    const [client , setClient] = useState([])
    const fetch = async () =>{
        try {
            const result = await axios.get('http://192.168.1.100:3001/api/selectClient');
            setClient(result.data)
        } catch (error) {
            console.log(error)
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
    
            <Text style={{marginTop: 15, fontSize: hp(2), fontWeight: 'bold'}}> Tous les clients </Text>
            {client.length > 0 && (
              <View> 
              {client.map((clients, index)=>{
                return (
                  <TouchableOpacity key={clients.id} style={homeStyle.chambre}>
                    <Text style={{fontWeight: 'bold', fontSize: hp(1.6)}}>{clients.email} | </Text>
                    <Text style={{fontWeight: 'bold'}}>{clients.tel}</Text>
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