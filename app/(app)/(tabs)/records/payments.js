import {
  Button,
  Text,
  View,
  Input,
  YStack,
  XStack,
  Dialog,
  styled,
} from "tamagui";
import {
  FlatList,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useState, useEffect, useMemo } from "react";
import useFetch from "../../../hooks/useFetch";
import BASEAPI from "../../../utils/api/authBase";
import editMultiData from "../../../hooks/useEditProfile";
import { Download } from "@tamagui/lucide-icons";

export default function PaymentsScreen() {
  const [data, isLoading] = useFetch("payment/"); // Assuming plural for all payments
  const [payments, setPayments] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [form, setForm] = useState({
    amount: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    if (data) {
      setPayments(data);
    }
  }, [data]);

  const filteredPayments = useMemo(() => {
    return payments.filter(
      (payment) =>
        payment.amount.toString().includes(searchText) ||
        payment.date.includes(searchText) ||
        (payment.description &&
          payment.description.toLowerCase().includes(searchText.toLowerCase()))
    );
  }, [payments, searchText]);

  const handleAdd = () => {
    setEditingPayment(null);
    setForm({
      amount: "",
      date: "",
      description: "",
    });
    setModalVisible(true);
  };

  const handleEdit = (payment) => {
    setEditingPayment(payment);
    setForm({
      amount: payment.amount || "",
      date: payment.date || "",
      description: payment.description || "",
    });
    setModalVisible(true);
  };

  const handleDelete = (payment) => {
    Alert.alert(
      "Delete Payment",
      `Are you sure you want to delete this payment of ${payment.amount}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await BASEAPI.delete(`payment/${payment.id}/`);
              setPayments(payments.filter((p) => p.id !== payment.id));
            } catch (error) {
              console.error("Error deleting payment:", error);
              Alert.alert("Error", "Failed to delete payment");
            }
          },
        },
      ]
    );
  };

  const handleSave = async () => {
    try {
      const updatedData = { ...form };
      if (editingPayment) {
        await editMultiData(`payment/${editingPayment.id}/`, updatedData);
        setPayments(
          payments.map((p) =>
            p.id === editingPayment.id ? { ...p, ...updatedData } : p
          )
        );
      } else {
        const response = await BASEAPI.post("payment/", updatedData);
        setPayments([...payments, response.data]);
      }
      setModalVisible(false);
    } catch (error) {
      console.error("Error saving payment:", error);
      Alert.alert("Error", "Failed to save payment");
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
            Payment ID: {item.id}
          </Text>
          <Text color="#d3d3d3">Amount: {item.amount}</Text>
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
    <View flex={1} marginTop={20} paddingHorizontal={10}>
      <XStack
        justifyContent="space-between"
        alignItems="center"
        marginBottom={20}
      >
        <Button onPress={handleAdd}>
          <Text color="white">Add Payment</Text>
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
        placeholder="Search by amount, date, or description"
        value={searchText}
        onChangeText={setSearchText}
        marginBottom={10}
      />
      <FlatList
        data={filteredPayments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
      <Dialog open={modalVisible} onOpenChange={setModalVisible} modal>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content width="90%">
            <Text fontSize={20} fontWeight="bold" marginBottom={20}>
              {editingPayment ? "Edit Payment" : "Add Payment"}
            </Text>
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
                onChangeText={(text) => setForm({ ...form, description: text })}
              />
              <XStack justifyContent="space-between">
                <Button onPress={() => setModalVisible(false)}>Cancel</Button>
                <Button onPress={handleSave}>Save</Button>
              </XStack>
            </YStack>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
}
