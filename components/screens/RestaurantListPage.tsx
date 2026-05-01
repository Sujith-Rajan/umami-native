import { Fonts } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CategoryList from '../restaurant/CategoryList';
import RestaurantHeader from '../restaurant/RestaurantHeader';
import RestaurantList from '../restaurant/RestaurantList';

const HEADER_HEIGHT = 60;

export default function RestaurantListPage() {
    const insets = useSafeAreaInsets()
     const scrollOffset = useSharedValue(0);  
     
     const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollOffset.value = event.contentOffset.y
        }
     })
    return (
        <View style={styles.container}>
            <RestaurantHeader title="Restaurants" scrollOffset={scrollOffset} />
            <Animated.ScrollView
            onScroll={scrollHandler}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            contentContainerStyle = {{paddingTop: insets.top + HEADER_HEIGHT}}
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
        paddingHorizontal: 16,
        fontWeight: '900',
    },
    allRestaurantsTitle: {
        fontFamily: Fonts.brandBold,
        fontSize: 20,
        marginBottom: 16,
        paddingHorizontal: 16
    },

});
