import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CategoryList() {

    const renderCategoryItem = ({ item }: { item: (typeof categories)[0] }) => (
        <TouchableOpacity style={styles.categoryCard}>
            <View style={[styles.categoryImageContainer, { backgroundColor: item.backgroundColor }]}>
                <Image source={{ uri: item.imageUrl }} style={styles.categoryImage} />
            </View>
            <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{item.name}</Text>
                <Text style={styles.categoryPlaces}>{item.placesCount} places</Text>
            </View>
        </TouchableOpacity>
    );
    return (
        <View style={styles.categoriesSection}>
            <View style={styles.categoriesHeader}>
                <Text style={styles.categoriesTitle}>Categories</Text>
                <TouchableOpacity style={styles.seeAllButton}>
                    <Text style={styles.seeAllButtonText}>See all</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                horizontal
                data={categories}
                renderItem={renderCategoryItem}
                keyExtractor={(item) => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.CategoryList}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    categoriesSection: {
        marginBottom: 24,
    },
    categoriesHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        paddingHorizontal: 16,
    },
    categoriesTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginVertical: 6,
    },
    seeAllButton: {
        padding: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: Colors.primaryLight,
    },
    seeAllButtonText: {
        fontSize: 14,
        color: Colors.secondary,
        fontWeight: '500',
    },
    categoryButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        marginBottom: 8,
    },
    categoryButtonText: {
        fontSize: 16,
        color: '#333',
    },
    CategoryList: {
        paddingHorizontal: 16,
        gap: 12,
    },
    categoryCard: {
        width: 130,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#fff',
        marginVertical: 8,
        boxShadow: '0px 4px 2px -2px rgba(0, 0, 0, 0.2)',
        elevation: 2,
    },
    categoryImageContainer: {
        padding: 12,
    },
    categoryImage: {
        width: 106,
        height: 106,
        borderRadius: 8,
    },
    categoryInfo: {
        backgroundColor: '#fff',
        padding: 12,
        paddingTop: 4,
        borderLeftWidth: StyleSheet.hairlineWidth,
        borderRightWidth: StyleSheet.hairlineWidth,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderColor: Colors.light,
    },
    categoryName: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 2,
    },
    categoryPlaces: {
        fontSize: 12,
        color: '#666',
    },
})