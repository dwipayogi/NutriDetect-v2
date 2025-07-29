import React from "react";
import { BarChart } from "react-native-gifted-charts";
import { View, Text } from "react-native";

import { Colors } from "@/constant/Colors";

export default function Bar({ data }: { data: any }) {
  return (
      <BarChart
        data={data}
        barWidth={15}
        spacing={42}
        roundedTop
        roundedBottom
        xAxisThickness={0}
        yAxisThickness={0}
        yAxisTextStyle={{ color: Colors.Grey, marginLeft: 10 }}
        noOfSections={4}
        renderTooltip={(item: any, index: any) => {
          return (
            <View
              style={{
                backgroundColor: Colors.Blue200,
                paddingHorizontal: 6,
                paddingVertical: 4,
                borderRadius: 4,
                marginLeft: 0,
              }}>
              <Text>{item.value}</Text>
            </View>
          );
        }}
      />
  );
}
