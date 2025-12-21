import {
  Button,
  Text,
  View,
  Input,
  YStack,
  XStack,
  Image,
  Switch,
} from "tamagui";
import { FlatList, Alert, TouchableOpacity, ScrollView } from "react-native";
import { useState, useRef, useCallback, useMemo } from "react";
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";
import * as ImagePicker from "expo-image-picker";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const initialUsers = [
  {
    id: 1,
    memberId: "MEM001",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    telephone: "0712345678",
    occupation: "Teacher",
    residence: "Kampala",
    gender: "Male",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_WWS9qIG7ewcmlbMpxnnFyMSv6dHqpVU9lQ&s",
    is_staff: false,
  },
  {
    id: 2,
    memberId: "MEM002",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane@example.com",
    telephone: "0712345679",
    occupation: "Engineer",
    residence: "Nairobi",
    gender: "Female",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_WWS9qIG7ewcmlbMpxnnFyMSv6dHqpVU9lQ&s",
    is_staff: true,
  },
  {
    id: 3,
    memberId: "MEM003",
    firstName: "Alice",
    lastName: "Johnson",
    email: "alice@example.com",
    telephone: "0712345680",
    occupation: "Doctor",
    residence: "Dar es Salaam",
    gender: "Female",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_WWS9qIG7ewcmlbMpxnnFyMSv6dHqpVU9lQ&s",
    is_staff: false,
  },
  {
    id: 4,
    memberId: "MEM004",
    firstName: "Bob",
    lastName: "Brown",
    email: "bob@example.com",
    telephone: "0712345681",
    occupation: "Farmer",
    residence: "Mombasa",
    gender: "Male",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_WWS9qIG7ewcmlbMpxnnFyMSv6dHqpVU9lQ&s",
    is_staff: false,
  },
  {
    id: 5,
    memberId: "MEM005",
    firstName: "Charlie",
    lastName: "Davis",
    email: "charlie@example.com",
    telephone: "0712345682",
    occupation: "Student",
    residence: "Kigali",
    gender: "Male",
    image_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_WWS9qIG7ewcmlbMpxnnFyMSv6dHqpVU9lQ&s",
    is_staff: false,
  },
];

