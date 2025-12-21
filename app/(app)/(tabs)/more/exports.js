import { Text, View, ScrollView, Button, YStack } from "tamagui";

export default function Exports() {
  return (
    <ScrollView>
      <View padding={20}>
        <Text color={"black"} fontSize={24} fontWeight="bold" marginBottom={20}>
          Exports
        </Text>

        <Text fontSize={18} marginBottom={10} color={"black"} fontWeight="bold">
          Export Data
        </Text>
        <Text marginBottom={20} color={"black"}>
          Download your group's data in various formats for analysis or records.
        </Text>

        <YStack space>
          <Button>Export Savings Data (CSV)</Button>
          <Button>Export Loan Data (PDF)</Button>
          <Button>Export Member List (Excel)</Button>
          <Button>Export Financial Report (PDF)</Button>
        </YStack>

        <Text
          fontSize={18}
          marginTop={30}
          marginBottom={10}
          color={"black"}
          fontWeight="bold"
        >
          Date Range
        </Text>
        <View backgroundColor="$gray1" padding={15} borderRadius={8}>
          <Text color={"black"}>From: Jan 1, 2024</Text>
          <Text color={"black"}>To: Dec 31, 2024</Text>
          <Button marginTop={10} size="$3">
            Change Dates
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}
