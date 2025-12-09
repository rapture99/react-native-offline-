import React from "react";
import { StyleSheet, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { Card, Text } from "react-native-paper";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
export default function PieGraph() {
  const pieData = [
    { value: 47, color: "#009FFF", gradientCenterColor: "#006DFF", focused: true },
    { value: 40, color: "#93FCF8", gradientCenterColor: "#3BE9DE" },
    { value: 16, color: "#BDB2FA", gradientCenterColor: "#8F80F3" },
    { value: 3, color: "#FFA5BA", gradientCenterColor: "#FF7F97" },
  ];

  const renderDot = (color: string) => (
    <View style={[styles.dot, { backgroundColor: color }]} />
  );

  const renderLegendComponent = () => (
    <View>
      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          {renderDot("#006DFF")}
          <Text style={styles.legendText}>Excellent: 47%</Text>
        </View>
        <View style={styles.legendItem}>
          {renderDot("#8F80F3")}
          <Text style={styles.legendText}>Okay: 16%</Text>
        </View>
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          {renderDot("#3BE9DE")}
          <Text style={styles.legendText}>Good: 40%</Text>
        </View>
        <View style={styles.legendItem}>
          {renderDot("#FF7F97")}
          <Text style={styles.legendText}>Poor: 3%</Text>
        </View>
      </View>
    </View>
  );

  return (
    <Card style={styles.card}>
      <Text style={styles.title}>Inspections</Text>
      <PieChart
        donut
        showGradient
        sectionAutoFocus
        innerRadius={80}
        focusOnPress
        innerCircleColor={"#232B5D"}
        data={pieData}
        centerLabelComponent={() => (
          <View style={styles.centerLabel}>
            <Text style={styles.centerLabelText}>47%</Text>
            <Text style={styles.centerLabelSubText}>Excellent</Text>
          </View>
        )}
      />
      {renderLegendComponent()}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: wp("4%"), // left/right margin = 4% of screen width
    marginVertical: hp("0.5%"), // top/bottom margin = 1.5% of screen height
    padding: wp("2%"),
    backgroundColor: "#ffffff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',

  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#111",
  },
  legendRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    width: 120,
    marginRight: 20,
  },
  legendText: {
    color: "#111", // was 'white' (invisible on white card)
    marginLeft: 10,
  },
  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  centerLabel: {
    justifyContent: "center",
    alignItems: "center",
  },
  centerLabelText: {
    fontSize: 22,
    color: "white",
    fontWeight: "bold",
  },
  centerLabelSubText: {
    fontSize: 14,
    color: "white",
  },
});