export default function UsersScreen() {
  const [users, setUsers] = useState(initialUsers);
  const [editingUser, setEditingUser] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const bottomSheetRef = useRef(null);
  const addEditBottomSheetRef = useRef(null);
  const [form, setForm] = useState({
    memberId: "",
    firstName: "",
    lastName: "",
    email: "",
    telephone: "",
    occupation: "",
    residence: "",
    gender: "",
    image_url: "",
  });

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.firstName.toLowerCase().includes(searchText.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchText.toLowerCase()) ||
        user.email.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [users, searchText]);

  const snapPoints = useMemo(() => ["50%", "60%"], []);
  const addEditSnapPoints = useMemo(() => ["90%"], []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setForm((prevState) => ({
        ...prevState,
        image_url: result.assets[0].uri,
      }));
    }
  };

  const handleAdd = () => {
    setEditingUser(null);
    setForm({
      memberId: "",
      firstName: "",
      lastName: "",
      email: "",
      telephone: "",
      occupation: "",
      residence: "",
      gender: "",
      image_url: "",
    });
    addEditBottomSheetRef.current.present();
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setForm({
      memberId: user.memberId,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      telephone: user.telephone,
      occupation: user.occupation,
      residence: user.residence,
      gender: user.gender,
      image_url: user.image_url,
    });
    addEditBottomSheetRef.current.present();
  };

  const handleDelete = (user) => {
    Alert.alert(
      "Delete Member",
      `Are you sure you want to delete ${user.firstName} ${user.lastName}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: () => setUsers(users.filter((u) => u.id !== user.id)),
        },
      ]
    );
  };

  const handleSave = () => {
    if (editingUser) {
      setUsers(
        users.map((u) => (u.id === editingUser.id ? { ...u, ...form } : u))
      );
    } else {
      const newId = Math.max(...users.map((u) => u.id)) + 1;
      setUsers([...users, { id: newId, ...form }]);
    }
    addEditBottomSheetRef.current.dismiss();
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        setSelectedUser(item);
        bottomSheetRef.current.present();
      }}
    >
      <View
        borderWidth={1}
        borderColor="#ccc"
        padding={10}
        marginVertical={5}
        borderRadius={8}
      >
        <XStack justifyContent="space-between">
          <View>
            <Image
              width={50}
              height={50}
              borderRadius={25}
              source={{
                uri:
                  item.image_url || "https://reactnative.dev/img/tiny_logo.png",
              }}
              alt="avatar"
            />
          </View>
          <View>
            <Text fontSize={16} fontWeight="bold" color={"black"}>
              {item.firstName} {item.lastName}
            </Text>
            <Text color={"#888"}>Member ID: {item.memberId}</Text>
            <Text color={"#888"}>Email: {item.email}</Text>
            <Text color={"#888"}>Telephone: {item.telephone}</Text>
          </View>
        </XStack>
        <XStack justifyContent="space-between" marginTop={10}>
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
      </View>
    </TouchableOpacity>
  );

  return (
    <View flex={1} marginTop={50} paddingHorizontal={10}>
      <GestureHandlerRootView>
        <BottomSheetModalProvider>
          <XStack
            justifyContent="space-between"
            alignItems="center"
            marginBottom={20}
          >
            <Text color={"black"} fontSize={20} fontWeight="bold">
              Members
            </Text>
            <Button onPress={handleAdd}>
              <Text color={"white"}>Add Member</Text>
            </Button>
          </XStack>
          <Input
            placeholder="Search by name or email"
            value={searchText}
            onChangeText={setSearchText}
            marginBottom={10}
          />
          <FlatList
            data={filteredUsers}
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
                  {editingUser ? "Edit Member" : "Add Member"}
                </Text>
                <Button onPress={() => addEditBottomSheetRef.current.dismiss()}>
                  Close
                </Button>
              </XStack>
              <ScrollView>
                <YStack space="$4">
                  <Input
                    placeholder="Member ID"
                    value={form.memberId}
                    onChangeText={(text) =>
                      setForm({ ...form, memberId: text })
                    }
                  />
                  <Input
                    placeholder="First Name"
                    value={form.firstName}
                    onChangeText={(text) =>
                      setForm({ ...form, firstName: text })
                    }
                    width={"100%"}
                  />
                  <Input
                    placeholder="Last Name"
                    value={form.lastName}
                    onChangeText={(text) =>
                      setForm({ ...form, lastName: text })
                    }
                  />
                  <Input
                    placeholder="Email"
                    value={form.email}
                    onChangeText={(text) => setForm({ ...form, email: text })}
                  />
                  <Input
                    placeholder="Telephone"
                    value={form.telephone}
                    onChangeText={(text) =>
                      setForm({ ...form, telephone: text })
                    }
                  />
                  {editingUser && (
                    <>
                      <Input
                        placeholder="Occupation"
                        value={form.occupation}
                        onChangeText={(text) =>
                          setForm({ ...form, occupation: text })
                        }
                      />
                      <Input
                        placeholder="Residence"
                        value={form.residence}
                        onChangeText={(text) =>
                          setForm({ ...form, residence: text })
                        }
                      />
                      <Input
                        placeholder="Gender"
                        value={form.gender}
                        onChangeText={(text) =>
                          setForm({ ...form, gender: text })
                        }
                      />
                      <Input
                        placeholder="Image URL"
                        value={form.image_url}
                        onChangeText={(text) =>
                          setForm({ ...form, image_url: text })
                        }
                      />
                      <Button onPress={pickImage}>Pick Image</Button>
                    </>
                  )}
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
          <BottomSheetModal
            ref={bottomSheetRef}
            index={1}
            snapPoints={snapPoints}
          >
            <BottomSheetView style={{ flex: 1, padding: 20 }}>
              {selectedUser && (
                <ScrollView>
                  <YStack space="$4">
                    <Image
                      width={100}
                      height={100}
                      borderRadius={50}
                      source={{
                        uri:
                          selectedUser.image_url ||
                          "https://reactnative.dev/img/tiny_logo.png",
                      }}
                      alt="avatar"
                      marginHorizontal={"auto"}
                    />
                    <Text
                      fontSize={18}
                      fontWeight="bold"
                      color={"black"}
                      textAlign="center"
                    >
                      {selectedUser.firstName} {selectedUser.lastName}
                    </Text>
                    <Text color={"black"}>
                      Member ID: {selectedUser.memberId}
                    </Text>
                    <Text color={"black"}>Email: {selectedUser.email}</Text>
                    <Text color={"black"}>
                      Telephone: {selectedUser.telephone}
                    </Text>
                    <Text color={"black"}>
                      Occupation: {selectedUser.occupation}
                    </Text>
                    <Text color={"black"}>
                      Residence: {selectedUser.residence}
                    </Text>
                    <Text color={"black"}>Gender: {selectedUser.gender}</Text>
                    <XStack alignItems="center" space="$2">
                      <Text color={"black"}>Admin:</Text>
                      <Switch
                        size="$4"
                        checked={selectedUser.is_staff}
                        onCheckedChange={(checked) => {
                          setUsers(
                            users.map((u) =>
                              u.id === selectedUser.id
                                ? { ...u, is_staff: checked }
                                : u
                            )
                          );
                          setSelectedUser({
                            ...selectedUser,
                            is_staff: checked,
                          });
                        }}
                      />
                    </XStack>
                  </YStack>
                </ScrollView>
              )}
            </BottomSheetView>
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </View>
  );
}
