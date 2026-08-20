import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Courses, JobListings, Lectures, OnTop } from '../constants';
import SectionCard from '../components/sectionCard';
import { router } from 'expo-router';

const favorites = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={()=> router.back()}>
            <Image source={require('../assets/images/arrow-left.png')}/>
          </TouchableOpacity>
          <Text style={styles.headerText}>Favorites</Text>
          <Image/>
        </View>

        {/* CONTAINER */}
        <View style={styles.jobContainer}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobHeaderText}>Jobs</Text>
          </View>
          <ScrollView horizontal={true}>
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
                  <Image source={require('../assets/images/heart-fill.png')}/>
                  <Image source={require('../assets/images/arrow.png')}/>
                </View>
              </View>
            </View>
          ))}
          </ScrollView>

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
        </View>
        <View style={{height:60}}></View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default favorites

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
    width:350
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
    fontSize:12,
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
    paddingHorizontal:0
  },
  coursesContainer:{
    padding:8,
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