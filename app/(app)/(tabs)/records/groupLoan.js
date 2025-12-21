import { Button, Text, View, Input, YStack, XStack, styled } from "tamagui";
import {
  FlatList,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useState, useEffect, useMemo, useRef } from "react";
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import useFetch from "../../../hooks/useFetch";
import BASEAPI from "../../../utils/api/authBase";
import editMultiData from "../../../hooks/useEditProfile";
import { Download } from "@tamagui/lucide-icons";

export default function GroupLoansScreen() {
  const [data, isLoading] = useFetch("loan/"); // Assuming plural for all loans
  const [loans, setLoans] = useState([]);
  const [editingLoan, setEditingLoan] = useState(null);
  const [searchText, setSearchText] = useState("");
  const addEditBottomSheetRef = useRef(null);
  const addEditSnapPoints = useMemo(() => ["90%"], []);
  const [form, setForm] = useState({
    amount: "",
    remaining_amount: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    if (data) {
      setLoans(data);
    }
  }, [data]);

  const filteredLoans = useMemo(() => {
    return loans.filter(
      (loan) =>
        loan.user?.first_name
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        loan.user?.last_name.toLowerCase().includes(searchText.toLowerCase()) ||
        loan.amount.toString().includes(searchText) ||
        loan.remaining_amount.toString().includes(searchText) ||
        (loan.description &&
          loan.description.toLowerCase().includes(searchText.toLowerCase()))
    );
  }, [loans, searchText]);

  const handleAdd = () => {
    setEditingLoan(null);
    setForm({
      amount: "",
      remaining_amount: "",
      date: "",
      description: "",
    });
    addEditBottomSheetRef.current.present();
  };

  const handleEdit = (loan) => {
    setEditingLoan(loan);
    setForm({
      amount: loan.amount || "",
      remaining_amount: loan.remaining_amount || "",
      date: loan.date || "",
      description: loan.description || "",
    });
    addEditBottomSheetRef.current.present();
  };

  const handleDelete = (loan) => {
    Alert.alert(
      "Delete Loan",
      `Are you sure you want to delete this loan of ${loan.amount}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await BASEAPI.delete(`loan/${loan.id}/`);
              setLoans(loans.filter((l) => l.id !== loan.id));
            } catch (error) {
              console.error("Error deleting loan:", error);
              Alert.alert("Error", "Failed to delete loan");
            }
          },
        },
      ]
    );
  };

  const handleSave = async () => {
    try {
      const updatedData = { ...form };
      if (editingLoan) {
        await editMultiData(`loan/${editingLoan.id}/`, updatedData);
        setLoans(
          loans.map((l) =>
            l.id === editingLoan.id ? { ...l, ...updatedData } : l
          )
        );
      } else {
        const response = await BASEAPI.post("loan/", updatedData);
        setLoans([...loans, response.data]);
      }
      addEditBottomSheetRef.current.dismiss();
    } catch (error) {
      console.error("Error saving loan:", error);
      Alert.alert("Error", "Failed to save loan");
    }
  };

  const renderItem = ({ item }) => (
    <View
      borderWidth={1}
      borderColor="#ccc"
      padding={10}
      marginVertical={5}
      borderRadius={8}
      backgroundColor="#589E23"
    >
      <XStack justifyContent="space-between" alignItems="center">
        <View flex={1}>
          <Text color="white" fontSize={16} fontWeight="bold">
            {item.user?.first_name} {item.user?.last_name}
          </Text>
          <Text color="#d3d3d3">Amount: {item.amount}</Text>
          <Text color="#d3d3d3">Remaining: {item.remaining_amount}</Text>
          <Text color="#d3d3d3">Date: {item.date}</Text>
          {item.description && (
            <Text color="#d3d3d3">Description: {item.description}</Text>
          )}
        </View>
        <XStack space="$2">
          <Button size="$3" onPress={() => handleEdit(item)}>
            Edit
          </Button>
          <Button
            size="$3"
            backgroundColor="red"
            onPress={() => handleDelete(item)}
          >
            Delete
          </Button>
        </XStack>
      </XStack>
    </View>
  );

  if (isLoading) {
    return (
      <View flex={1} justifyContent="center" alignItems="center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const CustomButton = styled(Button, {
    backgroundColor: "#facc15", // Change this to your desired color
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <View flex={1} marginTop={10} paddingHorizontal={10}>
          <XStack
            justifyContent="space-between"
            alignItems="center"
            marginBottom={20}
          >
            <Button onPress={handleAdd}>
              <Text color="white">Add Loan</Text>
            </Button>

            <CustomButton
              iconAfter={Download}
              size="$4"
              onPress={""}
              color={`#589E23`}
            >
              {`Pdf`}
            </CustomButton>
          </XStack>
          <Input
            placeholder="Search by name, amount, remaining, or description"
            value={searchText}
            onChangeText={setSearchText}
            marginBottom={10}
          />
          <FlatList
            data={filteredLoans}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
          />
          <BottomSheetModal
            ref={addEditBottomSheetRef}
            index={0}
            snapPoints={addEditSnapPoints}
          >
            <BottomSheetView style={{ flex: 1, padding: 20 }}>
              <XStack
                justifyContent="space-between"
                alignItems="center"
                marginBottom={20}
              >
                <Text fontSize={20} fontWeight="bold">
                  {editingLoan ? "Edit Loan" : "Add Loan"}
                </Text>
                <Button onPress={() => addEditBottomSheetRef.current.dismiss()}>
                  Close
                </Button>
              </XStack>
              <ScrollView>
                <YStack space="$4">
                  <Input
                    placeholder="Amount"
                    value={form.amount}
                    onChangeText={(text) => setForm({ ...form, amount: text })}
                    keyboardType="numeric"
                  />
                  <Input
                    placeholder="Remaining Amount"
                    value={form.remaining_amount}
                    onChangeText={(text) =>
                      setForm({ ...form, remaining_amount: text })
                    }
                    keyboardType="numeric"
                  />
                  <Input
                    placeholder="Date (YYYY-MM-DD)"
                    value={form.date}
                    onChangeText={(text) => setForm({ ...form, date: text })}
                  />
                  <Input
                    placeholder="Description"
                    value={form.description}
                    onChangeText={(text) =>
                      setForm({ ...form, description: text })
                    }
                  />
                  <XStack justifyContent="space-between">
                    <Button
                      onPress={() => addEditBottomSheetRef.current.dismiss()}
                    >
                      Cancel
                    </Button>
                    <Button onPress={handleSave}>Save</Button>
                  </XStack>
                </YStack>
              </ScrollView>
            </BottomSheetView>
          </BottomSheetModal>
        </View>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
