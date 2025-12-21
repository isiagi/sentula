import { Stack } from "expo-router";

export default function MoreLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "More", headerShown: false }}
      />
      <Stack.Screen
        name="reports"
        options={{
          title: "Reports",
          headerShown: true,

          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="subscriptionPayment"
        options={{ title: "Subscription & Payment", headerShown: false }}
      />
      <Stack.Screen
        name="groupSetting"
        options={{ title: "Group Settings", headerShown: false }}
      />
      <Stack.Screen
        name="exports"
        options={{ title: "Exports", headerShown: false }}
      />
    </Stack>
  );
}
