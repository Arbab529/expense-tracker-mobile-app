import { FlatList, StyleSheet, Text, View } from "react-native";
import ExpenseItemCard from "../components/ExpenseItemCard";
import EmptyList from "../components/EmptyList";
import { useExpense } from "../context/ExpenseContext";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const { expenses } = useExpense();
  const totalSpending = expenses?.reduce(
    (acc, expense) => acc + expense.amount,
    0
  );
  return (
    <SafeAreaView className="flex-1 mx-5">
      <View className="pt-5 pb-3">
        <Text className="text-4xl font-bold">Hello 👋</Text>
        <Text className="text-xl mt-2 text-gray-500">
          Start tracking your expense easily
        </Text>
      </View>
      <View className="bg-black rounded-3xl p-6 mt-4 mb-5 items-center shadow-md">
        <Text className="text-4xl font-bold text-white">
          ${totalSpending.toFixed(2)}
        </Text>
        <Text className="text-xl mt-2 text-gray-400">Spent so far</Text>
      </View>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExpenseItemCard item={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<EmptyList />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({});
