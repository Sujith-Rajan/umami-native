import { Colors } from '@/constants/theme'
import { useRestaurants } from '@/hooks/useRestaurants'
import { Ionicons } from '@expo/vector-icons'
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function RestaurantList() {

    const { data: restaurants, isLoading, error } = useRestaurants()

    if (isLoading) {
        return (
            <View>
                <ActivityIndicator size="large" color={Colors.secondary} />
            </View>
        )
    }

    if (error) {
        return (
            <View style={{ padding: 16, alignItems: 'center' }}>
                <Text style={{ color: Colors.dark, marginBottom: 8 }}>
                    Failed to load restaurants
                </Text>
                <Text style={{ color: '#666' }}>
                    {error instanceof Error ? error.message : 'Please try again later'}
                </Text>
            </View>
        )
    }

    return (
        <>
            {restaurants?.map((restaurant) => (
                <View key={restaurant._id}>
                    <TouchableOpacity style={styles.card}>
                        <Image source={{ uri: restaurant.imageUrl }} style={styles.image} />
                        <View style={styles.info}>
                            <Text style={styles.name}>{restaurant.name}</Text>
                            <Text style={styles.description} numberOfLines={2}>
                                {restaurant.description}
                            </Text>
                        </View>
                        <View style={styles.metadata}>
                            <Ionicons name="bicycle-outline" size={16} color={'#666'} />
                            <Text style={styles.metadataText}>${restaurant.deliveryFee.toFixed(2)}</Text>
                            <Text style={styles.dot}>.</Text>
                            <Text style={styles.metadataText}>$$$</Text>
                            <Text style={styles.dot}>.</Text>
                            <Ionicons name="happy-outline" size={16} color={'#666'} />
                        </View>
                    </TouchableOpacity>
                </View>
            ))}

        </>
    )
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.light,
    overflow: 'hidden',
    boxShadow: '0px 4px 2px -2px rgba(0,0,0, 0.2)',
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  metadata: {
    borderTopColor: Colors.light,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 12,
  },
  metadataText: {
    fontSize: 13,
    color: '#666',
  },
  dot: {
    color: '#999',
    fontSize: 13,
  },
});
