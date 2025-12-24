import { FlatList, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { useExpense } from "../context/ExpenseContext";
import { pieChartDataFormatter } from "../utils/helper";
import { SafeAreaView } from "react-native-safe-area-context";

const Insights = () => {
  const { expenses } = useExpense();
  const data = pieChartDataFormatter(expenses);

  const itemList = ({ item }) => (
    <View
      className="flex-row justify-between items-center mt-4 p-4 rounded-lg"
      style={{ backgroundColor: item.color }}
    >
      <Text className="text-lg">{item.name}</Text>
      <View className="items-end">
        <Text className="font-bold text-lg">${item.amount}</Text>
        <Text className="font-bold text-lg">{item.value}%</Text>
      </View>
    </View>
  );
  return (
    <SafeAreaView className="flex-1 mx-5">
      <Text className="text-3xl font-bold mb-5 text-center text-black">
        Spending Insights
      </Text>
      <View className="items-center">
        <PieChart donut data={data} showText textColor="black" />
      </View>
      <View className="bg-white mt-5 p-4 rounded-lg shadow-sm shadow-gray-300 flex-1">
        <FlatList
          data={data}
          renderItem={itemList}
          keyExtractor={(item) => item.name}
        />
      </View>
    </SafeAreaView>
  );
};

export default Insights;
