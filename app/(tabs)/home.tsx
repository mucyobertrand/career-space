import React from 'react'
import { Image, ScrollView, StyleSheet, Text, View , TouchableOpacity} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BadgeCard from '../../components/BadgeCard'
import SectionCard from '../../components/sectionCard'
import { Courses, Lectures, OnTop } from '../../constants'
import { router } from 'expo-router'

const home = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image source={require('../../assets/images/profile.png')} style={{width:50,height:50}}/>
          <Text style={styles.headerText}>Hello, Bertrand</Text>
        </View>
          <TouchableOpacity onPress={()=> router.push('/notifications')}>
            <Image source={require('../../assets/images/1.png')}/>
          </TouchableOpacity>
      </View>

      {/* BADGES */}

      <View style={styles.badgesContainer}>
        <BadgeCard title="UX/UI"/>
        <BadgeCard title="Python"/>
        <BadgeCard title="Marketing"/>
        <BadgeCard title="Coding"/>
        <BadgeCard title="Game dev"/>
        <BadgeCard title="Java"/>
      </View>

      {/* COURSES */}

      <View style={styles.coursesContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>Courses</Text>
          <View style={styles.separator}/>
        </View>

        <ScrollView horizontal style={styles.section}>
        {Courses.map((item)=>(
          <SectionCard key={item.id} id={item.id} title={item.title} students={item.students} price={item.price} rating={item.rating} image={item.image} backgroundColor={item.backgroundColor} duration={item.duration} />
        ))}
        </ScrollView>

      </View>

      {/* LECTURES */}
      <View style={styles.coursesContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>Lectures</Text>
          <View style={styles.separator}/>
        </View>

        <ScrollView horizontal style={styles.section}>
        {Lectures.map((item)=>(
          <SectionCard key={item.id} id={item.id} title={item.title} students={item.students} price={item.price} rating={item.rating} image={item.image} backgroundColor={item.backgroundColor} duration={item.duration}/>
        ))}
        </ScrollView>

      </View>

      {/* On TOP */}
      <View style={styles.coursesContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>On Top</Text>
          <View style={styles.separator}/>
        </View>

        <ScrollView horizontal style={styles.section} contentContainerStyle={styles.contentContainer}>
        {OnTop.map((item)=>(
          <SectionCard key={item.id} id={item.id} title={item.title} students={item.students} price={item.price} rating={item.rating} image={item.image} backgroundColor={item.backgroundColor} duration={item.duration} />
        ))}
        </ScrollView>

      </View>
      <View style={{height:60}}></View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default home

const styles = StyleSheet.create({
  container:{
    position:'relative',
    backgroundColor:'#1A1A1A',
    flex:1,
  },
  header:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    padding:20,
  },
  headerLeft:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    gap:15,
  },
  headerText:{
    color:'#AB93E0',
    fontSize:18,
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
  section:{
    display:'flex',
    flexDirection:'row',
    flexWrap:'nowrap',
    gap:10,
    paddingVertical:20,
    paddingHorizontal:0,
    overflow:'scroll',
  },
  contentContainer:{
    justifyContent:'center',
    alignItems:'center',
  },
  coursesContainer:{
    padding:20,
  },
  sectionHeader:{
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    gap:20,
  },
  sectionHeaderText:{
    fontSize:22,
    color:'white',
    fontFamily:'Oddval-Semibold'
  },
  separator:{
    width:'65%',
    height:2,
    borderRadius:1,
    backgroundColor:'#393939',
  }
})