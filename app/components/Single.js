import {
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from "react-native";
import React, { useEffect, useState, useRef, useMemo } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";

// import SavingInterest from "./SavingInterest";
import Bottom from "./ui/bottomSheet/BottomSheet";
import { router, usePathname } from "expo-router";
import {
  verticalScale as vs,
  moderateScale as ms,
  horizontalScale as hs,
} from "./ui/Metrics";

import * as FileSystem from "expo-file-system/legacy";
import { Directory, File } from "expo-file-system";
import { shareAsync } from "expo-sharing";
import BASEAPI from "../utils/api/authBase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Button, styled, Input } from "tamagui";
import { Download } from "@tamagui/lucide-icons";
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const CustomButton = styled(Button, {
  backgroundColor: "#facc15", // Change this to your desired color
});

const Page = ({ title, data, isLoading }) => {
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const addBottomSheetRef = useRef(null);
  const addSnapPoints = useMemo(() => ["90%"], []);
  const [form, setForm] = useState({
    amount: "",
    remaining_amount: "",
    member_id: "",
    date_of_payment: "",
  });

  const tabPath = usePathname();
  console.log(tabPath, "tabPath");

  const toRoute =
    tabPath === "/loan/payment" || tabPath === "/saving/wagumbulizi"
      ? tabPath.split("/")[2]
      : tabPath.split("/")[1];

  useEffect(() => {
    if (data && data.length > 0) {
      // if toRoute is loan,then use curr.remaining_amount

      // if toRoute is saving,then use curr.amount
      console.log(data, "data");
      const total = data.reduce(
        (acc, curr) =>
          acc +
          parseFloat(toRoute === "loan" ? curr.remaining_amount : curr.amount),
        0
      );
      setTotalAmount(total);
    } else {
      setTotalAmount(0);
    }
  }, [data]);

  // currency format
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "UGX",
  });

  console.log(totalAmount, "total amount");

  const downloadFromApi = async () => {
    console.log("Download started");
    const filename = `${toRoute}.pdf`;

    // Get auth token from AsyncStorage
    const token = await AsyncStorage.getItem("authToken");

    // Check if token exists
    if (!token) {
      console.error("No auth token found.");
      return;
    }

    console.log("Token retrieved:", token);

    const localhost = Platform.OS === "android" ? "10.0.2.2" : "127.0.0.1";
    setLoading(true);
    console.log("Loading state set to true");

    try {
      const downloadResumable = FileSystem.createDownloadResumable(
        `https://backend.onrender.com/api/pdfs/${toRoute}/`,
        FileSystem.documentDirectory + filename,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      const result = await downloadResumable.downloadAsync();

      console.log("Download result:", result);

      await save(result.uri, filename, "application/pdf");
    } catch (error) {
      console.error("Error during download:", error);
      setLoading(false);
      return;
    }

    // try {
    //   const result = await FileSystem.downloadAsync(
    //     `https://agalyawamm-backend.onrender.com/api/pdfs/${toRoute}/`,
    //     FileSystem.documentDirectory + filename,
    //     {
    //       headers: {
    //         Authorization: `Token ${token}`,
    //       },
    //     }
    //   );
    //   console.log("Download result:", result);
    //   save(result.uri, filename, "application/pdf");
    // } catch (error) {
    //   console.error("Error during download:", error);
    //   setLoading(false);
    //   return;
    // }

    setLoading(false);
    console.log("Loading state set to false");
  };

  const save = async (uri, filename, mimetype) => {
    if (Platform.OS === "android") {
      const permissions =
        await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
      if (permissions.granted) {
        const base64 = await FileSystem.readAsStringAsync(uri, {
          encoding: FileSystem.EncodingType.Base64,
        });
        await FileSystem.StorageAccessFramework.createFileAsync(
          permissions.directoryUri,
          filename,
          mimetype
        )
          .then(async (uri) => {
            await FileSystem.writeAsStringAsync(uri, base64, {
              encoding: FileSystem.EncodingType.Base64,
            });
          })
          .catch((error) => {
            console.log(error);
          });
      } else {
        console.log("Permission denied");
        shareAsync(uri);
      }
    } else {
      await shareAsync(uri);
    }
  };

  const handleAdd = () => {
    setForm({
      amount: "",
      remaining_amount: "",
      member_id: "",
      date_of_payment: "",
    });
    addBottomSheetRef.current.present();
  };

  const handleSave = () => {
    // Here you would typically send the data to the API
    console.log("Saving:", form);
    addBottomSheetRef.current.dismiss();
  };

  return (
    <View className="flex-1 overflow-hidden">
      <StatusBar barStyle={"dark-content"} />
      <View style={{ marginBottom: vs(50) }} className=" flex">
        <View
          style={{ marginTop: vs(30), marginBottom: vs(30) }}
          className="flex-row justify-between items-center px-5"
        >
          <Text style={{ fontSize: ms(25) }} className="text-slate-700">
            Your {title}
          </Text>
          <Button onPress={handleAdd}>Add New</Button>
        </View>

        <View
          style={{ paddingTop: vs(20), paddingBottom: vs(20) }}
          className="bg-[#589E23] self-center overflow-hidden w-[65%] mx-auto my-0 rounded-tl-3xl rounded-tr-lg rounded-br-3xl"
        >
          <View className="flex-row justify-center items-center ">
            <View>
              <Text
                style={{ fontSize: ms(15) }}
                className="text-white text-center"
              >
                {title !== "Loans" ? `${title} Total` : `${title} Balance`}
              </Text>
              <Text
                style={{ fontSize: ms(25), marginTop: vs(5) }}
                className="text-white"
              >
                {/* currency */}
                {formatter.format(totalAmount)}
              </Text>
            </View>
            {/* <View className="">
              {toRoute === "loan" && (
                <Button className="h-fit" title="Get Loan">
                  Get Loan
                </Button>
              )}
            </View> */}
          </View>
        </View>
      </View>
      {/* <Button title="Download From API" onPress={downloadFromApi} /> */}
      {/* <SavingInterest /> */}

      {/* <Link href="/">Home</Link> */}
      <View
        style={{
          paddingBottom: vs(20),
          paddingTop: vs(20),
          paddingLeft: hs(20),
          paddingRight: hs(20),
        }}
        className=" flex-row justify-between items-center bg-white rounded-tr-[30px] rounded-tl-[30px]"
      >
        <View>
          <Text style={{ fontSize: ms(20) }} className=" text-slate-700">
            Previous {title}
          </Text>
          <Text
            style={{ fontSize: ms(15), paddingTop: vs(5) }}
            className="text-[#708090]"
          >
            Today, {new Date().toLocaleDateString("en-US")}
          </Text>
        </View>
        <View>
          {/* <Pressable
            onPress={() =>
              router.navigate(
                `/(tabs)/${
                  tabPath === "/loan/payment" ? "loan" : toRoute
                }/transaction`
              )
            }
            style={({ pressed }) => [
              {
                backgroundColor: pressed ? "red" : "white",
              },
              { padding: 6, borderRadius: 4 },
            ]}
          >
            <Text
              style={{ fontSize: ms(15) }}
              className="text-yellow-400 underline "
            >
              View All
            </Text>
          </Pressable> */}
          <CustomButton
            iconAfter={Download}
            size="$4"
            onPress={downloadFromApi}
            color={`${loading ? "gray" : "#589E23"}`}
          >
            {`${
              !loading
                ? `${toRoute.charAt(0).toUpperCase() + toRoute.slice(1)} Pdf`
                : "Loading..."
            }`}
          </CustomButton>
        </View>
      </View>
      <Bottom data={data} isLoading={isLoading} />
      <BottomSheetModal
        ref={addBottomSheetRef}
        index={0}
        snapPoints={addSnapPoints}
      >
        <BottomSheetView style={{ flex: 1, padding: 20 }}>
          <View className="flex-row justify-between items-center mb-5">
            <Text fontSize={20} fontWeight="bold">
              Add New {title.slice(0, -1)}
            </Text>
            <Button onPress={() => addBottomSheetRef.current.dismiss()}>
              Close
            </Button>
          </View>
          <ScrollView>
            <View className="space-y-4">
              <Input
                placeholder="Amount"
                value={form.amount}
                onChangeText={(text) => setForm({ ...form, amount: text })}
                keyboardType="numeric"
              />
              {toRoute === "loan" && (
                <Input
                  placeholder="Remaining Amount"
                  value={form.remaining_amount}
                  onChangeText={(text) =>
                    setForm({ ...form, remaining_amount: text })
                  }
                  keyboardType="numeric"
                />
              )}
              <Input
                placeholder="Member ID"
                value={form.member_id}
                onChangeText={(text) => setForm({ ...form, member_id: text })}
              />
              {toRoute === "loan" && (
                <Input
                  placeholder="Date of Payment"
                  value={form.date_of_payment}
                  onChangeText={(text) =>
                    setForm({ ...form, date_of_payment: text })
                  }
                />
              )}
              <View className="flex-row justify-between mt-5">
                <Button onPress={() => addBottomSheetRef.current.dismiss()}>
                  Cancel
                </Button>
                <Button onPress={handleSave}>Save</Button>
              </View>
            </View>
          </ScrollView>
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
};

export default Page;
