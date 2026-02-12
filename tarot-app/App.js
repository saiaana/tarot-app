import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { useFonts } from "expo-font";
import { ActivityIndicator } from "react-native";
import Home from "./screens/Home";
import MainScreen from "./screens/MainScreen";
import {
  colors,
  fonts,
  typography,
  borderWidth,
} from "./constants/theme";

const Stack = createStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    "NotoSans-Regular": require("./assets/fonts/NotoSans-Regular.ttf"),
    "NotoSans-SemiBold": require("./assets/fonts/NotoSans-SemiBold.ttf"),
    "NotoSans-Bold": require("./assets/fonts/NotoSans-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: colors.background.primary,
              borderBottomWidth: borderWidth.thin,
              borderBottomColor: colors.border.primary,
              elevation: 0,
              shadowOpacity: 0,
            },
            headerTintColor: colors.text.primary,
            headerTitleStyle: {
              fontFamily: fonts.bold,
              fontSize: typography.size.lg,
              letterSpacing: typography.letterSpacing.normal,
            },
            headerShadowVisible: false,
            headerTitle: "",
          }}
        >
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="MainScreen" component={MainScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
