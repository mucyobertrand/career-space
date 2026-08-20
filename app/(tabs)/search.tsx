import { StyleSheet, Text, View,Image ,ScrollView} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import BadgeCard from '../../components/BadgeCard'
import { Categories } from '../../constants'
const search = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
      <View style={styles.searchBar}>
        <Image source={require('../../assets/images/search.png')} style={{width:25,height:25}}/>
        <Image source={require('../../assets/images/hamburger-menu.png')} style={{width:27,height:27}}/>
      </View>
      {/* Popular Search */}
      <View>
        <Text style={styles.popularSearchText}>Popular Search</Text>
        <View style={styles.badgesContainer}>
        <BadgeCard title="UX/UI" backgroundColor="#D2FF1F"/>
        <BadgeCard title="Python"/>
        <BadgeCard title="Marketing"/>
        <BadgeCard title="Coding"/>
        <BadgeCard title="Game dev"/>
        <BadgeCard title="Java"/>
      </View>
      </View>

      {/* CATEGORIES */}

      <View>
        <Text style={styles.categoriesText}>Categories</Text>
        <View style={styles.categoriesContainer}>
          {Categories.map((item)=>(
            <View key={item.id} style={styles.categoriesItem}>
              <Text style={styles.categoriesTitle}>{item.title}</Text>
              <Image source={require('../../assets/images/arrow-right.png')}/>
            </View>
          ))}
          <View style={styles.seeAllContainer}>
            <Text style={styles.seeAllText}>See All</Text>
            <Image source={require('../../assets/images/arrow-right-green.png')}/>
          </View>
        </View>
      </View>
      <View style={{height:60}}></View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default search

const styles = StyleSheet.create({
  container:{
    backgroundColor:'#1A1A1A',
    flex:1,
  },
  searchBar:{
    borderWidth:2,
    borderColor:'#6c6c6c',
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingHorizontal:15,
    paddingVertical:12,
    borderRadius:30,
    marginTop:30,
    marginHorizontal:20,
  },

  popularSearchText:{
    marginTop:30,
    marginHorizontal:20,
    fontSize:18,
    color:'#D2FF1F',
    fontFamily:'Oddval-Semibold'
  },
  categoriesText:{
    marginTop:10,
    marginHorizontal:20,
    fontSize:18,
    color:'#D2FF1F',
    fontFamily:'Oddval-Semibold'
  },
  badgesContainer:{
    display:'flex',
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'flex-start',
    gap:10,
    padding:20,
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
  seeAllContainer:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    gap:8,
    paddingVertical:10,
    paddingHorizontal:10,
  },
  seeAllText:{
    fontSize:18,
    color:'#D2FF1F',
    textDecorationLine:'underline',
    fontFamily:'Oddval-Semibold'
  }

})