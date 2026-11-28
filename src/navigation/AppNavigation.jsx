import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

import Login from '../screens/login';
import Register from '../screens/Register';
import Catalogo from '../screens/Catalogo';
import MisPrestamos from '../screens/MisPrestamos';
import Perfil from '../screens/Perfil';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();


function TempPrestamos() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Mis Préstamos</Text>
    </View>
  );
}

function TempPerfil() {
  const { user, logout } = useContext(AuthContext);
  return (
    <View style={styles.center}>
      <Text style={styles.title}>{user?.nombre}</Text>
      <Text style={styles.sub}>{user?.email}</Text>
      <TouchableOpacity style={styles.btn} onPress={logout}>
        <Text style={styles.btnText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

function UserTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#B91C1C',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
          borderTopColor: '#F3F4F6',
          backgroundColor: '#FFFFFF'
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600'
        },
        tabBarIcon: ({ color, size }) => {
          let iconName = 'book-outline';
          if (route.name === 'Catálogo') iconName = 'book-outline';
          if (route.name === 'Préstamos') iconName = 'clipboard-outline';
          if (route.name === 'Perfil') iconName = 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Catálogo" component={Catalogo} />
      <Tab.Screen name="Préstamos" component={MisPrestamos} />      
      <Tab.Screen name="Perfil" component={Perfil} />    
</Tab.Navigator>
  );
}

export default function AppNavigation() {
  const { token, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#B91C1C" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!token ? (
        <>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Register" component={Register} />
        </>
      ) : (
        <Stack.Screen name="Main" component={UserTabs} />
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 24 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1F2937', marginBottom: 6 },
  sub: { fontSize: 14, color: '#6B7280', marginBottom: 24 },
  btn: { backgroundColor: '#B91C1C', paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12 },
  btnText: { color: '#FFFFFF', fontWeight: 'bold' }
});