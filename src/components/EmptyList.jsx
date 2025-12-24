import { View, Text } from "react-native";

const EmptyList = ({
  title = "No expenses yet",
  message = "Add your first expense to get started",
}) => {
  return (
    <View className="flex-1 items-center justify-center mt-20">
      <Text className="text-6xl font-bold">📝</Text>
      <Text className="text-2xl font-bold">{title}</Text>
      <Text className="text-lg text-gray-500 mt-2">{message}</Text>
    </View>
  );
};

export default EmptyList;
