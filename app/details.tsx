import { SafeAreaView, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function DetailsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#111' }}>
      <View style={{ padding: 20 }}>
        <Text style={{ color: 'white', fontSize: 24, marginBottom: 20 }}>
          Details Screen
        </Text>

        <Text style={{ color: 'white', marginBottom: 20 }}>
          You made it to another screen 👍
        </Text>

        <Pressable
          onPress={() => router.back()}
          style={{
            backgroundColor: 'red',
            padding: 15,
            borderRadius: 10,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            Go Back
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}