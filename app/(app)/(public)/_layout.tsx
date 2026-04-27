import { Stack } from "expo-router";

export default function RootNav() {
  return (
    <Stack >
      <Stack.Screen name="index" options={{ headerShown: false ,contentStyle: { backgroundColor: "#fff" } }}/>
    </Stack>

  )
}