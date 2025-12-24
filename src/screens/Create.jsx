import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import { SafeAreaView } from "react-native-safe-area-context";

const Create = ({ navigation, route }) => {
  const [amount, setAmount] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState({
    name: "Food",
    icon: "🍔",
  });
  const keyboardType = Platform.OS === "android" ? "numeric" : "number-pad";
  const { addExpense } = useExpense();

  useEffect(() => {
    if (route.params?.category) {
      setCategory(route.params.category);
    }
  }, [route.params?.category]);
  const handleAddExpense = () => {
    if (!amount || !title || !category) {
      Alert.alert("Please fill all the fields");
      return;
    }
    addExpense({
      amount: parseFloat(amount),
      title,
      category: category.name || "Other",
      icon: category.icon || "❓",
      color: category.color || "#000000",
    });
    navigation.goBack();
    setAmount(null);
    setTitle("");
    setCategory({
      name: "Food",
      icon: "🍔",
      color: "#FFD700",
    });
  };

  const handleCategoryPress = () => {
    navigation.navigate("Category");
  };
  return (
    <SafeAreaView className="flex-1 mx-5 pt-5">
      <ScrollView>
        <Text className="text-3xl font-bold">Add New Expense</Text>
        <Text className="text-gray-500 mt-2 mb-10 text-lg">
          Enter the details of your expense here to track your spending.
        </Text>

        <View className="mb-5">
          <Text className="text-lg font-semibold mb-2">Enter Amount</Text>
          <TextInput
            placeholder="$0.00"
            className="border border-gray-300 pt-3 pb-5 px-4 rounded-xl text-lg"
            value={amount}
            onChangeText={(text) => setAmount(text)}
            keyboardType={keyboardType}
          />
        </View>
        <View className="mb-5">
          <Text className="text-lg font-semibold mb-2">Title</Text>
          <TextInput
            placeholder="What was this for?"
            className="border border-gray-300 pt-3 pb-5 px-4 rounded-xl text-lg"
            value={title}
            onChangeText={(text) => setTitle(text)}
          />
        </View>
        <View className="mb-5">
          <Text className="text-lg font-semibold mb-2">Category</Text>
          <Pressable
            className="border border-gray-300  p-4 rounded-xl text-lg"
            onPress={handleCategoryPress}
          >
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center gap-2">
                <Text className="text-lg text-gray-400">{category.icon}</Text>
                <Text className="text-lg text-gray-400">{category.name}</Text>
              </View>
              <Text className="text-lg text-gray-400">&gt;</Text>
            </View>
          </Pressable>
        </View>
        <Pressable
          className="bg-black rounded-2xl p-4 items-center"
          onPress={handleAddExpense}
        >
          <Text className="text-white text-lg font-bold">Add Expense</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Create;

const styles = StyleSheet.create({});
