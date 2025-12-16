import Drawer from "expo-router/drawer";

export default function RecordsLayout() {
  return (
    <>
      <Drawer
        screenOptions={{
          drawerActiveBackgroundColor: "#589E23",
          drawerActiveTintColor: "#fff",
          drawerInactiveTintColor: "#0F0F0F",
        }}
        initialRouteName="index"
      >
        <Drawer.Screen
          name="index"
          options={{
            headerTitle: "All Records",
            headerTitleAlign: "center",
            headerTintColor: "#0F0F0F",
            drawerLabel: "All Records",
          }}
        />
        <Drawer.Screen
          name="groupSaving"
          options={{
            headerTitle: "Saving",
            headerTitleAlign: "center",
            headerTintColor: "#0F0F0F",
            drawerLabel: "Saving",
          }}
        />
        <Drawer.Screen
          name="groupLoan"
          options={{
            headerTitle: "Loans",
            headerTitleAlign: "center",
            headerTintColor: "#0F0F0F",
            drawerLabel: "Loans",
          }}
        />
        <Drawer.Screen
          name="payments"
          options={{
            headerTitle: "Loan Payments",
            headerTitleAlign: "center",
            headerTintColor: "#0F0F0F",
            drawerLabel: "Payments",
          }}
        />
      </Drawer>
    </>
  );
}
