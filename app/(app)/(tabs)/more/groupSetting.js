import { Text, View, ScrollView, Button, XStack, Input } from "tamagui";

export default function GroupSettings() {
  return (
    <ScrollView>
      <View padding={20} marginTop={40}>
        <Text color={"black"} fontSize={24} fontWeight="bold" marginBottom={20}>
          Group Settings
        </Text>

        <Text fontSize={18} marginBottom={10} color={"black"} fontWeight="bold">
          Group Information
        </Text>
        <View
          backgroundColor="$gray1"
          padding={15}
          borderRadius={8}
          marginBottom={20}
        >
          <Text color={"black"}>Group Name: Community Savers</Text>
          <Text color={"black"}>Members: 25</Text>
          <Text color={"black"}>Created: Jan 2024</Text>
        </View>

        <Text fontSize={18} marginBottom={10} color={"black"} fontWeight="bold">
          Settings
        </Text>
        <View
          backgroundColor="$gray1"
          padding={15}
          borderRadius={8}
          marginBottom={20}
        >
          <Text color={"black"}>Minimum Savings: UGX 5,000</Text>
          <Text color={"black"}>Meeting Frequency: Weekly</Text>
          <Text color={"black"}>Loan Interest Rate: 5%</Text>
        </View>

        <XStack space>
          <Button flex={1}>Edit Group</Button>
          <Button flex={1} variant="outlined" color={"black"}>
            Manage Members
          </Button>
        </XStack>
      </View>
    </ScrollView>
  );
}
