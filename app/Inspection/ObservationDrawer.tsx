import { useInspectionForm } from "@/contexts/InspectionFormContext";
import React, { useState } from 'react';
import { FlatList, Modal, SafeAreaView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, Card, Divider, Icon, IconButton, List, Text } from 'react-native-paper';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
interface ObservationDrawerProps {
    setOpenObservationDrawer: (arg0: boolean) => void,
}

const ObservationDrawer = ({ setOpenObservationDrawer }: ObservationDrawerProps) => {
    const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
    const [expandedItems, setExpandedItems] = useState<string[]>([]);
    const {
        hardwareObservationArray,
        processObservationArray,
        humanObservationArray,
        selectedAccordionValue,
        setDeletedObservation,
        setHardwareObservationArray,
        setProcessObservationArray,
        responseFormData,
        setHumanObservationArray,
        setOpenHardwareSheet,
        setIsHardwareExpanded,
        setOpenProcessSheet,
        setIsProcessExpanded,
        setOpenHumanSheet,
        setIsHumanExpanded
    } = useInspectionForm();

    const handleDeletedObservation = (observation: any, setArrayFn: React.Dispatch<React.SetStateAction<any[]>>) => {
        setDeletedObservation(prev => [...prev, observation]);
        setArrayFn(prev => prev.filter(item => item.id !== observation.id));
    }

    const handleAddObservations = (AccordionValue: string) => {
        if (AccordionValue === "Hardware") {
            setOpenHardwareSheet(true);
            setIsHardwareExpanded(true);
        }
        if (AccordionValue === "Process") {
            setOpenProcessSheet(true);
            setIsProcessExpanded(true);
        }
        if (AccordionValue === "Human") {
            setOpenHumanSheet(true);
            setIsHumanExpanded(true);
        }
        setOpenObservationDrawer(false);
    }


    // Custom accordion component for observations list rendering to reduce repetition
    const ObservationList = ({
        data,
        setArrayFn,
        title,
        selectedOption,
    }: {
        data: any[],
        setArrayFn: React.Dispatch<React.SetStateAction<any[]>>,
        title: string,
        selectedOption: string
    }) => {



        const toggleExpand = (id: string, observation: any) => {
            setExpandedItems((prev) =>
                prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]

            );


            //    loadStoredFiles(observation.attachments)
        };
        // async function loadStoredFiles(urls: string[]): Promise<UploadedFile[]> {
        //     const dir = FileSystem.documentDirectory!;

        //     return urls.map((url) => {
        //         // get the filename part
        //         const name = url.split("/").pop() || `file-${Date.now()}`;
        //         const localPath = dir + name;

        //         return {
        //             id: name,
        //             uri: localPath, // point to local directory
        //             name,
        //             type: name.endsWith(".jpg") || name.endsWith(".jpeg")
        //                 ? "image/jpeg"
        //                 : name.endsWith(".png")
        //                     ? "image/png"
        //                     : "application/octet-stream",
        //         };
        //     });
        // }
        return (
            <FlatList
                data={data}
                keyExtractor={(_, index) => index.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingVertical: 10 }}
                renderItem={({ item: observation, index }) => {
                    const isExpanded = expandedItems.includes(index.toString());
                    console.log('observation===========', observation);

                    return (
                        <Card style={styles.card} key={index}>
                            <List.Accordion
                                title={<Text style={styles.accordionTitle}>{title === "Human" ? observation.selectedOption : selectedOption}</Text>}
                                expanded={isExpanded}
                                onPress={() => toggleExpand(index.toString(), observation)}
                                id={index.toString()}
                                right={props => <Icon
                                    source={'chevron-down'}
                                    size={20}
                                // style={{ transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] }}
                                />}
                            >
                                <View style={styles.accordionContent}>
                                    <View style={{ flex: 3 }}>
                                        {title === "Human" && <Text style={styles.contentText}> Rank : {observation.selectedRank}</Text>}
                                        <Text style={styles.contentText}>Nature of Concern : {observation.selectedConcern || observation.PIFOptions}</Text>
                                        <Text style={styles.contentText}>Comment : {observation.comment || observation.PIFComment}</Text>
                                    </View>
                                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'flex-end' }}>

                                        <IconButton
                                            mode='contained-tonal'
                                            icon="trash-can"
                                            iconColor={'#dd2424ff'}
                                            size={20}
                                            onPress={() => handleDeletedObservation(observation, setArrayFn)}
                                        />
                                    </View>
                                </View>

                                <View style={[styles.attachmentContainer]}>
                                    <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Attachments:</Text>
                                    <View  >
                                        <View style={{ flexDirection: 'row', gap: 12 }}>
                                            {observation.attachments?.map((file: { url?: string; uri?: string; id: string | number }) => {
                                                const src = file.url ?? file.uri; // url from server OR local
                                                return (
                                                    <TouchableOpacity
                                                        key={file.id}
                                                        style={styles.attachmentThumbWrapper}
                                                    >
                                                        <Card.Cover
                                                            source={{ uri: src }}
                                                            style={styles.attachmentThumb}
                                                            onLoad={() => console.log("Image loaded:", src)}
                                                            onError={(e) => console.log("Image error:", src, e.nativeEvent)}
                                                        />
                                                    </TouchableOpacity>
                                                );
                                            })}

                                        </View>
                                    </View>
                                </View>
                            </List.Accordion>
                        </Card>
                    )
                }}
            />
        )
    }


    return (
        <View style={styles.drawerContainer}>
            <View style={styles.header}>
                <Text style={{ fontWeight: '700', fontSize: hp(2) }}>
                    {selectedAccordionValue} Observations
                </Text>
                <Button
                    mode="text"
                    onPress={() => setOpenObservationDrawer(false)}
                    compact
                >
                    <Icon source={'close'}
                        size={hp(2)}
                    />
                </Button>
            </View>
            <Divider />
            <View>


                {
                    selectedAccordionValue === "Hardware" && (
                        <ObservationList
                            data={hardwareObservationArray}
                            setArrayFn={setHardwareObservationArray}
                            title="Hardware"
                            selectedOption={responseFormData.selectedHardWareOption}
                        />
                    )
                }

                {
                    selectedAccordionValue === "Process" && (
                        <ObservationList
                            data={processObservationArray}
                            setArrayFn={setProcessObservationArray}
                            title="Process"
                            selectedOption={responseFormData.selectedProcessOption}
                        />
                    )
                }

                {
                    selectedAccordionValue === "Human" && (
                        <ObservationList
                            data={humanObservationArray}
                            setArrayFn={setHumanObservationArray}
                            title="Human"
                            selectedOption={responseFormData.selectedHumanOption} // Human list uses observation.selectedRank for title
                        />
                    )
                }
            </View>
            <View style={styles.addButtonContainer}>
                <Button

                    mode="outlined"
                    onPress={() => handleAddObservations(selectedAccordionValue)}
                    contentStyle={{ height: 50 }}
                    style={{ width: wp('60%') }}
                >
                    <Icon
                        source={'plus'}
                        size={20}
                    // style={{ transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] }}
                    />   Add Observation
                </Button>
            </View>

            <Modal visible={!!fullscreenImage} transparent animationType="fade">
                <SafeAreaView style={styles.modalSafeArea}>
                    <TouchableOpacity
                        style={styles.modalBackdrop}
                        onPress={() => setFullscreenImage(null)}
                    >
                        {fullscreenImage && (
                            <Card.Cover
                                source={{ uri: fullscreenImage }}
                                style={styles.fullscreenImage}
                            />
                        )}
                    </TouchableOpacity>
                </SafeAreaView>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    drawerContainer: {
        position: 'absolute',
        right: 0,
        top: 0,
        width: wp('90%'),
        height: hp('100%'),
        backgroundColor: '#ffffffff',
        borderLeftWidth: 1,
        padding: 16,
        elevation: 4,
        shadowColor: 'black',
        shadowOpacity: 0.2,
        zIndex: 9999,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    card: {
        marginHorizontal: 8,
        marginVertical: 6,
        backgroundColor: '#f7f7f7',
    },
    accordionTitle: {
        fontWeight: 'bold',
        fontSize: hp(1.2),
        flexWrap: 'wrap'
    },
    accordionContent: {
        flexDirection: 'row',
        paddingHorizontal: 8,
        paddingVertical: 12,
    },
    contentText: {
        fontSize: hp(1.2),
        marginBottom: 6,
    },
    attachmentContainer: {
        backgroundColor: '#ccc',
        padding: 8,
        marginHorizontal: 8,
        margin: 5,
        borderRadius: 6,
    },
    attachmentThumbWrapper: {
        borderWidth: 3,
        borderColor: 'transparent',
        borderRadius: 12,
        overflow: 'hidden',
    },
    attachmentThumb: {
        width: 120,
        height: 120,
        borderRadius: 12,
    },
    addButtonContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
        zIndex: 200,
    },
    modalSafeArea: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.9)',
    },
    modalBackdrop: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullscreenImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    }
});

export default ObservationDrawer;
