// import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
// import { router } from "expo-router";
// import React, { memo, useRef, useState } from "react";
// import { FlatList, Pressable, SafeAreaView, StyleSheet, View } from "react-native";
// import { ActivityIndicator, Button, Card, Chip, Divider, ProgressBar, Text } from "react-native-paper";
// import {
//     Tabs,
//     TabScreen,
//     TabsProvider
// } from 'react-native-paper-tabs';

// type Props = {
//     sireInspections: any[];
//     piqInspections: any[];
//     isLoading: boolean;
//     isFetching: boolean;
//     isError: boolean;
//     error?: unknown;
//     refetch: () => void;
// };

// interface ExpandableCardProps {
//     inspection: any;
//     setSelectedInspection: (v: any) => void;
//     setCurrentInspection: (v: any) => void;
//     openSheet: () => void;
// }
// const GlassHandleBackground = (props: any) => {
//     return (
//         <View style={{ flex: 1 }}>
//             <View
//                 style={{
//                     ...StyleSheet.absoluteFillObject,
//                     backgroundColor: 'rgba(190, 190, 190, 1)',
//                     borderTopLeftRadius: 18,
//                     borderTopRightRadius: 18,
//                 }}
//             />
//         </View>
//     );
// }
// const ExpandableCard = memo(({ inspection, setSelectedInspection, setCurrentInspection, openSheet }: ExpandableCardProps) => {
//     const handlePress = () => {
//         setSelectedInspection(inspection);
//         setCurrentInspection(inspection);
//         openSheet();
//     };

//     return (
//         <Card mode="outlined" style={styles.ecard}>
//             <Pressable onPress={handlePress}>
//                 <View style={styles.row}>
//                     <View style={[styles.leftBlock, { borderRadius: 12 }]}>
//                         {inspection?.progress === "100" &&
//                             !inspection?.isSendForReview &&
//                             !inspection?.isReviewCompleted ? (
//                             <Chip style={styles.inProgressChip} mode="outlined">
//                                 <Text style={styles.inProgressText}>{inspection?.isPIQ ? "P" : "S"}</Text>
//                             </Chip>
//                         ) : inspection?.isSendForReview &&
//                             !inspection?.isReviewCompleted ? (
//                             <Text style={styles.reviewText}>{inspection?.isPIQ ? "P" : "S"}</Text>
//                         ) : inspection?.isReviewCompleted &&
//                             inspection?.isSendForReview ? (
//                             <Text style={styles.completedText}>{inspection?.isPIQ ? "P" : "S"}</Text>
//                         ) : (
//                             <Chip style={styles.inProgressChip} mode="outlined">
//                                 <Text style={styles.inProgressText}>{inspection?.isPIQ ? "P" : "S"}</Text>
//                             </Chip>
//                         )}
//                     </View>
//                     <View style={styles.main}>
//                         <View style={styles.headerLine}>
//                             <Text numberOfLines={1} style={styles.name}>
//                                 {inspection?.inspectionName ?? "-"}
//                             </Text>
//                             <Text style={styles.idText}>
//                                 #{inspection?.inspectionId ?? "-"}
//                             </Text>
//                         </View>
//                         <View style={styles.progressWrap}>
//                             <ProgressBar
//                                 progress={0.5}
//                                 animatedValue={0.5}
//                                 style={{ backgroundColor: "#eeeeee" }}
//                                 color={"#3194A0"}
//                             />
//                             <View style={styles.progressLabels}>
//                                 <Text style={styles.progressLabel}>
//                                     Total Observation: {inspection.totalObservations || 0}
//                                 </Text>
//                                 <Text style={styles.progressLabel}>
//                                     Open Observation: {inspection.openObservtaion || 0}
//                                 </Text>
//                             </View>
//                         </View>
//                     </View>
//                 </View>
//             </Pressable>
//         </Card>
//     );
// });

// const ListScene = memo(
//     ({
//         data,
//         setSelectedInspection,
//         setCurrentInspection,
//         openSheet,
//     }: {
//         data: any[];
//         setSelectedInspection: (v: any) => void;
//         setCurrentInspection: (v: any) => void;
//         openSheet: () => void;
//     }) => {
//         const keyExtractor = (item: any, idx: number) =>
//             String(item?.inspection_id ?? item?.inspectionId ?? item?.id ?? idx);

