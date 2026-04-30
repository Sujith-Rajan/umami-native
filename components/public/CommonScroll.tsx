import { LinearGradient } from 'expo-linear-gradient'
import { StyleSheet, View } from 'react-native'
import SmoothInfiniteScroll from '../SmoothInfiniteScroll'

export default function CommonScroll() {
    return (
        <View style={styles.infiniteScrollContainer}>
            <View>
                <SmoothInfiniteScroll scrollDirection="down" iconSet="set1" />
            </View>
            <View>
                <SmoothInfiniteScroll scrollDirection="up" iconSet="set2" />
            </View>
            <View>
                <SmoothInfiniteScroll scrollDirection="down" iconSet="set3" />
            </View>
            <LinearGradient
                colors={['transparent', '#fff']}
                style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 200,
                }}
            />
        </View>

    )
}

const styles = StyleSheet.create({

    infiniteScrollContainer: {
        flex: 0.8,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 4,
        position: "relative",
        overflow: "hidden",
    },
})