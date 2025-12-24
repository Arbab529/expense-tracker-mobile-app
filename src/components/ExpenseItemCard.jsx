import { View, Text } from "react-native";

const ExpenseItemCard = ({ item }) => {
  return (
    <View className="bg-white my-2 p-4 rounded-lg flex-row justify-between items-center">
      <View className="flex-row items-center gap-3">
        <View className="w-12 h-12 bg-gray-100 rounded-md items-center justify-center">
          <Text>{item.icons}</Text>
        </View>
        <View>
          <Text className="text-lg font-bold">{item.title}</Text>
          <View
            className={`text-[10px] text-white px-2 py-1 rounded-full mt-1 `}
            style={{ backgroundColor: item.color }}
          >
            <Text className="text-white">{item.category}</Text>
          </View>
        </View>
      </View>
      <View className="items-end">
        <Text className="text-xl font-bold">${item.amount.toFixed(2)}</Text>
        <Text className="text-[13px] text-gray-500">{item.date}</Text>
      </View>
    </View>
  );
};

export default ExpenseItemCard;
