import { StyleSheet, Text, View,Image,ImageSourcePropType,TouchableOpacity } from 'react-native'
import React from 'react'

type CardProps={
    title:string,
    backgroundColor:string,
    image:ImageSourcePropType
}

const WelcomeCard = ({title,image,backgroundColor}:CardProps) => {
  return (
    <View style={[styles.container,{backgroundColor:backgroundColor}]}>
      <Text style={styles.title}>{title}</Text>
      <Image source={image} alt='image' style={styles.image}/>
          <View style={styles.footer}>
            <TouchableOpacity style={[styles.button,{backgroundColor:'transparent'}]}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          </View>
    </View>
  )
}

export default WelcomeCard

const styles = StyleSheet.create({
    container:{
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
        fontWeight:'500'
    },
    
    image:{
        width:400,
        height:400,
    },
    button:{
        borderWidth:1,
        borderColor:'black',
        paddingHorizontal:35,
        paddingVertical:12,
        borderRadius:20,
    },
    buttonText:{
        fontSize:20,
        fontWeight:'500',
        color:'black',
    },
    footer:{
        width:'100%',
        alignItems:'center',
    }
})