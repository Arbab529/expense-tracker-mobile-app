import { categories } from "./constant";

export const getId = () => {
  return Date.now().toString() + Math.floor(Math.random() * 1000).toString();
};

export const getDate = () => {
  return new Date().toISOString().split("T")[0];
};

export const getCategoryColors = (color) => {
  const cat = categories?.find((category) => category.color === color);
  return cat ? cat.color : "#000000";
};

// export const pieChartDataFormatter = (expense) => {
//   if (!Array.isArray(expense) || expense.length === 0) return [];
//   const totalSpending = expense.reduce(
//     (sum, expense) => sum + expense.amount,
//     0
//   );
//   if (totalSpending === 0) return [];

//   const spendingByCategory = expense.reduce((acc, exp) => {
//     acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
//     return acc;
//   }, {});

//   const pieChartData = Object.entries(spendingByCategory)?.map(
//     (categoryName) => {
//       const amount = spendingByCategory[categoryName];
//       const percentage = Math.round((amount / totalSpending) * 100);

//       const categoryInfo = categories?.find(
//         (cat) => cat?.name === categoryName
//       );
//       return {
//         name: categoryName,
//         amount,
//         value: percentage,
//         color: categoryInfo?.color || "#808080",
//         text: `${percentage}%`,
//       };
//     }
//   );

//   return pieChartData;
// };

export const pieChartDataFormatter = (expenses = []) => {
  if (!Array.isArray(expenses) || expenses.length === 0) return [];

  const totalSpending = expenses.reduce(
    (sum, exp) => sum + Number(exp.amount || 0),
    0
  );

  if (totalSpending === 0) return [];

  // Group by category
  const spendingByCategory = expenses.reduce((acc, exp) => {
    if (!exp.category) return acc;

    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount || 0);
    return acc;
  }, {});

  // Convert to PieChart format
  return Object.entries(spendingByCategory).map(([categoryName, amount]) => {
    const percentage = Math.round((amount / totalSpending) * 100);
    const categoryInfo = categories.find((cat) => cat.name === categoryName);
    return {
      name: categoryName,
      amount,
      value: percentage,
      text: `${percentage}%`,
      label: categoryName,
      color: categoryInfo?.color || "#808080",
    };
  });
};
