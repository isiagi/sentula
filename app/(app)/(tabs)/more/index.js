import { Text, View, XStack } from "tamagui";
import { TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function MoreHome() {
  const router = useRouter();

  return (
    <View marginTop={50}>
      <TouchableOpacity onPress={() => router.push("/more/reports")}>
        <XStack
          justifyContent="space-between"
          alignItems="center"
          padding={10}
          borderBottomWidth={1}
          borderBottomColor="grey"
        >
          <Text color={"black"} fontWeight={"bold"}>
            Reports
          </Text>
          <Text color={"black"} fontWeight={"bold"}>
            {">"}
          </Text>
        </XStack>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => router.push("/more/subscriptionPayment")}
      >
        <XStack
          justifyContent="space-between"
          alignItems="center"
          paddingHorizontal={10}
          paddingVertical={20}
          borderBottomWidth={1}
          borderBottomColor="grey"
        >
          <Text color={"black"} fontWeight={"bold"}>
            Subscription & Payment
          </Text>
          <Text color={"black"} fontWeight={"bold"}>
            {">"}
          </Text>
        </XStack>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/more/groupSetting")}>
        <XStack
          justifyContent="space-between"
          alignItems="center"
          paddingHorizontal={10}
          paddingVertical={20}
          borderBottomWidth={1}
          borderBottomColor="grey"
        >
          <Text color={"black"} fontWeight={"bold"}>
            Group Settings
          </Text>
          <Text color={"black"} fontWeight={"bold"}>
            {">"}
          </Text>
        </XStack>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/more/exports")}>
        <XStack justifyContent="space-between" alignItems="center" padding={10}>
          <Text color={"black"} fontWeight={"bold"}>
            Exports
          </Text>
          <Text color={"black"} fontWeight={"bold"}>
            {">"}
          </Text>
        </XStack>
      </TouchableOpacity>
    </View>
  );
}
