import { Link } from 'expo-router'
import React from 'react'
import { Image, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import MiniCalendar from '../../components/MiniCalendar'
import { Tasks } from '../../constants'

const calendar = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="black" />
      <ScrollView>
      <MiniCalendar />
      <View style={styles.contentHeader}>
        <Text style={styles.contenTitle}>Items and tasks</Text>
        <View style={styles.contentHeaderRight}>
          <Text style={[styles.contentHeaderRightText,{textDecorationLine:'underline'}]}>All</Text>
          <Text style={styles.contentHeaderRightText}>Unread</Text>
        </View>
      </View>
      <View style={styles.cardsContainer}>
        {Tasks.map((item)=>(
          <Link href={`../details/${item.title}`} key={item.id}>
            <View style={[styles.card,{backgroundColor:item.backgroundColor}]}>
              {/* HEADER */}
              <View style={styles.cardHeader}>
                {/* LEFT */}
                <View style={styles.cardHeaderLeft}>
                  <Text style={styles.cardHeaderLeftText}>{item.title}</Text>
                  <Text style={styles.cardHeaderLeftTime}>{item.time}</Text>
                </View>
                {/* RIGHT */}
                <View>
                  <Text style={styles.cardHeaderRightText}>{item.tasks} Tasks</Text>
                </View>
              </View>
              {/* IMAGE */}
              <View style={styles.cardImageContainer}>
              <Image source={item.image} style={styles.cardImage}/>
              <Image source={item.subImage} style={styles.cardSubImage}/>
              </View>
              {/* FOOTER */}
              <View style={styles.cardFooter}>
                <View style={styles.cardFooterLeft}>
                  <Image source={require('../../assets/images/tv.png')}/>
                  <Text>Online</Text>
                </View>
                <View style={styles.cardFooterRight}>
                  <Image source={require('../../assets/images/arrow.png')}/>
                </View>
              </View>
            </View>
            </Link>
        ))}
      </View>
      <View style={{height:80}}></View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default calendar

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A1A1A',
    flex: 1,
  },
  title: {
    fontSize: 24,
    color: '#D2FF1F',
    fontFamily: 'Oddval-Semibold',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  contentHeader:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    marginHorizontal:20,
    marginTop:20,
  },
  contenTitle:{
    fontSize:20,
    color:'white',
    fontFamily:'Oddval-Semibold',
  },
  contentHeaderRight:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    gap:10,
  },
  contentHeaderRightText:{
    fontSize:14,
    color:'white',
    fontWeight:'600',
  },
  cardsContainer:{
    display:'flex',
    flexDirection:'column',
    gap:20,
    marginHorizontal:20,
    marginTop:20,
  },
  card:{
    position:'relative',
    paddingHorizontal:20,
    paddingVertical:15,
    borderRadius:10,
    height:180,
    width:350
  },
  cardHeader:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
  },
  cardHeaderLeft:{
    display:'flex',
    flexDirection:'column',
    gap:2,
  },
  cardHeaderLeftText:{
    fontSize:18,
    fontFamily:'Oddval-Semibold',
  },
  cardHeaderLeftTime:{
    fontSize:14,
  },
  cardHeaderRightText:{
    fontSize:14,
    color:'black',
    textDecorationLine:'underline',
    fontWeight:'500',
  },
  cardFooter:{
    position:'absolute',
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    bottom:15,
    left:20,
    right:20
  },
    cardFooterRight:{
      position:'absolute',
      zIndex:1,
      right:10
    },
  cardFooterLeft:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    gap:10,
  },
  cardImageContainer:{
    position:'relative',
    zIndex:-1,
    bottom:-117,
    right:-20
  },
    cardImage:{
    position:'absolute',
    right:2,
    bottom:0,
    width:174,
    height:128,
    borderRadius:10,
    zIndex:0,
  },
  cardSubImage:{
    position:'absolute',
    objectFit:'fill',
    right:8,
    bottom:0,
    width:149,
    height:115,
    borderRadius:10,
    zIndex:1,
  }
})