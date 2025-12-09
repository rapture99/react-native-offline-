import { useDrawer } from '@/contexts/DrawerContext';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    View
} from "react-native";
import { Card, List } from 'react-native-paper';
type SidebarProps = {
    sortedQuestions: any[];
    closeDrawer: () => void;
    setCurrentQuestionData: (question: any) => void;
    currentQuestionData: any; // ✅ Added current question
};

const Sidebar = ({
    sortedQuestions,
    closeDrawer,
    setCurrentQuestionData,
    currentQuestionData
}: SidebarProps) => {
    const [expandedChapter, setExpandedChapter] = useState<number | null>(null);
    const { drawerRef } = useDrawer();


    const toggleChapter = (chapterNumber: number) => {
        setExpandedChapter((prev) => (prev === chapterNumber ? null : chapterNumber));
    };

    const { totalQuestions, completedQuestions, groupedData } = useMemo(() => {
        const chapterMap = new Map();
        let completedCount = 0;

        sortedQuestions.forEach((item) => {
            if (!chapterMap.has(item.chapter)) {
                chapterMap.set(item.chapter, []);
            }
            chapterMap.get(item.chapter).push(item);

            if (item.status === "Completed") {
                completedCount++;
            }
        });


        const grouped = Array.from(chapterMap, ([chapter, sections]) => ({
            chapter,
            sections,
            status: sections.every((q: { status: string }) => q.status === "Completed")
                ? "Completed"
                : sections.some((q: { status: string }) => q.status === "Incomplete")
                    ? "Incomplete"
                    : "Pending",
        }));

        return {
            totalQuestions: sortedQuestions.length,
            completedQuestions: completedCount,
            groupedData: grouped
        };
    }, [sortedQuestions]);
    const progress = totalQuestions > 0 ? (completedQuestions / totalQuestions) * 100 : 0;

    const onQuestionClick = (questionNo: any) => {
        const question = sortedQuestions.find((q) => q.questionNo === questionNo);
        if (question) {
            setCurrentQuestionData(question);
            closeDrawer();
        }
    };
    return (
        <View style={{ flex: 1 }}>
            {/* Progress Bar */}
            <Card style={{ margin: 5 }}>
                {/* <CircularProgress progress={progress} completedQuestions={completedQuestions} totalQuestions={totalQuestions} /> */}
                <FlatList
                    data={groupedData}
                    keyExtractor={(item) => `chapter-${item.chapter}`}
                    renderItem={({ item }) => {
                        const isExpanded = expandedChapter === item.chapter;
                        const isCompleted = item.status;
                        const isCurrentInChapter = item.sections.some(
                            (sec: any) => sec.questionNo === currentQuestionData?.questionNo
                        );

                        return (

                            <List.Section key={item.chapter} style={{ marginBottom: 8 }}>
                                <List.Accordion
                                    title={`Chapter ${item.chapter}`}
                                    titleStyle={{
                                        fontWeight: isCompleted === "Completed" ? "700" : "500",
                                        color: isCurrentInChapter ? "#3194a0" : "#222",
                                    }}
                                    left={() => (
                                        <AntDesign
                                            name={
                                                isCompleted === "Completed"
                                                    ? "checkcircle"
                                                    : isCompleted === "Incomplete"
                                                        ? "playcircleo"
                                                        : "checkcircleo"
                                            }
                                            size={20}
                                            color={
                                                isCompleted === "Completed"
                                                    ? "#3194a0"
                                                    : isCompleted === "Incomplete"
                                                        ? "#FFC107"
                                                        : "#aaa"
                                            }
                                        />
                                    )}
                                    expanded={isExpanded}
                                    onPress={() => toggleChapter(item.chapter)}
                                    style={{
                                        backgroundColor: isCurrentInChapter ? "rgba(49,148,160,0.1)" : "#fff",
                                        borderRadius: 6,
                                        borderWidth: 1,
                                        borderColor: isCurrentInChapter ? "#3194a0" : "#eee",
                                        marginBottom: 4,
                                    }}
                                >
                                    {item.sections.map((section: any) => {
                                        const isCurrent =
                                            section.questionNo === currentQuestionData?.questionNo;

                                        return (
                                            <List.Item
                                                key={section.questionNo}
                                                title={`Question ${section.questionNo}`}
                                                titleStyle={{
                                                    fontSize: 14,
                                                    fontWeight: isCurrent ? "600" : "400",
                                                    color: isCurrent
                                                        ? "#fff"
                                                        : section.status === "Completed"
                                                            ? "#3194a0"
                                                            : "#666",
                                                }}
                                                style={{
                                                    backgroundColor: isCurrent ? "#3194a0" : "#fafafa",
                                                    marginVertical: 3,
                                                    borderRadius: 6,
                                                    elevation: isCurrent ? 2 : 0,
                                                }}
                                                contentStyle={{ marginLeft: 8 }} // ✅ neat indent for child
                                                left={() => (
                                                    <MaterialCommunityIcons
                                                        name={
                                                            section.status === "Completed"
                                                                ? "check-circle"
                                                                : "circle-outline"
                                                        }
                                                        size={20}
                                                        color={
                                                            isCurrent
                                                                ? "#fff"
                                                                : section.status === "Completed"
                                                                    ? "#3194a0"
                                                                    : "#bbb"
                                                        }
                                                    />
                                                )}
                                                onPress={() => onQuestionClick(section.questionNo)}
                                            />
                                        );
                                    })}
                                </List.Accordion>
                            </List.Section>


                        );
                    }}
                />
            </Card>
        </View>
    )
}
const styles = StyleSheet.create({
    chapterContainer: {
        width: "100%",
        paddingBottom: 5,
    },
    chapterHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 20,
    },
    chapterHeaderExpanded: {
        backgroundColor: "#e6f7f9",
    },
    chapterHeaderHighlighted: {
        backgroundColor: "rgba(49, 148, 160, 0.15)",
    },
    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
    },
    chapterText: {
        fontSize: 22,
        marginLeft: 5,
    },
    sectionContainer: {
        paddingLeft: 25,
        paddingVertical: 10,
    },
    sectionText: {
        fontSize: 18,
    },
    sectionRow: {
        flexDirection: "row",
        gap: 5,
    },
    sectionCompleted: {
        backgroundColor: "#f0fffa",
    },
    currentSection: {
        backgroundColor: "#3194a0",
    },
});
export default Sidebar