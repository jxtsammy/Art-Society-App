import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Intro Screens
import SplashScreen from "./components/AppStartup/SplashScreen"
import Onboarding from "./components/WelcomeScreen/OnboardingScreen";

//User Authentication Screeens
import Login from "./components/UserAccess/Login/Login"
import SignUp from "./components/UserAccess/SignUp/Sign-Up"
import PhoneVerification from "./components/UserAccess/SignUp/PhoneVerification"
import ExtraInfo from "./components/UserAccess/SignUp/ExtraInfo"
import SignupSuccess from "./components/UserAccess/SignUp/SignupSuccess"
import ResetEmail from "./components/UserAccess/ForgotPassword/ResetEmail"
import EmailVerification from "./components/UserAccess/ForgotPassword/EmailVerification"
import ResetPassword from "./components/UserAccess/ForgotPassword/ResetPassword"
import ResetSuccess from "./components/UserAccess/ForgotPassword/ResetSuccess"

//Main App Screens
import AppNavigation from "./components/MainApp/Navigation/AppNavigation"
import HomeScreen from "./components/MainApp/Home/HomeScreen"
import CommentsPanel from "./components/MainApp/Home/CommentsPanel"
import Notifications from "./components/MainApp/Notifications/Notifications"
import UserProfile from "./components/MainApp/Profile/UserProfile"
import Canvas from "./components/MainApp/CanvasGallery/Canvas"
import CreatePost from "./components/MainApp/CanvasGallery/CreatePost"
import Announcements from "./components/MainApp/Announcements/Announcements"
import CreateAnnouncement from "./components/MainApp/Announcements/CreateAnnouncement"
import UserSearch from "./components/MainApp/Home/SearchUsers"
import ArtisteProfile from "./components/MainApp/Home/ArtisteProfile"

//Profile and Settings
import Settings from "./components/MainApp/Profile/SettingsScreen"
import ChangePassword from "./components/MainApp/Profile/ChangePassword"
import PasswordSuccessMessage from "./components/MainApp/Profile/PasswordSuccessMessage"
import EditProfile from "./components/MainApp/Profile/EditProfile"
import ProfileUpdatedMessage from "./components/MainApp/Profile/ProfileUpdateSuccess"
import DeleteProfile from "./components/MainApp/Profile/DeleteProfile"
import Logout from "./components/MainApp/Profile/Logout"

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen">
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Onboarding"
          component={Onboarding}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUp}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PhoneVerification"
          component={PhoneVerification}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ExtraInfo"
          component={ExtraInfo}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignupSuccess"
          component={SignupSuccess}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ResetEmail"
          component={ResetEmail}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="EmailVerification"
          component={EmailVerification}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ResetPassword"
          component={ResetPassword}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ResetSuccess"
          component={ResetSuccess}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AppNavigation"
          component={AppNavigation}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CommentsPanel"
          component={CommentsPanel}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Notifications"
          component={Notifications}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="UserProfile"
          component={UserProfile}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Canvas"
          component={Canvas}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CreatePost"
          component={CreatePost}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Announcements"
          component={Announcements}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CreateAnnouncement"
          component={CreateAnnouncement}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="UserSearch"
          component={UserSearch}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ArtisteProfile"
          component={ArtisteProfile}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Settings"
          component={Settings}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ChangePassword"
          component={ChangePassword}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PasswordSuccessMessage"
          component={PasswordSuccessMessage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="EditProfile"
          component={EditProfile}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ProfileUpdatedMessage"
          component={ProfileUpdatedMessage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="DeleteProfile"
          component={DeleteProfile}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Logout"
          component={Logout}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}