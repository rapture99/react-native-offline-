import { useInspection } from "@/contexts/InspectionContext";
import { useUser } from "@/contexts/UserContext";
import { inspectionAttachments } from "@/services/SireService";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Text } from "react-native-paper";
import { readLogs } from "../applog";

// import { handleDownload } from "@/utils/helper";

type Attachment = {
    id: number;
    attachmentType: string;
    url: string;
    fileName: string;
};

type HumanResponse = {
    id: number;
    selectedOption: string;
    selectedRank: string;
    Attachment: Attachment[];
};

type QuestionData = {
    questionNo: string;
    question: string;
    Attachment: Attachment[];
    HumanResponse?: HumanResponse[];
    hardwareObservation?: any[];
    processObservation?: any[];
};

export default function ViewInspectionAttachments() {
    const { currentInspection } = useInspection();
    const { user } = useUser()
    if (!currentInspection) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#3194a0" />
                <Text style={{ marginTop: 2 }}>Loading inspection data…</Text>

            </View>
        );
    }
    const inspectionId = currentInspection.inspectionId ?? currentInspection.inspection_id ?? null
    const checklistId = user?.checklistId ?? currentInspection.checklist_id ?? null;
    const companyId = user?.companyId ?? null;
    const [attachmentData, setAttachmentData] = useState<QuestionData[]>([]);
    const [loading, setLoading] = useState(true);
    const [log, setLog] = useState([]);

    const handleAttachments = async () => {
        if (!inspectionId || !checklistId || !companyId) return;
        try {
            setLoading(true);
            const response = await inspectionAttachments(inspectionId, checklistId, companyId);
            if (response.success) {
                setAttachmentData(response.data);
            }
        } catch (err) {
            console.error("Error fetching attachments", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        handleAttachments();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text>Loading attachments...</Text>
            </View>
        );
    }

    if (attachmentData.length === 0) {
        return (
            <View style={styles.center}>
                <Text>No Attachments found</Text>
                <Text>There are no uploaded files or associated attachments.</Text>
            </View>
        );
    }

    const handleDownload = (url: string, fileName: string) => { }
    return (
        <ScrollView style={styles.container}>


            {/* {attachmentData.map((item, idx) => (
                <List.Section key={idx}>
                    <List.Accordion
                        title={`${item.questionNo}: ${item.question}`}
                        titleStyle={{ fontWeight: "bold" }}
                        style={styles.accordion}
                        left={props => <MaterialCommunityIcons {...props} name="file" size={22} />}
                    >
                     
                        {item.Attachment?.length > 0 && (
                            <Card style={styles.card}>
                                <Text style={styles.subTitle}>Attachments</Text>
                                <View style={styles.attachmentWrap}>
                                    {item.Attachment.map(att => (
                                        <TouchableOpacity
                                            key={att.id}
                                            style={styles.attachmentBox}
                                            onPress={() => handleDownload(att.url, att.fileName)}
                                        >
                                            {att.attachmentType.startsWith("image/") ? (
                                                <Image source={{ uri: att.url }} style={styles.image} />
                                            ) : att.attachmentType.includes("pdf") ? (
                                                <MaterialCommunityIcons name="file-pdf-box" size={40} color="red" />
                                            ) : (
                                                <MaterialCommunityIcons name="file-excel-box" size={40} color="green" />
                                            )}
                                            <Text numberOfLines={2} style={styles.attachmentText}>
                                                {att.fileName}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </Card>
                        )}

                        {/* Human Responses */}
            {/* {item.HumanResponse && item.HumanResponse?.length > 0 && (
                            <Card style={styles.card}>
                                <Text style={styles.subTitle}>Human</Text>
                                {item.HumanResponse.map(hr => (
                                    <View key={hr.id} style={styles.obsBox}>
                                        <Text>
                                            {hr.selectedRank}:{" "}
                                            <Text style={{ color: hr.selectedOption === "Not as Expected" ? "red" : "green" }}>
                                                {hr.selectedOption}
                                            </Text>
                                        </Text>
                                        <View style={styles.attachmentWrap}>
                                            {hr.Attachment.map(att => (
                                                <TouchableOpacity
                                                    key={att.id}
                                                    style={styles.attachmentBox}
                                                    onPress={() => handleDownload(att.url, att.fileName)}
                                                >
                                                    {att.attachmentType.startsWith("image/") ? (
                                                        <Image source={{ uri: att.url }} style={styles.image} />
                                                    ) : att.attachmentType.includes("pdf") ? (
                                                        <MaterialCommunityIcons name="file-pdf-box" size={40} color="red" />
                                                    ) : (
                                                        <MaterialCommunityIcons name="file-excel-box" size={40} color="green" />
                                                    )}
                                                    <Text numberOfLines={2} style={styles.attachmentText}>
                                                        {att.fileName}
                                                    </Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    </View>
                                ))}
                            </Card>
                        )} 
                    </List.Accordion>
                </List.Section>
            ))} */}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 12 },
    center: { flex: 1, alignItems: "center", justifyContent: "center" },
    accordion: { backgroundColor: "#fff", borderRadius: 6 },
    card: { marginVertical: 6, padding: 8 },
    subTitle: { fontWeight: "700", marginBottom: 6 },
    attachmentWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    attachmentBox: {
        width: 100,
        alignItems: "center",
        marginBottom: 10,
    },
    image: { width: 60, height: 60, resizeMode: "contain" },
    attachmentText: { fontSize: 10, textAlign: "center" },
    obsBox: { marginBottom: 10 },
});