//         return (
//             <View style={styles.scene}>
//                 <FlatList
//                     data={data}
//                     keyExtractor={keyExtractor}
//                     renderItem={({ item }) => (
//                         <ExpandableCard
//                             inspection={item}
//                             setSelectedInspection={setSelectedInspection}
//                             setCurrentInspection={setCurrentInspection}
//                             openSheet={openSheet}
//                         />
//                     )}
//                     contentContainerStyle={styles.listContent}
//                 />
//             </View>
//         );
//     }
// );

// export default function TabsAdvancedBackgroundPaper({
//     sireInspections,
//     piqInspections,
//     isLoading,
//     isError,
//     error,
//     refetch,
// }: Props) {
//     const [selectedInspection, setSelectedInspection] = useState<any>([]);
//     const [currentInspection, setCurrentInspection] = useState<any>(null);
//     const bottomSheetModalRef = useRef<BottomSheetModal>(null);
//     const [openEditModal, setOpenEditModal] = useState(false);
//     const [inspectionConfig, setInspectionConfig] = useState('');
//     const openSheet = () => bottomSheetModalRef.current?.present(0);

//     if (isLoading) {
//         return (
//             <SafeAreaView style={styles.loadingContainer}>
//                 <ActivityIndicator size="large" color="#3194A0" />
//                 <Text>Loading observations...</Text>
//             </SafeAreaView>
//         );
//     }

//     if (isError) {
//         return (
//             <SafeAreaView style={styles.loadingContainer}>
//                 <Text style={{ color: "red" }}>{JSON.stringify(error)}</Text>
//                 <Button style={{ marginTop: 4 }} onPress={refetch}>
//                     Retry
//                 </Button>
//             </SafeAreaView>
//         );
//     }

//     const handleViewInspection = () => {
//         setCurrentInspection(selectedInspection);
//         bottomSheetModalRef.current?.close()
//         router.navigate("/Inspection/VesselInspection");
//     };

//     const handleViewAttachments = () => {
// //         setCurrentInspection(selectedInspection);
// //         bottomSheetModalRef.current?.close()
// //         router.navigate("/Attachments/ViewInspectionAttachments");
//     }


//     const setEditModal = (val: boolean, type: string, inspection: any) => {
//         setOpenEditModal(true)
//         bottomSheetModalRef.current?.close()
//         setCurrentInspection(selectedInspection.inspection)
//         setInspectionConfig(type)
//     }

//     const handleViewObservation = () => {
//         setCurrentInspection(selectedInspection);
//         bottomSheetModalRef.current?.close()
//         router.navigate("/Index/VesselObservation");
//     }

//     return (
//         <>
//             <TabsProvider defaultIndex={0}>
//                 <Tabs style={{ backgroundColor: "#fff" }} showLeadingSpace>
//                     <TabScreen label="Sire">
//                         <ListScene
//                             data={sireInspections ?? []}
//                             setSelectedInspection={setSelectedInspection}
//                             setCurrentInspection={setCurrentInspection}
//                             openSheet={openSheet}
//                         />
//                     </TabScreen>
//                     <TabScreen label="PIQ">
//                         <ListScene
//                             data={piqInspections ?? []}
//                             setSelectedInspection={setSelectedInspection}
//                             setCurrentInspection={setCurrentInspection}
//                             openSheet={openSheet}
//                         />
//                     </TabScreen>
//                 </Tabs>
//             </TabsProvider>

