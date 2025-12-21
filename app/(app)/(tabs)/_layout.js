import React, { useContext, useEffect } from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Redirect, Tabs } from "expo-router";
import { AuthContext } from "../../store/ctx";
import { Text, TouchableOpacity } from "react-native";

export default function TabLayout() {
  const authCtx = useContext(AuthContext);

  const user = "admin";

  if (!authCtx.isAuthenticated) return <Redirect href="/(app)/sign-in" />;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#589E23",
        tabBarIconStyle: {
          backgroundColor: "#fff",
        },
        tabBarInactiveTintColor: "#708090",
        tabBarStyle: {
          backgroundColor: "#fff",
        },
        headerShown: false,
        unmountOnBlur: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",

          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="home" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="loan"
        options={{
          title: "Loan",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="group" color={color} />
          ),
          unmountOnBlur: true,
          tabBarItemStyle: user !== "admin" ? undefined : { display: "none" },
        }}
      />

      <Tabs.Screen
        name="saving"
        options={{
          title: "Saving",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="dollar" color={color} />
          ),
          unmountOnBlur: true,
          tabBarItemStyle: user !== "admin" ? undefined : { display: "none" },
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          title: "Users",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="users" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="records"
        options={{
          title: "Records",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="book" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="user" color={color} />
          ),
          tabBarItemStyle: user !== "admin" ? undefined : { display: "none" },
        }}
      />
      <Tabs.Screen
        name="editProfile"
        options={{
          title: "Edit Profile",
          href: null,
          headerRight: () => (
            <TouchableOpacity>
              <Text>Cancel</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: "More",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="ellipsis-h" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
