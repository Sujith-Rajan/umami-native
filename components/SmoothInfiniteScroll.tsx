// import Animated, { useAnimatedRef, useSharedValue } from "react-native-reanimated";

// const iconDataSets = {
//     set1: [
//         { emoji: "🍔", label: "Burgers", color: '#FFE5CC' },
//         { emoji: "🍕", label: "Pizza", color: '#F4D03F' },
//         { emoji: "🍣", label: "Sushi", color: '#F8D7DA' },
//         { emoji: "🥗", label: "Salads", color: '#D5EDDA' },
//         { emoji: "🍜", label: "Noodles", color: '#E8F4F8' },
//     ],
//     set2: [
//         { emoji: '🎮', color: '#D1ECF1' },
//         { emoji: '🎧', color: '#E2E3E5' },
//         { emoji: '☕', color: '#F4D03F' },
//         { emoji: '🍿', color: '#FFE5CC' },
//         { emoji: '🥤', color: '#F8D7DA' },
//     ],
//     set3: [
//         { emoji: '🍰', color: '#FADBD8' },
//         { emoji: '🍦', color: '#D1ECF1' },
//         { emoji: '🍪', color: '#FFE5CC' },
//         { emoji: '🎲', color: '#D5EDDA' },
//         { emoji: '🕹️', color: '#E2E3E5' },
//     ],
// }

// const ITEM_HEIGHT = 160;
// const SCROLL_SPEED = 20; // pixels per second   
// const GAP = 10; // gap between icons

// interface SmoothInfiniteScrollProps {
//     scrollDirection: "up" | "down";
//     iconSet?: 'set1' | 'set2' | 'set3';
// }

// const SmoothInfiniteScroll = ({ scrollDirection = "down", iconSet = "set1" }: SmoothInfiniteScrollProps) => {
//     const scrollY = useSharedValue(0);
//     const scrollRef = useAnimatedRef<Animated.ScrollView>();

//     return (
//         <Animated.ScrollView
//             ref={scrollRef}
//             horizontal
//         >
            
//         </Animated.ScrollView>

//     )
// }
    


// console.log(iconDataSets.set1,ITEM_HEIGHT,SCROLL_SPEED,GAP,SCROLL_SPEED)