//             <BottomSheetModal
//                 ref={bottomSheetModalRef}
//                 snapPoints={["44%"]}
//                 backgroundComponent={GlassHandleBackground}
//                 handleIndicatorStyle={{ backgroundColor: "rgba(255, 255, 255, 1)" }}
//                 handleStyle={{ backgroundColor: "transparent" }}
//                 backdropComponent={(props) => (
//                     <BottomSheetBackdrop
//                         {...props}
//                         pressBehavior="close"
//                         disappearsOnIndex={-1}
//                         appearsOnIndex={1}
//                         opacity={0.6}
//                     />
//                 )}
//             >
//                 <BottomSheetView style={styles.bottomSheetView}>
//                     <View
//                         style={{
//                             backgroundColor: 'rgba(255, 255, 255, 0.75)',
//                             borderRadius: 16,
//                             borderColor: 'rgba(255, 255, 255, 0)',
//                             borderWidth: StyleSheet.hairlineWidth,
//                             padding: 1,
//                         }}
//                     >
//                         <Button mode="text" onPress={() => handleViewInspection()} style={[styles.editSheetButton, { borderBottomWidth: 1, borderBottomColor: 'rgba(255, 0, 0, 1)' }]} >
//                             <Text variant='titleMedium'>View Inspections</Text>
//                         </Button>
//                         <Divider />
//                         <Button mode="text" onPress={() => setEditModal(true, 'edit', selectedInspection)} style={styles.editSheetButton}>
//                             <Text variant="titleMedium">Edit Inspection</Text>
//                         </Button>
//                         <Divider />
//                         <Button mode="text" onPress={() => console.log('Chat')} style={styles.editSheetButton}>
//                             <Text variant="titleMedium">Communication</Text>
//                         </Button>
//                         <Divider />
//                         <Button mode="text" onPress={() => handleViewAttachments()} style={[styles.editSheetButton, { borderBottomWidth: 1, borderBottomColor: 'rgba(255, 0, 0, 1)' }]} >
//                             <Text variant="titleMedium">View Attachments</Text>
//                         </Button>
//                         <Divider />
//                         <Divider />
//                         <Button mode="text" onPress={() => handleViewObservation()} style={styles.editSheetButton}>
//                             <Text variant='titleMedium' >View Observations</Text>
//                         </Button>
//                     </View>
//                     <View
//                         style={{
//                             backgroundColor: 'rgba(255, 255, 255, 1)',
//                             borderRadius: 16,
//                             borderColor: 'rgba(255, 255, 255, 0)',
//                             borderWidth: StyleSheet.hairlineWidth,
//                             padding: 12,
//                         }}>
//                         <Button mode="text" onPress={() => setEditModal(true, 'delete', selectedInspection)} style={styles.editSheetButton}>
//                             <Text variant="titleMedium" style={{ color: 'red' }}>Delete Inspection</Text>
//                         </Button>

//                     </View>
//                 </BottomSheetView>
//             </BottomSheetModal>
//         </>
//     );
// }

// const styles = StyleSheet.create({
//     loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
//     ecard: { marginVertical: 6 },
//     row: { flexDirection: "row", padding: 8 },
//     leftBlock: { width: 40, justifyContent: "center", alignItems: "center" },
//     main: { flex: 1, paddingLeft: 8 },
//     headerLine: { flexDirection: "row", justifyContent: "space-between" },
//     name: { fontWeight: "600" },
//     idText: { fontWeight: "400", color: "#555" },
//     progressWrap: { marginTop: 6 },
//     progressLabels: { flexDirection: "row", gap: 20, marginTop: 10 },
//     progressLabel: { fontSize: 12 },
//     inProgressChip: { backgroundColor: "#ffd16648", borderColor: "#f5be3e" },
//     inProgressText: { fontWeight: "600" },
//     reviewText: { fontWeight: "800" },
//     completedText: { fontWeight: "800" },
//     scene: { flex: 1 },
//     listContent: { paddingBottom: 100 },
//     bottomSheetView: { flex: 1, padding: 16, gap: 16, justifyContent: "center" },
//     editSheetButton: { width: '100%', padding: 10 },
// });
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import React, { memo, useCallback, useRef, useState } from "react";
import { FlatList, SafeAreaView, StyleSheet, View } from "react-native";
import { ActivityIndicator, AnimatedFAB, Button, Divider, Text } from "react-native-paper";
import {
    Tabs,
    TabScreen,
    TabsProvider
} from 'react-native-paper-tabs'; // your imports
// your imports
import ReusableDialog from "@/components/ReusableDialog";
import { useInspection } from "@/contexts/InspectionContext";
import { router } from "expo-router";
import { widthPercentageToDP } from "react-native-responsive-screen";
import ExpandableCard from "../Inspection/ExpandableCard";

type Props = {
    sireInspections: any[];
    piqInspections: any[];
    isLoading: boolean;
    isFetching: boolean;
    isError: boolean;
    error?: unknown;
    refetch: () => void;
};


