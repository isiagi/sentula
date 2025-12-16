import { Link } from "expo-router";
import { ScrollView, Text, View } from "tamagui";

const recordsCards = [
  {
    id: 1,
    title: "Saving",
    description: "Saving records",
    route: "groupSaving",
  },
  { id: 2, title: "Loans", description: "Loan records", route: "groupLoans" },
  {
    id: 3,
    title: "Loan Payments",
    description: "Payment records",
    route: "payments",
  },
];

export default function RecordsScreen() {
  return (
    <View marginTop={20}>
      <ScrollView>
        {recordsCards.map((record) => (
          <Link href={`/records/${record.route}`} asChild>
            <View
              key={record.id}
              padding={20}
              margin={10}
              borderWidth={1}
              borderColor={"#ccc"}
              borderRadius={10}
            >
              <Text color={"black"} fontSize={18} fontWeight="bold">
                {record.title}
              </Text>
              <Text color={"#555"}>{record.description}</Text>
            </View>
          </Link>
        ))}
      </ScrollView>
    </View>
  );
}
