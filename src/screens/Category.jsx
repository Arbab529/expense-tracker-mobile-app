import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { categories } from "../utils/constant";

const Category = ({ navigation }) => {
  const handleSelectedCategory = (category) => {
    navigation.popTo("Main", { screen: "Create", params: { category } });
  };
  const renderItem = ({ item }) => (
    <Pressable
      className="flex-1 items-center m-2 bg-gray-100 rounded-md p-4"
      onPress={() => handleSelectedCategory(item)}
    >
      <Text className="text-3xl">{item.icon}</Text>
      <Text className="text-lg pt-2">{item.name}</Text>
    </Pressable>
  );
  return (
    <View className="p-5 flex-1 bg-white">
      <View className="bg-gray-200 w-10 h-10 rounded-full items-center justify-center">
        <Pressable onPress={() => navigation.goBack("Create")}>
          <Text className="text-xl">X</Text>
        </Pressable>
      </View>
      <Text className="text-3xl font-bold mt-5">Select Category</Text>
      <Text className="text-gray-500 mt-2 mb-5 text-lg">
        Please choose the category that best fits your expense.
      </Text>
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.name}
        numColumns={2}
      />
      {/* {categoryOptions.length === 0 && (
        <View className="flex-1 items-center justify-center mt-20">
          <Text className="text-6xl font-bold">📝</Text>
          <Text className="text-xl font-semibold mt-5">
            No Categories Found
          </Text>
          <Text className="text-gray-500 mt-2 text-center px-10">
            It seems there are no categories available. Please add new
            categories to get started.
          </Text>
        </View>
      )} */}
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({});
