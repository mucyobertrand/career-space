import { useRouter } from 'expo-router'
import React, { useRef, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Swiper from 'react-native-swiper'
import { onBoarding } from '../../constants'

const Welcome = () => {

    const swiperRef = useRef<Swiper>(null)
    const [currentIndex,setCurrentIndex]=useState(0)
    const isLast = currentIndex === onBoarding.length-1;
    const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
    <Swiper 
     ref={swiperRef}
     loop={false}
     dot={isLast ? (<View style={{display:'none'}}/>): (<View style={[{backgroundColor:'white',width:32,height:4,borderRadius:5,margin:2,bottom:60}]}/>)}
     activeDot={isLast ? (<View style={{display:'none'}}/>): (<View style={[{backgroundColor:'black',width:32,height:4,borderRadius:5,margin:2,bottom:60}]}/>)}
     onIndexChanged={(index)=>setCurrentIndex(index)}
     >

      {onBoarding.map((item)=>(
            <View key={item.id} style={[styles.Swipercontainer,{backgroundColor:item.backgroundColor}]}>
              <Text style={styles.title}>{item.title}</Text>
              <Image source={item.image} alt='image' style={styles.image}/>
            </View>
      ))}
        {/* <WelcomeCard title="Welcome to Careerspace" image={require('../../assets/images/14.png')} backgroundColor='#DCC1FF'/>
        <WelcomeCard title="Welcome to Careerspace" image={require('../../assets/images/24.png')} backgroundColor='#DCC1FF'/>
        <WelcomeCard title="Welcome to Careerspace" image={require('../../assets/images/27.png')} backgroundColor='#DCC1FF'/>
        <WelcomeCard title="Welcome to Careerspace" image={require('../../assets/images/40.png')} backgroundColor='#DCC1FF'/> */}
    </Swiper>
      {!isLast ? (
        <View style={styles.footer}>
          <TouchableOpacity style={[styles.button,{backgroundColor:'transparent'}]} onPress={()=> swiperRef.current?.scrollBy(1)}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>
        ) : (
        <View style={styles.lastFooter}>
          <TouchableOpacity style={[styles.signIn]} onPress={()=> router.push('/sign-in')}>
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.signUp]} onPress={()=> router.push('/sign-up')}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
        )}
    </SafeAreaView>
  )
}

export default Welcome

const styles = StyleSheet.create({
        container:{
        flex:1,
    },
    Swipercontainer:{
        flex:1,
        position:'relative',
        padding:20,
        borderRadius:10,
        alignItems:'center',
        justifyContent:'center',
    },
    title:{
        textAlign:'center',
        fontSize:42,
        marginBottom:20,
        fontWeight:'500',
        fontFamily:'Oddval-SemiBold'
    },
    
    image:{
        width:350,
        height:350,
    },
    button:{
        borderWidth:1,
        borderColor:'black',
        paddingHorizontal:30,
        paddingVertical:10,
        borderRadius:20,
        bottom:15,
        backgroundColor:'#F5F378'
    },
    signIn:{
        borderWidth:0,
        borderColor:'black',
        paddingHorizontal:70,
        paddingVertical:12,
        borderRadius:20,
        backgroundColor:'#F5F378',
    },
    signUp:{
        borderWidth:0,
        borderColor:'black',
        paddingHorizontal:70,
        paddingVertical:12,
        borderRadius:20,
        backgroundColor:'white',
    },
    buttonText:{
        fontSize:20,
        fontWeight:'500',
        color:'black',
    },
    footer:{
      position:"absolute",
        width:'100%',
        bottom:5,
        alignItems:'center',
    },
    lastFooter:{
      position:"absolute",
      gap:12,
        width:'100%',
        bottom:50,
        alignItems:'center',
    }
    
})