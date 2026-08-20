import React from 'react';
import { Image, StatusBar, StyleSheet, Text, View } from 'react-native';

const MiniCalendar = () => {
  const today = new Date();
  const currentDay = today.getDate();
  const currentDayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, etc.

  // Generate current week dates dynamically
  const getWeekDates = () => {
    const weekDates = [];
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Get Monday of current week (or Sunday if you prefer week starting Sunday)
    const monday = new Date(today);
    const dayOffset = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek; // Adjust for Sunday
    monday.setDate(today.getDate() + dayOffset);

    // Generate 7 days of the week
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);

      weekDates.push({
        day: daysOfWeek[date.getDay()],
        date: date.getDate().toString()
      });
    }

    return weekDates;
  };

  const weekDates = getWeekDates();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Image source={require('../assets/images/arrow-right.png')} style={styles.arrowLeft}/>
          <Text style={styles.headerText}>CALENDAR</Text>
          <Image source={require('../assets/images/arrow-right.png')} style={styles.arrowRight}/>
        </View>
        {/* DATES */}
        <View style={styles.dates}>
          {weekDates.map((item: {day: string, date: string})=>(
              <View key={item.day} style={[styles.dateContainer, item.date === currentDay.toString() && styles.todayContainer]}>
                  <Text style={[styles.dayText, item.date === currentDay.toString() && styles.todayDayText]}>{item.day}</Text>
                  <Text style={[styles.dateText, item.date === currentDay.toString() && styles.todayDayText]}>{item.date}</Text>
              </View>
          ))}
        </View>
      </View>
    </>
  )
}

export default MiniCalendar

const styles = StyleSheet.create({
    container:{
        backgroundColor:'black',
        padding:20,
        borderRadius:10,
        marginHorizontal:0,
        marginTop:0,
        height:160
    },
    header:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
    },
    arrowLeft:{
        transform:[{rotate:'180deg'}],
        width:20,
        height:20
    },
    arrowRight:{
        width:20,
        height:20
    },
    headerText:{
        color:'white',
        fontSize:18,
        fontFamily:'Oddval-Semibold'
    },
    dates:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-around',
        gap:-1,
        marginTop:20
    },
    dateContainer:{
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center',
        marginTop:6,
        padding:5,
        borderRadius:8,
    },
    todayContainer:{
        backgroundColor:'white',
    },
    dayText:{
        color:'white',
        fontSize:14,
        fontFamily:'Oddval-Semibold',
        marginBottom:2
    },
    dateText:{
        color:'white',
        fontSize:16,
        fontFamily:'Oddval-Semibold',
        fontWeight:'bold'
    },
    todayDayText:{
        color:'black'
    }
})