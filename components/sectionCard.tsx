import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
type CardProps={
    id:string;
    title:string,
    image:ImageSourcePropType,
    price:string,
    duration:string,
    rating:string,
    students:string,
    backgroundColor:string,
    subtitle?:string
}

const SectionCard = ({id,title,image,price,duration,rating,students,backgroundColor,subtitle}:CardProps) => {
  return (
    <View style={[styles.container,{backgroundColor:backgroundColor}]}>
    {/* HEADER */}
      <View style={styles.header}>
        {/* LEFT */}
        <View style={styles.headerLeft}>
            <Text style={styles.headerText} numberOfLines={2}>{title}</Text>
        </View>
        {/* RIGHT */}
        <View>
            <Image source={require('../assets/images/red-heart.png')}/>
        </View>
      </View>

      {/* MIDDLE */}
      <View style={styles.middle}>
        <Text style={styles.middleText}>{price}</Text>
        <Image source={image} style={styles.middleImage}/>
      </View>

      {/* BADGE */}

      <View style={styles.badge}>
        <View style={styles.badgeItem}>
            <Ionicons name="star-outline" size={14} color={backgroundColor} style={{marginBottom:4}}/>
            <Text style={[styles.badgeText,{color:backgroundColor}]}>{rating}</Text>
        </View>
        <View style={styles.badgeItem}>
            <Text style={[styles.badgeText,{color:backgroundColor}]}>{duration}</Text>
        </View>
        <View style={styles.badgeItem}>
            <Text style={[styles.badgeText,{color:backgroundColor}]}>{students} People</Text>
        </View>
      </View>
    </View>
  )
}

export default SectionCard

const styles = StyleSheet.create({
  container:{
    width:300,
    borderRadius:10,
    padding:20,
    marginLeft:20,
  },
  header:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  headerLeft:{
    width:130,
  },

  headerText:{
    fontSize:18,
    color:'black',
    fontFamily:'Oddval-Semibold',
    lineHeight:22,
    height:44
  },
  middle:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    padding:10
  },
  middleText:{
    fontFamily:'Oddval-Semibold',
    fontSize:18,
    color:'black',
    
  },
  middleImage:{
    position:'absolute',
    width:155,
    right:2,
    height:155,
    borderRadius:10,
    zIndex:0
  },
  badge:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginTop:20,
  },
  badgeItem:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    gap:5,
    backgroundColor:'#1A1A1A',
    paddingHorizontal:10,
    paddingVertical:5,
    borderRadius:20,
  },
  badgeText:{
    fontFamily:'Oddval-Semibold'
  }
})