const GlassHandleBackground = (props: any) => {
    return (
        <View style={{ flex: 1 }}>
            <View
                style={{
                    ...StyleSheet.absoluteFillObject,
                    backgroundColor: 'rgba(190, 190, 190, 1)',
                    borderTopLeftRadius: 18,
                    borderTopRightRadius: 18,
                }}
            />
        </View>
    );
}

interface ListSceneProps {
    data: any[];
    setSelectedInspection: (v: any) => void;
    setCurrentInspection: (v: any) => void;
    openSheet: () => void;
    refreshing: boolean;
    onRefresh: () => void;
}

const ListScene = memo(({ data, setSelectedInspection, setCurrentInspection, openSheet, refreshing, onRefresh }: ListSceneProps) => {
    const keyExtractor = (item: any, idx: number) => String(item?.inspection_id ?? item?.inspectionId ?? idx);

    return (
        <View style={styles.scene}>
            <FlatList
                data={data}
                keyExtractor={keyExtractor}
                renderItem={({ item }) => (

                    <ExpandableCard
                        inspection={item}
                        setSelectedInspection={setSelectedInspection}
                        setCurrentInspection={setCurrentInspection}
                        openSheet={openSheet}
                    />
                )}
                refreshing={refreshing}
                onRefresh={onRefresh}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
});

// ---- Main Tabs Component ----
export default function TabsAdvancedBackgroundPaper({
    sireInspections,
    piqInspections,
    isLoading,
    isError,
    error,
    refetch,
}: Props) {
    const [selectedInspection, setSelectedInspection] = useState<any>([]);
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);
    const { currentInspection, setCurrentInspection } = useInspection();
    const [openEditModal, setOpenEditModal] = useState(false);
    const [inspectionConfig, setInspectionConfig] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // Call the refetch function passed via props or any mutation to reload data
        refetch(); // or mutation.mutate()

        // Stop the spinner after data is refreshed
        setTimeout(() => setRefreshing(false), 1000);
    }, [refetch]);

    const openSheet = () => bottomSheetModalRef.current?.present(0);

    if (isLoading) {
        return (
            <SafeAreaView style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#3194A0" />
                <Text>Loading observations...</Text>
            </SafeAreaView>
        );
    }

    if (isError) {
        return (
            <SafeAreaView style={styles.loadingContainer}>
                <Text style={{ color: "red" }}>{JSON.stringify(error)}</Text>
                <Button style={{ marginTop: 4 }} onPress={refetch}>
                    Retry
                </Button>
            </SafeAreaView>
        );
    }

    function handleViewInspection(): void {
        setCurrentInspection(selectedInspection);
        bottomSheetModalRef.current?.close()
        router.navigate("/Inspection/VesselInspection");
    }

    function setEditModal(val: boolean, type: string, inspection: any): void {

        bottomSheetModalRef.current?.close()
        setCurrentInspection(inspection)
        setInspectionConfig(type)
        setOpenEditModal(true)
    }

    function handleViewAttachments(): void {
        setCurrentInspection(selectedInspection);
        bottomSheetModalRef.current?.close()
        router.navigate("/Attachments/ViewInspectionAttachments");
    }

    function handleViewObservation(): void {
        setCurrentInspection(selectedInspection);
        bottomSheetModalRef.current?.close()
        router.navigate("/Index/VesselObservation");
    }

    return (
        <>
            <TabsProvider defaultIndex={0}>
                <Tabs style={{ backgroundColor: "#fff" }} showLeadingSpace>
                    <TabScreen label="Sire">
                        <ListScene
                            data={sireInspections ?? []}
                            setSelectedInspection={setSelectedInspection}
                            setCurrentInspection={setCurrentInspection}
                            openSheet={openSheet}
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    </TabScreen>
                    <TabScreen label="PIQ">
                        <ListScene
                            data={piqInspections ?? []}
                            setSelectedInspection={setSelectedInspection}
                            setCurrentInspection={setCurrentInspection}
                            openSheet={openSheet}
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />

                    </TabScreen>
                </Tabs>
            </TabsProvider>
            <AnimatedFAB
                icon={'plus'}
                color='#ffffff'
                label={'Label'}
                extended={false}
                onPress={() => router.navigate('/Inspection/CreateInspectionForm')}
                animateFrom={'right'}
                iconMode={'static'}
                style={[styles.fabStyle]}
            />
            <BottomSheetModal
                ref={bottomSheetModalRef}
                snapPoints={["44%"]}
                backgroundComponent={GlassHandleBackground}
                handleIndicatorStyle={{ backgroundColor: "rgba(255, 255, 255, 1)" }}
                handleStyle={{ backgroundColor: "transparent" }}
                backdropComponent={(props) => (
                    <BottomSheetBackdrop
                        {...props}
                        pressBehavior="close"
                        disappearsOnIndex={-1}
                        appearsOnIndex={1}
                        opacity={0.6}
                    />
                )}
            >
                <BottomSheetView style={styles.bottomSheetView}>
                    <View
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.75)',
                            borderRadius: 16,
                            borderColor: 'rgba(255, 255, 255, 0)',
                            borderWidth: StyleSheet.hairlineWidth,
                            padding: 1,
                        }}
                    >
                        <Button mode="text" onPress={() => handleViewInspection()} style={[styles.editSheetButton, { borderBottomWidth: 1, borderBottomColor: 'rgba(255, 0, 0, 1)' }]} >
                            <Text variant='titleMedium'>View Inspections</Text>
                        </Button>
                        <Divider />
                        <Button mode="text" onPress={() => setEditModal(true, 'edit', selectedInspection)} style={styles.editSheetButton}>
                            <Text variant="titleMedium">Edit Inspection</Text>
                        </Button>
                        <Divider />
                        <Button mode="text" onPress={() => console.log('Chat')} style={styles.editSheetButton}>
                            <Text variant="titleMedium">Communication</Text>
                        </Button>
                        <Divider />
                        <Button mode="text" onPress={() => handleViewAttachments()} style={[styles.editSheetButton, { borderBottomWidth: 1, borderBottomColor: 'rgba(255, 0, 0, 1)' }]} >
                            <Text variant="titleMedium">View Attachments</Text>
                        </Button>
                        <Divider />
                        <Divider />
                        <Button mode="text" onPress={() => handleViewObservation()} style={styles.editSheetButton}>
                            <Text variant='titleMedium' >View Observations</Text>
                        </Button>
                    </View>
                    <View
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 1)',
                            borderRadius: 16,
                            borderColor: 'rgba(255, 255, 255, 0)',
                            borderWidth: StyleSheet.hairlineWidth,
                            padding: 12,
                        }}>
                        <Button mode="text" onPress={() => setEditModal(true, 'delete', selectedInspection)} style={styles.editSheetButton}>
                            <Text variant="titleMedium" style={{ color: 'red' }}>Delete Inspection</Text>
                        </Button>

                    </View>
                </BottomSheetView>
            </BottomSheetModal >
            <ReusableDialog visible={openEditModal} onDismiss={() => setOpenEditModal(false)} title={inspectionConfig}
                setOpenEditModal={setOpenEditModal}
                currentInspection={currentInspection}
                refetch={refetch} />
        </>
    );
}

