import { View, Text, Image } from 'react-native'
import React from 'react'
import tw from 'twrnc'
import {widthPercentageToDP as wp , heightPercentageToDP as hp} from 'react-native-responsive-screen'

export default function Header() {
  return (
    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal:15, paddingVertical: 11, backgroundColor: '#2E7D85'}}>
        <Text style={{color: 'white', fontWeight: 'bold', fontStyle: 'italic', fontSize: 15}}>Niaina Daniel</Text>
        <Image source={require('../assets/images/niaina.jpg')} style={[tw`rounded-full`,{width: wp(10), height: hp(5)}]}/>
      </View>
  )
}