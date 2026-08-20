import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const BadgeCard = ({title,backgroundColor}: {title: string,backgroundColor?:string}) => {
  return (
    <View style={[styles.container,{backgroundColor:backgroundColor?backgroundColor:'transparent'}]}>
      {backgroundColor ? <Text style={[styles.title,{color:'black'}]}>{title}</Text>:<Text style={[styles.title,{color:'#6c6c6c'}]}>{title}</Text>}
    </View>
  )
}

export default BadgeCard

const styles = StyleSheet.create({
    container:{
        borderRadius:20,
        paddingHorizontal:25,
        paddingVertical:6,
        borderWidth:1,
        borderColor:'#6c6c6c'
    },
    title:{
        fontSize:12,
        color:'#6c6c6c',
        fontWeight:'400',
        fontFamily:'Oddval-Semibold'
    }
})