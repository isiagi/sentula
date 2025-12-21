import { Text, View, ScrollView, Button, XStack } from "tamagui";

export default function SubscriptionPayment() {
  return (
    <ScrollView>
      <View padding={20} marginTop={30}>
        <Text color={"black"} fontSize={24} fontWeight="bold" marginBottom={20}>
          Subscription & Payment
        </Text>

        <Text fontSize={18} marginBottom={10} color={"black"} fontWeight="bold">
          Current Plan
        </Text>
        <View
          backgroundColor="$gray1"
          padding={15}
          borderRadius={8}
          marginBottom={20}
        >
          <Text color={"black"} fontWeight="bold">
            Premium Plan
          </Text>
          <Text color={"black"}>UGX 50,000 / month</Text>
          <Text color={"black"}>Next billing: Dec 20, 2025</Text>
        </View>

        <Text fontSize={18} marginBottom={10} color={"black"} fontWeight="bold">
          Payment Methods
        </Text>
        <View
          backgroundColor="$gray1"
          padding={15}
          borderRadius={8}
          marginBottom={20}
        >
          <Text color={"black"}>MTN Mobile Money</Text>
          <Text color={"black"}>**** **** **** 1234</Text>
        </View>

        <XStack space>
          <Button flex={1}>Upgrade Plan</Button>
          <Button flex={1} variant="outlined" color={"black"}>
            Change Payment
          </Button>
        </XStack>
      </View>
    </ScrollView>
  );
}
