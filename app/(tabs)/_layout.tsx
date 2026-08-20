import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs 
        screenOptions={{
            headerShown:false,
            tabBarStyle:{
                position:'absolute',
                borderTopWidth:0,
                backgroundColor:'#2F2F2F',
                height:60,
                marginBottom:15,
                paddingBottom:5,
                paddingTop:10,
                borderRadius:30,
                marginHorizontal:20,
                paddingHorizontal:20,
                justifyContent:'center',
            },
            tabBarActiveTintColor:'white',
            tabBarInactiveTintColor:'gray',
            tabBarShowLabel:false
        }}
        >
            <Tabs.Screen name="home" options={{ 
                title: "Home", 
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name="home" color={color} size={size} />
                ) 
                }} />
            <Tabs.Screen name="search" options={{ 
                title: "Search",
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name="magnify" color={color} size={size} />
                ) 
                }}  />

            <Tabs.Screen name="calendar" options={{ title: "Calendar",
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name="calendar" color={color} size={size} />
                ) 
             }} />
            <Tabs.Screen name="jobs" options={{ title: "Jobs",
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name="briefcase" color={color} size={size} />
                ) 
             }} />
           
            <Tabs.Screen name="profile" options={{ title: "Profile",
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name="account" color={color} size={size} />
                ) 
             }} />
        </Tabs>
    );
}