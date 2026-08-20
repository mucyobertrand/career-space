import { StyleSheet, Text, View,TextInput,TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
const SignUp = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Create an Account</Text>
      <View style={[styles.inputContainer,{marginTop:0}]}>
        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input}/>
      </View>
      <View style={[styles.inputContainer,{marginTop:0}]}>
        <Text style={styles.label}>Username</Text>
        <TextInput style={styles.input}/>
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <TextInput secureTextEntry={true} style={styles.input}/>
      </View>
      <TouchableOpacity onPress={()=> router.push('/(tabs)/home')} style={styles.button}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default SignUp

const styles = StyleSheet.create({
  container:{
    backgroundColor:'#1A1A1A',
    flex:1,
    alignItems:'center',
    justifyContent:'center'
  },
  title:{
    color:'white',
    fontSize: 36,
    top:-60,
    fontFamily:'Oddval-Semibold'
  },
  input:{
    backgroundColor:'white',
    paddingHorizontal:30,
    borderRadius:30,
    width: 350,
    height:55
  },
  button:{
    backgroundColor:'#D2FF1F',
    alignItems:'center',
    justifyContent:'center',
    borderRadius:30,
    width: 350,
    height:55,
    marginTop:10
  },
  buttonText:{
    color:'black',
    fontSize:22,
    fontFamily:'Oddval-Semibold'
  },
  inputContainer:{
    marginBottom:30,
  },
  label:{
    color:'white',
    marginLeft:0,
    fontSize:20,
    marginBottom:10,
    fontFamily:'Oddval-Semibold'
  }
})