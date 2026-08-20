import { Ionicons } from '@expo/vector-icons'
import { router, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Details = () => {
  const { title } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container}>
        <ScrollView>
            {/* HEADER */}
            <View style={styles.header}>
              <TouchableOpacity onPress={()=> router.back()}>
                <Image source={require('../../assets/images/arrow-left.png')}/>
              </TouchableOpacity>
              <Text style={styles.headerText}>My Learning</Text>
              <Image />
            </View>

            <Text style={styles.detailsTitle}>{title}</Text>
            <View style={styles.detailsContainer}>
                <Image source={require('../../assets/images/video.png')} style={{ width:310,marginBottom:10}}/>
                <View style={styles.description}>
                    <Text style={styles.descriptionText}>
                        Explore strategies, tools, and platforms to excel in today&apos;s digital landscape. From SEO and social media to email camaigns and analytics, gain practical skills for success. Perfect for beginners and experienced marketers alike. Enroll now and unleash your digital marketing potential. Watch video and doing homework!
                    </Text>
                </View>
            </View>
            <View style={styles.bottomContainer}>
              <View style={styles.bottomLeft}>
                <Text style={styles.homeWorkText}>Home work</Text>
                <Ionicons name="chevron-forward" size={16} color="#9C9C9C" />
              </View>
                <View style={styles.bottomIcons}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="heart-outline" size={24} color="#9C9C9C" />
                    </View>
                    <View style={styles.iconContainer}>
                        <Ionicons name="download-outline" size={24} color="#9C9C9C" />
                    </View>
                </View>
            </View>
        </ScrollView>
    </SafeAreaView>
  )
}

export default Details

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#1A1A1A',
        padding:20,
    },
    header:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginTop:10,
    marginBottom:20,
  },
  headerText:{
    fontSize:22,
    color:'white',
    fontFamily:'Oddval-Semibold',
  },
  detailsContainer:{
    backgroundColor:'#262626',
    borderRadius:15,
    paddingHorizontal:20,
    paddingVertical:20
  },
  detailsTitle:{
    fontSize:20,
    fontFamily:'Oddval-Semibold',
    color:'white',
    marginBottom:15,
  },
  videoPlayer:{
    width:'80%',
    height:180,
    borderRadius:10,
    marginBottom:15,
  },
  description:{
    marginBottom:20,
  },
  descriptionText:{
    fontSize:14,
    color:'#9C9C9C',
    lineHeight:22,
  },
  bottomContainer:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    borderRadius:15,
    padding:20,
    marginTop:20,
  },
  bottomLeft:{
    display:'flex',
    flexDirection:'row',
    gap:10,
    justifyContent:'center',
    alignItems:'center'
  },
  homeWorkText:{
    fontSize:12,
    textDecorationLine:'underline',
    color:'white',
    fontFamily:'Oddval-Semibold',
  },
  bottomIcons:{
    display:'flex',
    flexDirection:'row',
    gap:20,
  },
  iconContainer:{
    width:40,
    height:40,
    borderRadius:20,
    backgroundColor:'#262626',
    alignItems:'center',
    justifyContent:'center',
  },
})