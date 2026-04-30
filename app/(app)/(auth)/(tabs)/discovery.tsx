import useUserStore from '@/hooks/use-userstore';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const Page = () => {
  const { setIsGuest } = useUserStore();

  return (
    <View style={styles.container}>
      <Text>MY inside page</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setIsGuest(false)}
      >
        <Text style={styles.buttonText}>Go login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});

export default Page;