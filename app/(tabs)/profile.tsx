import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, View,TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');

const Tabs=[{title:'Statistics'},{title:'Portfolio'},{title:'Reviews'}];
const profile = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={()=>router.push('/settings')}>
            <Image source={require('../../assets/images/settings.png')}/>
          </TouchableOpacity>
          
          <Text style={styles.headerText}>My Profile</Text>
          <TouchableOpacity onPress={()=> router.push('/notifications')}>
            <Image source={require('../../assets/images/notification.png')}/>
          </TouchableOpacity>
          
        </View>
        {/* PROFILE */}
        <TouchableOpacity onPress={()=> router.push('/settings')}>
        <View style={styles.profile}>
          <View style={styles.profileImage}>
          <Image source={require('../../assets/images/profile.png')} style={{width:135,height:135}}/>
          </View>
          <Text style={styles.profileText}>Mucyo Bertrand</Text>
        </View>
        </TouchableOpacity>
        {/* TABS */}
        <View style={styles.tabsContainer}>
          {Tabs.map((item, index)=>(
            <View key={item.title} style={index === 0 ? [styles.tabs, {backgroundColor: '#D2FF1F',padding:7,borderRadius:20}] : styles.tabs}>
              <Text style={index === 0 ? [styles.tabsText, {color: 'black'}] : styles.tabsText}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* CONTENT */}
        <View style={styles.content}>

          <View style={styles.contentLeftContainer}>
            <View style={styles.contentLeft}>
              <Image source={require('../../assets/images/2.png')}/>
            </View>
            <View style={styles.contentMiddle}>
              <Text style={styles.contentMiddleText}>CV_Bertrand.pdf</Text>
              <Text style={styles.contentMiddleViews}>Views 77</Text>
            </View>
          </View>
          {/* RIGHT */}
          <View style={styles.contentRight}>
            <View style={styles.contentImage}>
              <Image source={require('../../assets/images/download.png')}/>
            </View>
            <View style={styles.contentImage}>
              <Image source={require('../../assets/images/Share.png')}/>
            </View>
          </View>
          </View>
          <Image 
            source={require('../../assets/images/chart.png')} 
            style={[
              styles.chartImage,
              {
                width: screenWidth,
                height: screenWidth * 0.9,
              }
            ]}
          />
          {/* <AnalyticsChart /> */}
        <View style={{height:60}}></View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default profile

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
    marginHorizontal:24,
    marginBottom:20,
    borderWidth:2,
    borderColor:'white',
    borderRadius:40,
    padding:20,
    width:340
  },
  contentMiddle:{
    display:'flex',
    flexDirection:'column',
    gap:5,
    marginTop:8
  },
  contentMiddleText:{
    color:'white',
    fontSize:14,
    fontFamily:'Oddval-Semibold',
  },
  contentMiddleViews:{
    color:'#B9B9B9',
    fontSize:11,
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
  }
})