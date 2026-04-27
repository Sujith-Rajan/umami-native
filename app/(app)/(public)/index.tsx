import { Image, Text as RNText, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from 'react-native-reanimated';
import AppleAuthButton from "../../../components/auth/AppleAuthButton";
import GoogleAuthButton from "../../../components/auth/GoogleAuthButton";
import { Fonts } from "../../../constants/theme";

export default function Index() {
  const openWebBrowser = () => {
    // Linking.openURL('https://wolt.com/en/privacy')
  }
  return (
    <View
      style={styles.container}
    >
      {/* TOP */}
      <View style={styles.infiniteScrollContainer}>
        {/* <View>
          <SmoothInfiniteScroll scrollDirection="down"  iconSet="set1/>
        </View> */}
      </View>
      {/* BOTTOM */}
      <View style={styles.contentContainer}>
        <Image source={require('../../../assets/images/icon.png')} style={styles.brandLogo} resizeMode="contain" />
        <Animated.View entering={FadeInDown} style={styles.taglineContainer}>
          <RNText style={styles.tagline}>Umami, Food Delivery</RNText>
        </Animated.View>

        {/* LOGIN BUTTONS */}
        <View style={styles.buttonContainer}>
          <Animated.View entering={FadeInDown.delay(100)}>
            <AppleAuthButton />
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(200)}>
            <GoogleAuthButton />
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(300)}>
            <TouchableOpacity style={styles.otherButton}>
              <RNText style={styles.otherButtonRNText}>Other options</RNText>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* POLICY LINKS */}
        <Animated.View style={styles.privacyContainer} entering={FadeInDown.delay(400)}>
          <RNText style={styles.privacyText}>
            Please visit{' '}
            <RNText style={styles.privacyLink} onPress={openWebBrowser}>
              Umami Privacy Statement
            </RNText>{' '}
            to learn about personal data processing at Umami.
          </RNText>
        </Animated.View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  infiniteScrollContainer: {
    flex: 0.8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    position: "relative",
    overflow: "hidden",
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#ffffff"
  },
  brandLogo: {
    width: '100%',
    height: 48,
    marginBottom: 20
  },
  taglineContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 50,
  },
  tagline: {
    fontSize: 30,
    fontFamily: Fonts.brandBlack,
    textAlign: "center",
    lineHeight: 36,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    gap: 12,
    width: "100%",
  },
  otherButton: {
    backgroundColor: "#f0f0f0",
    paddingVertical: 17,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  otherButtonRNText: {
    color: "#666",
    fontSize: 18,
    fontWeight: "600",
  },
  privacyContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  privacyText: {
    color: "#666",
    fontSize: 12,
    textAlign: "center",
  },
  privacyLink: {
    color: "#4285F4",
    textDecorationLine: "underline",
  }

});