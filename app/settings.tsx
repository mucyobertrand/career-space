import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View,TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings } from '../constants';

const settings = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* HEADER */}
        <View style={styles.header}>
            <TouchableOpacity onPress={()=> router.back()}>
          <Image source={require('../assets/images/arrow-left.png')}/>
          </TouchableOpacity>
          <Text style={styles.headerText}>My Profile</Text>
          <TouchableOpacity onPress={()=> router.push('/notifications')}>
            <Image source={require('../assets/images/notification.png')}/>
          </TouchableOpacity>
          
        </View>
        {/* PROFILE */}
        <View style={styles.profile}>
          <View style={styles.profileImage}>
          <Image source={require('../assets/images/profile.png')} style={{width:135,height:135}}/>
          </View>
          <Text style={styles.profileText}>Mucyo Bertrand</Text>
        </View>
        <View style={styles.categoriesContainer}>
          {Settings.map((item)=>(
            <View key={item.id} style={styles.categoriesItem}>
              <Text style={styles.categoriesTitle}>{item.title}</Text>
              <Image source={require('../assets/images/arrow-right.png')}/>
            </View>
          ))}
        </View>
          {/* <AnalyticsChart /> */}
        <View style={{height:60}}></View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default settings

const styles = StyleSheet.create({
  container:{
    backgroundColor:'#1A1A1A',
    flex:1,
  },
  header:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    marginHorizontal:20,
    marginTop:20,
    marginBottom:30,
  },
  headerText:{
    fontSize:20,
    color:'white',
    fontFamily:'Oddval-Semibold',
  },
  profile:{
    alignItems:'center',
    justifyContent:'center',
    marginHorizontal:20,
    marginBottom:30,
  },
  profileText:{
    fontSize:24,
    color:'#DCC1FF',
    fontFamily:'Oddval-Semibold',
    marginTop:10,
  },
  profileImage:{
    width:155,
    height:155,
    borderRadius:75,
    borderColor:'#D2FF1F',
    borderWidth:5,
    alignItems:'center',
    justifyContent:'center',
    padding:1
  },
  tabsContainer:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    marginHorizontal:30,
    marginBottom:30,
    borderWidth:2,
    borderColor:'white',
    borderRadius:40,
    paddingHorizontal:6,
    paddingVertical:5,
  },
  tabs:{
    alignItems:'center',
    justifyContent:'center',
    padding:8
  },
  tabsText:{
    fontSize:14,
    color:'white',
    fontFamily:'Oddval-Semibold',
  },
  content:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    marginHorizontal:20,
    marginBottom:20,
    borderWidth:2,
    borderColor:'white',
    borderRadius:30,
    padding:20,
  },
  contentMiddle:{
    display:'flex',
    flexDirection:'column',
    gap:8,
    marginTop:6
  },
  contentMiddleText:{
    color:'white',
    fontSize:14,
    fontFamily:'Oddval-Semibold',
  },
  contentMiddleViews:{
    color:'#B9B9B9',
    fontSize:12,
    fontFamily:'Oddval-Semibold',
  },
  contentRight:{
    display:'flex',
    flexDirection:'row',
    gap:10,
  },
  contentLeftContainer:{
    display:'flex',
    flexDirection:'row',
    gap:14,
  },
  contentLeft:{
    backgroundColor:'#D2FF1F',
    alignItems:'center',
    justifyContent:'center',
    padding:20,
    borderRadius:10,
  },
  contentImage:{
    width:40,
    height:40,
    borderRadius:50,
    backgroundColor:'white',
    alignItems:'center',
    justifyContent:'center',
  },
  chartImage:{
    borderRadius:12,
    marginHorizontal:3,
    marginBottom:20,
    resizeMode:'contain',
  },
  categoriesContainer:{
    display:'flex',
    flexDirection:'column',
    gap:10,
    paddingVertical:10,
    paddingHorizontal:10,
  },
  categoriesItem:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    gap:10,
    justifyContent:'space-between',
  },
    categoriesTitle:{
    marginTop:10,
    marginHorizontal:20,
    fontSize:18,
    color:'white',
    fontFamily:'Oddval-Semibold'
  },
})