import { LineChart, BarChart } from "react-native-chart-kit";
import { Dimensions, View, Text } from "react-native";
import { useEffect, useState } from "react";

const Chart = ({ chartData }) => {
  const screenWidth = Dimensions.get("window").width;

  const [dataz, setData] = useState([]);
  const [label, setLabel] = useState([]);

  useEffect(() => {
    if (!chartData || !Array.isArray(chartData)) {
      console.error("Invalid chartData format:", chartData);
      return;
    }

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const newData = [];
    const newLabels = [];

    chartData.forEach(({ total_amount, month }) => {
      if (
        typeof total_amount === "string" ||
        typeof total_amount === "number"
      ) {
        newData.push(Number(total_amount));
      }

      if (typeof month === "number" && month >= 1 && month <= 12) {
        newLabels.push(monthNames[month - 1]);
      } else if (typeof month === "string" && !isNaN(parseInt(month, 10))) {
        const monthNumber = parseInt(month, 10);
        if (monthNumber >= 1 && monthNumber <= 12) {
          newLabels.push(monthNames[monthNumber - 1]);
        }
      }
    });

    setData(newData);
    setLabel(newLabels);
  }, [chartData]);

  const data = {
    labels: label,
    datasets: [
      {
        data: dataz,
        color: (opacity = 1) => `rgba(88, 158, 35, ${opacity})`, // Line color
        strokeWidth: 3,
        withDots: true,
      },
    ],
    legend: ["Savings in 000 / month"],
  };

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

  if (dataz.length === 0 || label.length === 0) {
    return (
      <View style={{ padding: 20 }}>
        <Text>No data available to display the chart.</Text>
      </View>
    );
  }

  return (
    <LineChart
      data={data}
      width={screenWidth - 20} // small padding
      height={250}
      chartConfig={chartConfig}
      bezier
      style={{
        marginVertical: 8,
        borderRadius: 16,
      }}
      formatYLabel={(value) => `${Number(value / 1000).toLocaleString()}k`}
    />
  );
};

export const BarChartComponent = ({ data }) => {
  const screenWidth = Dimensions.get("window").width;

  const chartConfig = {
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#e6f0d4",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(15, 15, 15, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    strokeWidth: 3,
    useShadowColorFromDataset: false,
    fillShadowGradient: "#589E23",
    fillShadowGradientOpacity: 1,
    propsForLabels: {
      fontSize: 12,
    },
  };

  return (
    <BarChart
      data={data}
      width={screenWidth - 40}
      height={220}
      chartConfig={chartConfig}
      style={{
        marginVertical: 8,
        borderRadius: 16,
      }}
      showValuesOnTopOfBars
      fromZero
    />
  );
};

export default Chart;
