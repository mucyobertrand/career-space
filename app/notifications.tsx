import { StyleSheet, Text, View , Image , ScrollView,TouchableOpacity} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Notifications } from '../constants'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const notifications = () => {
  return (
    <SafeAreaView style={styles.container}>
        <ScrollView>
        {/* HEADER */}
        <View style={styles.header}>
            <TouchableOpacity onPress={()=> router.back()}>
            <Image source={require('../assets/images/arrow-left.png')}/>
            </TouchableOpacity>
            <Text style={styles.headerText}>Notifications</Text>
            <Image source={require('../assets/images/delete2.png')}/>
        </View>

        {/* NOTIFICATIONS */}

        <View style={styles.notificationContainer}>
            {Notifications.map((item)=>(
                <View key={item.id} style={styles.notificationCard}>
                    <Text style={styles.notificationText}>{item.notifications}</Text>
                    <Ionicons name='close' size={20} color='white'/>
                </View>
            ))}
        </View>
        </ScrollView>
    </SafeAreaView>
  )
}

export default notifications

const styles = StyleSheet.create({
    container:{
        backgroundColor:'#1A1A1A',
        flex:1,
    },
    header:{
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        padding:20,
        marginBottom:10,
    },
    headerText:{
        color:'white',
        fontSize:20,
        fontFamily:'Oddval-Semibold'
    },
    notificationContainer:{
        paddingHorizontal:20
    },
    notificationCard:{
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        gap:10,
        backgroundColor:'#2C2C2C',
        padding:15,
        borderRadius:10,
        marginBottom:10
    },
    notificationText:{
        color:'white',
        fontFamily:'Oddval-Semibold',
        fontSize:12
    }


})