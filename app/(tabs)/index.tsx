import { SafeAreaView, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#111' }}>
      <View style={{ padding: 20 }}>
        <View
          style={{
            backgroundColor: '#2563eb',
            padding: 20,
            borderRadius: 10,
            marginBottom: 15,
          }}
        >
          <Text style={{ color: 'white', fontSize: 18 }}>Hello Yinzers</Text>
        </View>

        <View
          style={{
            backgroundColor: '#2563eb',
            padding: 20,
            borderRadius: 10,
            marginBottom: 20,
          }}
        >
          <Text style={{ color: 'white', fontSize: 18 }}>
            Welcome Back Yinzers
          </Text>
        </View>

        <Pressable
          onPress={() => router.push('/details')}
          style={{
            backgroundColor: '#22c55e',
            padding: 15,
            borderRadius: 10,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
            Go to Details Screen
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}