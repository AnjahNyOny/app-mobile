import { View, Text, SafeAreaView, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import tw, { style } from 'twrnc'
import Ionicons from 'react-native-vector-icons/Ionicons'
import {widthPercentageToDP as wp , heightPercentageToDP as hp} from 'react-native-responsive-screen'
import { chambre } from '../constants/fakeChambre'
import { homeStyle } from '../Style/style'
import Header from './header'
import axios from 'axios'
import { useNavigation, useRouter } from 'expo-router'
import Toast from 'react-native-toast-message'


export default function Addchambre() {
    const router = useRouter();
    const navigation = useNavigation();
    const [chambre, setChambre]= useState([])
    const [num , setNum] = useState("")
    const [etage , setEtage] = useState("")
    const [detail , setDetail] = useState("")
    const [loyer , setLoyer] = useState("")


    const app = async () =>{
        console.log(num)
        try {
            await axios.post('http://192.168.1.100:3001/api/Insert',JSON.stringify({
                num,
                etage,
                detail,
                loyer
            })    
            ).then((response) =>{
                console.log(response.data)
                fetch()
                Toast.show({
                    type:'success',
                    text1:'Succée',
                    text2:'Ajout avec succée',
                    text1Style:'12', 
                    visibilityTime:10000
                }, 1000)
            })
        } catch (error) {
            if(error.response){
                console.log(error.response.data);
                console.log(error.response.status);
            }else if(error.request){
                console.log(error.request)
            }
        }
        
    }
    useEffect(() =>{
        setTimeout(()=>{
            Toast.show({
                type:'info',
                text1:'Wlecome',
                text2:'Bonjour',
                visibilityTime:10000
            }, 2000)
        })   
    }, [])

    const fetch = async () =>{
        try {
            const result = await axios.get("http://192.168.43.71:3001/api/selectChambres");
            setChambre(result.data)
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <View>
      <Header/>
        <Toast/>

      <SafeAreaView>
        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <Text style={homeStyle.ajoutTitle}>Ajout nouvelle chambre</Text>
        </View>
        <View>
        <View>
            <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                    <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="pricetags" size={25} color="white" style={{paddingRight: 10}}/> </Text>
                </View>
                <TextInput placeholder='Numéro de chambre' value={num} style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setNum(text)}} name="num"/>
            </View>
            <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                    <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="podium" size={25} color="white" style={{paddingRight: 10}}/> </Text>
                </View>
                <TextInput placeholder='Etage de chambre' value={etage} style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setEtage(text)}} name="etage" />
            </View>
            <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                    <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="clipboard" size={25} color="white" style={{paddingRight: 10}}/> </Text>
                </View>
                <TextInput placeholder='Détail de chambre' value={detail} style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setDetail(text)}} name="detail"/>
            </View>
            <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                    <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="cash" size={25} color="white" style={{paddingRight: 10}}/> </Text>
                </View>
                <TextInput placeholder='Loyer par nuit' value={loyer} style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setLoyer(text)}} name="detail"/>
            </View>
        </View>
        <TouchableOpacity onPress={app} style={{width: 'auto', backgroundColor: '#2C6357', padding: 10, marginHorizontal: 20, marginVertical: 20, borderRadius: 40}}>
            <View style={{alignItems: 'center', flexDirection: 'row', justifyContent: 'center'}}>
                <Ionicons name="add-circle" size={34} color="white" style={{paddingRight: 10}}/>
                <Text style={{fontWeight: 'bold', fontSize: 25, color: 'white', textAlign: 'center'}}>Ajouter</Text>
            </View>
        </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  )
}