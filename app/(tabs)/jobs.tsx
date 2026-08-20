import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { JobListings } from '../../constants';
import { router } from 'expo-router';

const Jobs = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={()=> router.push('/favorites')}>
           <Image source={require('../../assets/images/heart.png')}/>
          </TouchableOpacity>
          <Text style={styles.headerText}>Career</Text>
          <Image source={require('../../assets/images/search-white.png')}/>
        </View>

        {/* CONTAINER */}
        <View style={styles.jobContainer}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobHeaderText}>Jobs</Text>
            <Ionicons name='menu' size={30} color='white'/>
          </View>

          {JobListings.map((item)=>(
            <View key={item.id} style={[styles.jobCard,{backgroundColor:item.backgroundColor}]}>
              {/* HEADER */}
              <View style={styles.jobCardHeader}>
                {/* LEFT */}
                <View style={styles.jobCardHeaderLeft}>
                  <View style={styles.jobCardLogoContainer}>
                    <Image source={item.logo} style={styles.jobCardLogo}/>
                  </View>
                  <View>
                    <Text style={styles.jobCardTitle}>{item.title}</Text>
                    <Text style={styles.jobCardCompany}>{item.text}</Text>
                  </View>
                </View>
                {/* RIGHT */}
                <View>
                  <Text style={styles.jobCardLocation}>{item.location}</Text>
                </View>
              </View>
              {/* MIDDLE */}
              <View>
                <Text style={styles.jobCardDescription}>{item.description}</Text>
              </View>
              {/* FOOTER */}
              <View style={styles.jobCardFooter}>
                {/* LEFT */}
                <View style={styles.jobCardFooterLeft}>
                  <TouchableOpacity style={[styles.jobCardButton,{backgroundColor:item.typeBackgroundColor}]}>
                    <Text style={[styles.jobCardButtonText,{color:item.typeColor}]}>{item.type}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.jobCardButton,{backgroundColor:item.levelBackgroundColor}]}>
                    <Text style={[styles.jobCardButtonText,{color:item.levelColor}]}>{item.level}</Text>
                  </TouchableOpacity>
                </View>
                {/* RIGHT */}
                <View style={styles.jobCardFooterRight}>
                  <Image source={require('../../assets/images/heart-fill.png')}/>
                  <Image source={require('../../assets/images/arrow.png')}/>
                </View>
              </View>
            </View>
          ))}
        </View>
        <View style={{height:60}}></View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Jobs

const styles = StyleSheet.create({
  container:{
    backgroundColor:'#1A1A1A',
    flex:1,
    padding:20,
  },
  header:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginTop:10
  },
  headerText:{
    fontSize:22,
    color:'white',
    fontFamily:'Oddval-Semibold',
  },
  jobContainer:{
    marginTop:30
  },
  jobHeader:{
    display:'flex',
    flexDirection:'row',
    marginBottom:20,
    justifyContent:'space-between'
  },
  jobHeaderText:{
    fontSize:22,
    color:'white',
    fontFamily:'Oddval-Semibold'
  },
  jobCard:{
    borderRadius:15,
    padding:20,
    marginBottom:15,
    marginHorizontal:5,
  },
  jobCardHeader:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginBottom:15,
  },
  jobCardHeaderLeft:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    gap:8,
  },
  jobCardLogoContainer:{
    width:40,
    height:40,
    borderRadius:50,
    backgroundColor:'white',
    alignItems:'center',
    justifyContent:'center',
    padding:5,
  },
  jobCardLogo:{
    width:25,
    height:25,
    borderRadius:10,
  },
  jobCardTitle:{
    fontSize:16,
    fontWeight:'bold',
    color:'black',
    marginBottom:2,
  },
  jobCardCompany:{
    fontSize:14,
    color:'#434343',
  },
  jobCardLocation:{
    fontSize:12,
    fontFamily:'Oddval-Semibold',
    color:'black',
    textAlign:'right',
  },
  jobCardDescription:{
    fontSize:14,
    color:'#434343',
    fontWeight:'500',
    marginBottom:15,
    lineHeight:20,
  },
  jobCardFooter:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  jobCardFooterLeft:{
    display:'flex',
    flexDirection:'row',
    gap:10,
  },
  jobCardButton:{
    paddingHorizontal:15,
    paddingVertical:8,
    borderRadius:20,
  },
  jobCardButtonText:{
    fontSize:12,
    fontWeight:'600',
  },
  jobCardFooterRight:{
    display:'flex',
    flexDirection:'row',
    gap:15,
    alignItems:'center',
  }
})