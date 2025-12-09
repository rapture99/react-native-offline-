import React, { memo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Card, Chip, ProgressBar, Text } from "react-native-paper";
import { heightPercentageToDP, widthPercentageToDP } from "react-native-responsive-screen";
interface ExpandableCardProps {
    inspection?: any;
    setSelectedInspection: (v: any) => void;
    setCurrentInspection: (v: any) => void;
    openSheet: () => void;
}

const ExpandableCard: React.FC<ExpandableCardProps> = memo(
    ({ inspection, setSelectedInspection, setCurrentInspection, openSheet }) => {
        const insp = inspection || {};

        const progress = insp.progress ?? 0;
        const isSendForReview = insp.isSendForReview ?? false;
        const isReviewCompleted = insp.isReviewCompleted ?? false;

        const handlePress = () => {
            if (inspection) {
                setSelectedInspection(inspection);
                setCurrentInspection(inspection);
                openSheet();
            }
        };

        // Render placeholder if inspection is missing
        if (!inspection) {
            return (
                <Card mode="outlined" style={[styles.ecard, { opacity: 0.5 }]}>
                    <View style={{ padding: 16 }}>
                        <Text style={{ fontStyle: "italic", color: "#888" }}>
                            Inspection data not available
                        </Text>
                    </View>
                </Card>
            );
        }

        return (
            <Card mode='elevated' style={styles.ecard}>
                <Pressable onPress={handlePress}>
                    <View style={styles.row}>
                        <View style={[styles.leftBlock, { borderRadius: 12 }]}>
                            {progress === "100" && !isSendForReview && !isReviewCompleted ? (
                                <Chip style={styles.inProgressChip} mode="outlined">
                                    <Text style={styles.inProgressText}>{inspection.isPIQ ? "P" : "S"}</Text>
                                </Chip>
                            ) : inspection.isSendForReview && !inspection.isReviewCompleted ? (
                                <Text style={styles.reviewText}>{inspection.isPIQ ? "P" : "S"}</Text>
                            ) : inspection.isReviewCompleted && inspection.isSendForReview ? (
                                <Text style={styles.completedText}>{inspection.isPIQ ? "P" : "S"}</Text>
                            ) : (
                                <Chip style={styles.inProgressChip} mode="outlined">
                                    <Text style={styles.inProgressText}>{inspection.isPIQ ? "P" : "S"}</Text>
                                </Chip>
                            )}
                        </View>

                        <View style={styles.main}>
                            <View style={styles.headerLine}>
                                <Text numberOfLines={1} style={styles.name}>
                                    {inspection.inspectionName ?? "-"}
                                </Text>
                                <Text style={styles.idText}>#{inspection.inspectionId ?? "-"}</Text>
                            </View>

                            <View style={styles.progressWrap}>
                                <ProgressBar
                                    progress={Number(inspection.progress)}
                                    animatedValue={Number(inspection.progress)}
                                    style={{ backgroundColor: "#eeeeee" }}
                                    color="#3194A0"
                                />
                                <View style={styles.progressLabels}>
                                    <Text style={styles.progressLabel}>
                                        Total Observation: {inspection.totalObservations || 0}
                                    </Text>
                                    <Text style={styles.progressLabel}>
                                        Open Observation: {inspection.openObservtaion || 0}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </Pressable>
            </Card>
        );
    }
);

export default ExpandableCard;

// --- example styles ---
const styles = StyleSheet.create({
    ecard: { margin: heightPercentageToDP('1%'), padding: heightPercentageToDP('1%'), borderWidth: 0 },
    row: { flexDirection: "row" },
    leftBlock: { width: widthPercentageToDP(10), justifyContent: 'flex-start', alignItems: "center" },
    main: { flex: 1 },
    headerLine: { flexDirection: "row", justifyContent: "space-between" },
    name: { fontWeight: ("700"), fontSize: heightPercentageToDP('1.4%') },
    idText: { fontWeight: "400", color: "#555" },
    progressWrap: { marginTop: 6 },
    progressLabels: { flexDirection: "row", gap: 20, marginTop: 10 },
    progressLabel: { fontSize: 12 },
    inProgressChip: { backgroundColor: "#ffd16648", borderColor: "#f5be3e", height: heightPercentageToDP('4%'), justifyContent: 'center' },
    inProgressText: { fontWeight: "700", fontSize: heightPercentageToDP('1.4%') },
    reviewText: { fontWeight: "800" },
    completedText: { fontWeight: "800" },
});
