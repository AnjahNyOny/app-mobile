import { StyleSheet } from "react-native";
import { chambre } from "../constants/fakeChambre";

export const homeStyle = StyleSheet.create({
    flatList:{
        paddingHorizontal: 15,
        paddingVertical: 15,

    },
    flatListItem:{
        flexDirection:'column',
        paddingHorizontal: 15,
        backgroundColor: '#416A7E',
        paddingVertical: 15,
        marginRight: 15,
        borderRadius: 15,
        elevation: 1
    },
    flatListItemText:{
        color: 'white',
        fontWeight: 'bold',
        marginBottom: 10,
        fontSize: 16
    },
    subText:{
        color: '#BFC2C4',
        fontSize: 18,
        fontWeight: 'bold',
    },
    chambre:{
        flex: 1,
        flexDirection:'row',
        backgroundColor: '#869C91',
        alignItems: 'center',
        elevation: 5,
        paddingHorizontal: 0,
        paddingVertical: 15,
        marginBottom: 10,
        marginTop: 5,
        marginHorizontal: 5,
        borderRadius: 10,
    },
    btn:{
        padding: 0,
        position: "absolute",
        borderRadius: 15,
        right: 2
    },
    btn1:{
        padding: 0,
        position: "absolute",
        borderRadius: 15,
        right: 38
    },
    addBtn:{
        position: 'absolute',
        bottom: 30,
        right: 25,
        zIndex: 10,
        backgroundColor: "white",
        borderRadius: 92,
    },
    ajoutTitle:{
        fontWeight: 'bold',
        fontSize: 20,
        textAlign: 'center',
        marginTop: 10,

    }
})