import React from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { Card, Text } from "react-native-paper";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

const DATA = [
  { value: 250, label: "M" },
  { value: 500, label: "T", frontColor: "#4ABFF4", sideColor: "#23A7F3", topColor: "#92e6f6" },
  { value: 745, label: "W", frontColor: "#4ABFF4", sideColor: "#23A7F3", topColor: "#92e6f6" },
  { value: 320, label: "T" },
  { value: 600, label: "F", frontColor: "#4ABFF4", sideColor: "#23A7F3", topColor: "#92e6f6" },
  { value: 256, label: "S" },
  { value: 300, label: "S" },
];

const Bargraph = () => {
  const { width, height } = useWindowDimensions();

  // Card padding + breathing room
  const horizontalPadding = 16 * 2;
  const breathingRoom = 16;

  // Chart width: clamp between 220px and 90% of screen
  const chartWidth = Math.max(220, wp("90%") - horizontalPadding - breathingRoom);

  // Chart height: ~25% of screen height, capped at 300px
  const chartHeight = Math.min(hp("25%"), hp('20%'));

  // Dynamic bar width + spacing
  const numBars = DATA.length || 1;
  const totalAvailable = chartWidth - 64;
  const spacing = Math.max(8, totalAvailable / (numBars * 2));
  const barWidth = Math.max(8, (totalAvailable - spacing * numBars) / numBars);

  return (
    <Card style={styles.card}>
      <Text style={styles.title}>Inspections</Text>
      <BarChart
        width={wp("90%")}
        height={hp("20%")}
        maxValue={800}
        noOfSections={4}
        initialSpacing={spacing}
        spacing={spacing}
        barWidth={barWidth}
        barBorderRadius={4}
        frontColor="#3194a0"
        yAxisThickness={0}
        xAxisThickness={0}
        isAnimated
        isThreeD
        data={DATA}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: wp("4%"), // left/right margin = 4% of screen width
    marginVertical: hp("0.5%"), // top/bottom margin = 1.5% of screen height
    padding: wp("4%"),
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 2,

  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "#111",
    textAlign: "left",
  },
});

export default Bargraph;
