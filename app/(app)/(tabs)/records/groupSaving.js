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

export default function GroupSavingScreen() {
  const [data, isLoading] = useFetch("saving/"); // Assuming plural for all savings
  const [savings, setSavings] = useState([]);
  const [editingSaving, setEditingSaving] = useState(null);
  const [searchText, setSearchText] = useState("");
  const addEditBottomSheetRef = useRef(null);
  const addEditSnapPoints = useMemo(() => ["90%"], []);
  const [form, setForm] = useState({
    amount: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    if (data) {
      setSavings(data);
    }
  }, [data]);

  const filteredSavings = useMemo(() => {
    return savings.filter(
      (saving) =>
        saving.user?.first_name
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        saving.user?.last_name
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        saving.amount.toString().includes(searchText) ||
        (saving.description &&
          saving.description.toLowerCase().includes(searchText.toLowerCase()))
    );
  }, [savings, searchText]);

  const handleAdd = () => {
    setEditingSaving(null);
    setForm({
      amount: "",
      date: "",
      description: "",
    });
    addEditBottomSheetRef.current.present();
  };

  const handleEdit = (saving) => {
    setEditingSaving(saving);
    setForm({
      amount: saving.amount || "",
      date: saving.date || "",
      description: saving.description || "",
    });
    addEditBottomSheetRef.current.present();
  };

  const handleDelete = (saving) => {
    Alert.alert(
      "Delete Saving",
      `Are you sure you want to delete this saving of ${saving.amount}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await BASEAPI.delete(`saving/${saving.id}/`);
              setSavings(savings.filter((s) => s.id !== saving.id));
            } catch (error) {
              console.error("Error deleting saving:", error);
              Alert.alert("Error", "Failed to delete saving");
            }
          },
        },
      ]
    );
  };

  const handleSave = async () => {
    try {
      const updatedData = { ...form };
      if (editingSaving) {
        await editMultiData(`saving/${editingSaving.id}/`, updatedData);
        setSavings(
          savings.map((s) =>
            s.id === editingSaving.id ? { ...s, ...updatedData } : s
          )
        );
      } else {
        const response = await BASEAPI.post("saving/", updatedData);
        setSavings([...savings, response.data]);
      }
      addEditBottomSheetRef.current.dismiss();
    } catch (error) {
      console.error("Error saving saving:", error);
      Alert.alert("Error", "Failed to save saving");
    }
  };

  console.log(savings, "item");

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
            {item.member_id?.first_name} {item.member_id?.last_name}
          </Text>
          <Text color="#d3d3d3">Amount: {item.amount}</Text>
          <Text color="#d3d3d3">Date: {item.date}</Text>
          <Text color="#d3d3d3">Member ID: {item.member_id.username}</Text>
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
        <View flex={1} marginTop={20} paddingHorizontal={10}>
          <XStack
            justifyContent="space-between"
            alignItems="center"
            marginBottom={20}
          >
            <Button onPress={handleAdd}>
              <Text color="white">Add Saving</Text>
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
            placeholder="Search by name, amount, or description"
            value={searchText}
            onChangeText={setSearchText}
            marginBottom={10}
          />
          <FlatList
            data={filteredSavings}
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
                  {editingSaving ? "Edit Saving" : "Add Saving"}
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
