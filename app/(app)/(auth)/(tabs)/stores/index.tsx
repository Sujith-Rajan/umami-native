import { ScrollView, StyleSheet, Text } from 'react-native';
const Stores = () => {
  return (
    <ScrollView style={styles.container}>
      <Text>Stores</Text>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
export default Stores;