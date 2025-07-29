import { Colors } from "@/constant/Colors";

const formatDate = (date: Date) => {
  return date.toISOString().split("T")[0];
};

const formatDateLabel = (date: Date) => {
  const day = date.getDate();
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  const month = months[date.getMonth()];
  return `${day} ${month}`;
};

export const getBarData = async (username: string) => {
  const barData = [];
  const colors = [
    Colors.Blue500,
    Colors.Blue700,
    Colors.Blue400,
    Colors.Blue300,
    Colors.Blue600,
  ];

  // First, get requirements data
  let requirements: any = {};
  try {
    const reqResponse = await fetch(
      `https://nutridetect-api.vercel.app/requirement/${username}`,
      { method: "GET" }
    );
    requirements = await reqResponse.json();
  } catch (error) {
    console.error("Error fetching requirements:", error);
    // Default requirements if fetch fails
    requirements = {
      totalCalories: 2000,
      carbs: 300,
      sodium: 2300,
      fiber: 25,
      fat: 65,
    };
  }

  for (let i = 2; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateString = formatDate(date);

    try {
      const response = await fetch(
        `https://nutridetect-api.vercel.app/consumption/${username}/${dateString}/total`,
        { method: "GET" }
      );
      const data = await response.json();

      const label = i === 0 ? "Hari ini" : formatDateLabel(date);

      // Calculate percentages based on requirements
      const caloriePercentage = Math.min(
        Math.round(((data.totalCalories || 0) / (requirements.totalCalories || 2000)) * 100),
        100
      );
      const carbPercentage = Math.min(
        Math.round(((data.carbs || 0) / (requirements.carbs || 300)) * 100),
        100
      );
      const sodiumPercentage = Math.min(
        Math.round(((data.sodium || 0) / (requirements.sodium || 2300)) * 100),
        100
      );
      const fiberPercentage = Math.min(
        Math.round(((data.fiber || 0) / (requirements.fiber || 25)) * 100),
        100
      );
      const fatPercentage = Math.min(
        Math.round(((data.fat || 0) / (requirements.fat || 65)) * 100),
        100
      );

      // Add label bar for the day (calories percentage)
      barData.push({
        value: caloriePercentage,
        label: label,
        spacing: 4,
        labelWidth: 100,
        labelTextStyle: { color: Colors.Grey, textAlign: "center",  },
        frontColor: colors[0],
      });

      // Add nutrition bars: carbs, sodium, fiber, fat (as percentages)
      const nutritionPercentages = [
        carbPercentage,
        sodiumPercentage,
        fiberPercentage,
        fatPercentage,
      ];

      nutritionPercentages.forEach((percentage, index) => {
        barData.push({
          value: percentage,
          spacing: 2,
          frontColor: colors[index + 1],
        });
      });

      // Add spacing after each day except the last
      if (i > 0) {
        barData[barData.length - 1].spacing = 10;
      }
    } catch (error) {
      console.error("Error fetching data for", dateString, error);
      // Add placeholder data if fetch fails
      const label = i === 0 ? "Hari ini" : formatDateLabel(date);
      barData.push({
        value: 0,
        label: label,
        spacing: 2,
        labelWidth: 54,
        labelTextStyle: { color: Colors.Grey, textAlign: "center" },
        frontColor: colors[0],
      });

      // Add placeholder nutrition bars
      for (let j = 1; j < 5; j++) {
        barData.push({
          value: 0,
          spacing: j === 4 && i > 0 ? 10 : 2,
          frontColor: colors[j],
        });
      }
    }
  }

  return barData;
};

// Keep original export for backward compatibility, but it will be empty
export const BarData = [];
