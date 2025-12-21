import { Text, View, ScrollView } from "tamagui";
import { Dimensions } from "react-native";
import { useEffect, useState } from "react";
import Chart, { BarChartComponent } from "../../../components/ui/chart/Chart";
import useFetchMultiple from "../../../hooks/useFetchHome";
import Spinner from "react-native-loading-spinner-overlay";
import { BarChart, PieChart } from "react-native-chart-kit";

export default function Reports() {
  const screenWidth = Dimensions.get("window").width;

  const url = [{ url: "saving/" }, { url: "saving/data/" }];

  const [dataz, isLoading, error] = useFetchMultiple(url);

  const chartData = dataz[dataz.length - 1];

  // Calculate total savings
  const savingTotal = dataz[0] && dataz[1];
  const savings =
    savingTotal &&
    savingTotal.reduce((acc, curr) => acc + parseFloat(curr.amount), 0);

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "UGX",
  });

  if (isLoading) {
    return (
      <Spinner
        visible={isLoading}
        textContent={"Loading..."}
        textStyle={{ color: "#FFF" }}
      />
    );
  }

  // Bar chart data for member contributions
  const barChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        data: [20, 25, 22, 28, 30, 35],
      },
    ],
  };

  // Pie chart data for savings distribution
  const pieChartData = [
    {
      name: "Regular Savings",
      population: 60,
      color: "#589E23",
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    },
    {
      name: "Emergency Fund",
      population: 25,
      color: "#fde047",
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    },
    {
      name: "Investment",
      population: 15,
      color: "#3b82f6",
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    },
  ];

  const chartConfig = {
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#e6f0d4",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(15, 15, 15, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    strokeWidth: 3,
    useShadowColorFromDataset: true,
    propsForDots: {
      r: "4",
      strokeWidth: "2",
      stroke: "#589E23",
    },
    propsForBackgroundLines: {
      stroke: "#d3d3d3",
      strokeDasharray: "3",
    },
  };

  return (
    <ScrollView>
      <View padding={20}>
        <Text color={"black"} fontSize={24} fontWeight="bold" marginBottom={20}>
          Reports
        </Text>

        <Text
          fontSize={18}
          color={"black"}
          fontWeight={"bold"}
          marginBottom={10}
        >
          Monthly Savings Trend
        </Text>
        <Chart chartData={chartData} />

        <Text color={"black"} fontSize={18} marginTop={30} marginBottom={10}>
          Member Participation Trends
        </Text>
        <BarChartComponent data={barChartData} />
      </View>
    </ScrollView>
  );
}
