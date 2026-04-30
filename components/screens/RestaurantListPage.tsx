import { Fonts } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import CategoryList from '../restaurant/CategoryList';
import RestaurantList from '../restaurant/RestaurantList';

export default function RestaurantListPage() {
    return (
        <View style={styles.container}>
            <Animated.ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle = {{paddingTop: 60}}
            >
                <Text style={styles.title}>Restaurants</Text>
                <CategoryList />
                <Text style={styles.allRestaurantsTitle}>All Restaurants</Text>
                <RestaurantList />
            </Animated.ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    title: {
        fontFamily: Fonts.brandBlack,
        fontSize: 30,
        marginBottom: 16,
        paddingHorizontal: 16
    },
    allRestaurantsTitle: {
        fontFamily: Fonts.brandBold,
        fontSize: 20,
        marginBottom: 16,
        paddingHorizontal: 16
    },

});
