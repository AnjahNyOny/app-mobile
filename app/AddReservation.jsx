    import {View, Text, SafeAreaView, TextInput, TouchableOpacity, Pressable, Platform } from 'react-native'
    import React, { useEffect, useState } from 'react'
    import tw, { style } from 'twrnc'
    import Ionicons from 'react-native-vector-icons/Ionicons'
    import {widthPercentageToDP as wp , heightPercentageToDP as hp} from 'react-native-responsive-screen'
    import { homeStyle } from '../Style/style'
    import axios, { formToJSON } from 'axios'
    import {  useRouter } from 'expo-router'
    import { useNavigation, useRoute } from '@react-navigation/native'
    import Header from './header'
    import DateTimePicker from '@react-native-community/datetimepicker'
    import Toast from 'react-native-toast-message'

    export default function AddReservation() {
        const [date, setDate] = useState(new Date());
        const [dateSortie, setDatesortie] = useState(new Date());
        const [debut, setDebut] = useState("");
        const [fin, setFin] = useState("");
        const oneDay = 24 * 60 * 60 * 1000;
        const nombreJour = Math.floor((dateSortie - date) / oneDay)
        const sejour = nombreJour;
        const [showPicker, setShowPicker] = useState(false);
        const [showPickerFin, setShowPickerFin] = useState(false);
        const route = useRoute()
        const navigation = useNavigation()
        const [nom , setNom] = useState("")
        const [num, setNum]  = useState("")
        const [pers , setPers] = useState("")
        const [email , setEmail] = useState("")
        const [tel, setTel] = useState("")
        const [verif, setVerif] = useState([])
        const toggleDatePucker = () =>{
            setShowPicker(!showPicker);
        }

        const toggleDatePickerFin = () =>{
            setShowPickerFin(!showPickerFin);
        }

        const onChange = ({type}, selectedDate)=>{
            if(type == "set"){
                const currentDate = selectedDate;
                setDate(currentDate);

                if(Platform.OS === "android"){
                    toggleDatePucker();
                    setDebut(currentDate.toDateString());
                }
            }else{
                toggleDatePucker();
            }
        }
        const onChangeFin = ({type}, selectedDate)=>{
            if(type == "set"){
                const dateFin = selectedDate;
                setDatesortie(dateFin);

                if(Platform.OS === "android"){
                    toggleDatePickerFin();
                    setFin(dateFin.toDateString());
                }
            }else{
                toggleDatePickerFin();
            }
        }

        const {chambres} = route.params || {};
        const numChambre = chambres?.numero ;
        const num_Chambre = numChambre;
        const prix = chambres?.loyer;
        const loyer = prix;
        const montant = loyer * nombreJour;
        useEffect(() => {
            if (!chambres) {
            console.log("Les paramètres de la chambre ne sont pas définis !");
            } else {
            console.log("Les paramètres de la chambre : ", chambres);
            
            }
            console.log(num_Chambre)
        }, [chambres]);
        const onChangeDate = (newDate) => {
            setDate(newDate);
        };


        const add = async () =>{
                const subject = 'Confirmation de réservation';
                const text = `Votre réservation de chambre N°${num_Chambre} est bien faite. Votre séjour est de ${nombreJour} jour(s), alors vous devez payé ${montant} Ariary`;
                try {
                    await axios.post('http://192.168.1.100:3001/api/reservation',JSON.stringify({
                            num_Chambre,
                            nom,
                            date,
                            dateSortie,
                            nombreJour,
                            pers,
                            montant
                        })).then((response) =>{
                            Toast.show({
                                type:'success',
                                text1:'Succée',
                                text2:'Réservation avec succée',
                                text1Style:'12', 
                                visibilityTime:10000
                            }, 1000)
                            console.log(response.data)
                            axios.post('http://192.168.1.100:3001/api/client',JSON.stringify({
                                nom,
                                email,
                                tel
                            })).then((resp) =>{
                                console.log(resp.data)
                                axios.post('http://192.168.1.100:3001/send-email', {
                                    to: email,
                                    subject: subject,
                                    text: text,
                                }).then(emailResponse =>{
                                    console.log(emailResponse.data);
                                }).catch(emailError => {
                                    console.error('Erreur lors de l\'envoi de l\'email:', emailError);
                                });
                                setNom("")
                                setEmail("")
                                setTel("")
                                setPers("")
                            })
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

    return (
        <View>
        <Header/>
        <Toast/>
        <SafeAreaView>
            <Text style={homeStyle.ajoutTitle}>Réservez la chambre numero {chambres?.numero}:</Text>

            <View>
            <View>
                
                <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                    <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                        <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="person" size={20} color="white" style={{paddingRight: 10}}/> </Text>
                    </View>
                    <TextInput value={nom} placeholder='Nom du client'  style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setNom(text)}} name="nom"/>
                </View>

                <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                    <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                        <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="mail" size={20} color="white" style={{paddingRight: 10}}/> </Text>
                    </View>
                    <TextInput value={email} placeholder='Adresse email'  style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setEmail(text)}} name="email" />
                </View>

                <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                    <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                        <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="call" size={20} color="white" style={{paddingRight: 10}}/> </Text>
                    </View>
                    <TextInput value={tel} placeholder='Numéro téléphone'  style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setTel(text)}} name="tel" />
                </View>

                <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                    <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                        <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="calendar-sharp" size={20} color="white" style={{paddingRight: 10}}/></Text>
                    </View>
                    {showPicker && (
                        <DateTimePicker
                        mode='date'
                        display='spinner'
                        value={date}
                        onChange={onChange}
                    />
                    )}
                    {!showPicker && (
                        <Pressable onPress={toggleDatePucker} style={tw`w-full`}>
                            <TextInput value={debut} editable={false} placeholder='Date de début' style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider w-full`,{fontSize: hp(1.7), fontWeight: 'bold', color:'black'}]} onChangeText={(text) => {setSejour(text)}} name="sejour"/>
                        </Pressable>
                    )}

                    
                </View>

                <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                    <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                        <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="calendar-sharp" size={20} color="white" style={{paddingRight: 10}}/></Text>
                    </View>
                    {showPickerFin && (
                        <DateTimePicker
                        mode='date'
                        display='spinner'
                        value={dateSortie}
                        locale='fr'
                        onChange={onChangeFin}
                    />
                    )}
                    {!showPickerFin && (
                        <Pressable onPress={toggleDatePickerFin} style={tw`w-full`}>
                            <TextInput value={fin} editable={false} placeholder='Date du fin' style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider w-full`,{fontSize: hp(1.7), fontWeight: 'bold', color:'black'}]} onChangeText={(text) => {setSejour(text)}} name="sejour"/>
                        </Pressable>
                    )}

                    
                </View>

                <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-5`}>
                    <View style={[tw` rounded-full p-3`, {backgroundColor: '#2C6357'}]}>
                        <Text style={{fontSize: 15, fontWeight: 'bold', color: '#E8E8E8'}}><Ionicons name="people" size={20} color="white" style={{paddingRight: 10}}/> </Text>
                    </View>
                    <TextInput value={pers} placeholder='Nombre de personne'  style={[tw`flex-1 text-base mb-1 pl-3 tracking-wider`,{fontSize: hp(1.7), fontWeight: 'bold'}]} onChangeText={(text) => {setPers(text)}} name="pers"/>
                </View>

            </View>
            <TouchableOpacity onPress={add}  style={{width: 'auto' , backgroundColor: '#2C6357', padding: 10, marginHorizontal: 20, marginVertical: 20, borderRadius: 40}}>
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