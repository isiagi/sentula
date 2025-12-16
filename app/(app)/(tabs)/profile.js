import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useContext } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { AuthContext } from "../../store/ctx";
import { router } from "expo-router";
import useGetById from "../../hooks/useGetById";
import { DataContext } from "../../store/dataCtx";
import Spinner from "react-native-loading-spinner-overlay";
import { Form, styled, Button, AlertDialog, YStack, XStack } from "tamagui";
import {
  verticalScale as vs,
  horizontalScale as hs,
  moderateScale as ms,
} from "../../components/ui/Metrics";
import BASEAPI from "../../utils/api/authBase";

const CustomButton = styled(Button, {
  backgroundColor: "#f87171", // Change this to your desired color
  borderRadius: 8,
  padding: 12,
});

const Page = () => {
  const authCtx = useContext(AuthContext);
  const { authId } = useContext(AuthContext);

  const [data, isLoading] = useGetById("user_profile/profile", authId);

  const { userData, isDataLoading } = useContext(DataContext);

  // if (isLoading)
  //   return (
  //     <View className="flex-1 justify-center items-center">
  //       <ActivityIndicator size={"large"} />
  //     </View>
  //   );

  const image_url = data[0] && data[0].image_url;

  const handleAccountDelete = async () => {
    Alert.alert(
      "Delete Account",
      "Are sure to delete your account!",
      [
        {
          text: "Delete",
          onPress: async () => {
            await BASEAPI.delete(`auth/delete_password/`);
            authCtx.logout();
          },
          style: "default",
        },
        {
          text: "Cancel",
          onPress: () => Alert.alert("Account not deleted"),
          style: "cancel",
        },
      ],
      {
        cancelable: true,
        onDismiss: () => Alert.alert("Account not deleted"),
      }
    );
  };

  return (
    <ScrollView className="flex-1">
      <StatusBar backgroundColor={"#fff"} />
      <Spinner
        visible={isLoading}
        textContent={"Loading..."}
        textStyle={{ color: "#FFF" }}
      />
      <SafeAreaView>
        <View
          style={{ marginTop: vs(30) }}
          className="flex-row justify-between items-center"
        >
          <TouchableOpacity
            onPress={() => router.push("editProfile")}
            style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
            className="bg-[#589E23] w-[100px]  mx-5 rounded-xl"
          >
            <Text
              style={{ fontSize: ms(15) }}
              className="text-center  text-white"
            >
              Edit Profile
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="mr-5" onPress={() => authCtx.logout()}>
            <FontAwesome size={35} name="sign-out" color={"#f87171"} />
          </TouchableOpacity>
        </View>
        <View
          style={{ paddingTop: vs(35), paddingBottom: vs(35) }}
          className="items-center"
        >
          <View className="text-center items-center">
            <Image
              style={{ width: hs(100), height: vs(100), borderRadius: ms(25) }}
              source={{
                uri:
                  image_url ||
                  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_WWS9qIG7ewcmlbMpxnnFyMSv6dHqpVU9lQ&s",
              }}
            />
            <Text
              style={{ fontSize: ms(25), paddingTop: vs(10) }}
              className="text-slate-700"
            >
              {data[0] && data[0].user.last_name}
            </Text>
          </View>
        </View>

        <View className="flex-1 bg-white rounded-3xl  pb-10">
          <View
            style={{
              paddingTop: vs(20),
              paddingLeft: hs(20),
              paddingRight: hs(20),
              paddingBottom: vs(20),
            }}
          >
            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700 font-semibold"
              >
                Membership No. :{" "}
              </Text>
              <Text
                style={{ fontSize: ms(17) }}
                className="text-xl text-[#708090]"
              >
                {data[0] && data[0].user.username}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700 font-semibold"
              >
                First Name :{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].user.first_name}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700  font-semibold"
              >
                Last Name :{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].user.last_name}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700  font-semibold"
              >
                NIN:{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].nin}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700  font-semibold"
              >
                Email:{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].user.email}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700  font-semibold"
              >
                Place of Residence:{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].residence}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700  font-semibold"
              >
                Occupation:{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].occupation}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(10) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700  font-semibold"
              >
                Gender:{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].gender}
              </Text>
            </View>

            <View
              style={{ paddingTop: vs(10), paddingBottom: vs(20) }}
              className="flex-row justify-between"
            >
              <Text
                style={{ fontSize: ms(15) }}
                className="text-slate-700  font-semibold"
              >
                Phone:{" "}
              </Text>
              <Text style={{ fontSize: ms(17) }} className=" text-[#708090]">
                {data[0] && data[0].telephone}
              </Text>
            </View>

            <Form onSubmit={authCtx.logout}>
              <Form.Trigger asChild>
                <CustomButton
                  size="$5"
                  icon={authCtx.isLoading ? () => <Spinner /> : undefined}
                >
                  Log Out
                </CustomButton>
              </Form.Trigger>
            </Form>

            <Text className="text-xl font-bold my-10">Advanced Settings</Text>

            <Form onSubmit={handleAccountDelete}>
              <Form.Trigger asChild>
                <CustomButton
                  size="$5"
                  icon={authCtx.isLoading ? () => <Spinner /> : undefined}
                >
                  Delete Account
                </CustomButton>
              </Form.Trigger>
            </Form>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default Page;

const styles = StyleSheet.create({});