// ---- Styles ----
const styles = StyleSheet.create({
    loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
    ecard: { marginVertical: 6 },
    row: { flexDirection: "row", padding: 8 },
    leftBlock: { width: 40, justifyContent: "center", alignItems: "center" },
    main: { flex: 1, paddingLeft: 8 },
    headerLine: { flexDirection: "row", justifyContent: "space-between" },
    name: { fontWeight: "600" },
    idText: { fontWeight: "400", color: "#555" },
    progressWrap: { marginTop: 6 },
    progressLabels: { flexDirection: "row", gap: 20, marginTop: 10 },
    progressLabel: { fontSize: 12 },
    inProgressChip: { backgroundColor: "#ffd16648", borderColor: "#f5be3e" },
    inProgressText: { fontWeight: "600" },
    reviewText: { fontWeight: "800" },
    completedText: { fontWeight: "800" },
    scene: { flex: 1, width: widthPercentageToDP('90%'), marginHorizontal: widthPercentageToDP('5%') },
    listContent: { paddingBottom: 10 },
    bottomSheetView: { flex: 1, padding: 16, gap: 16, justifyContent: "center" },
    editSheetButton: { width: '100%', padding: 10 },
    container: {
        flexGrow: 1,
    },
    fabStyle: {
        bottom: 16,
        right: 16,
        position: 'absolute',
        backgroundColor: '#3194a0',

    },
});
