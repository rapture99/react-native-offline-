import { useQuestions } from '@/contexts/SortedQuestionsContext';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Badge, Button, Checkbox, Dialog, Divider, IconButton, Portal, Text, TouchableRipple } from 'react-native-paper';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
const filterTabs = ["ROVIQ List", "Ranks", "Answer Status", "Risk Levels"];
const ranks = [
    "Master",
    "Chief Officer",
    "Second Officer",
    "Third Officer",
    "Chief Engineer",
    "Second Engineer",
    "Third Engineer",
    "Fourth Engineer",
    "ETO",
    "Gas Engineer",
    "Chief Cook",
];
const answerStatusList = ["All", "Answered", "Unanswered"];

const roviqList = [
    "Documentation",
    "Pre-board",
    "Main Deck",
    "Cargo Control Room",
    "Anywhere",
    "Chief Engineer's Office",
    "Bridge",
    "Engine Control Room",
    "Interview - Rating",
    "Interview Senior Officer",
    "Lifeboat deck",
    "Interview - Deck Officer",
    "Interview - Deck Rating",
    "Interview - Security Officer",
    "Interview - Engineer Officer",
    "Steering Gear",
    "Forecastle",
    "Aft Mooring Deck",
    "Emergency Headquarters.",
    "Exterior Decks",
    "Interview - Electrician / ETO",
    "Engine Room",
    "Emergency Headquarters",
    "Internal Accommodation",
    "Interview - Galley Rating",
    "Compressor Room",
    "Cargo Manifold",
    "Pumproom",
    "Interview - Engine Rating",
    "Mooring Decks",
    "Approaching Vessel",
    "Cargo Control Room.",
    "Bow Loading Area",
];
const Filter = () => {
    const [active, setActive] = useState(filterTabs[0]);
    const [selectedRoviqOption, setSelectedRoviqOption] = useState<string[]>([]);
    const [selectedRankOption, setSelectedRankOption] = useState<string[]>([]);
    const [selectedAnsStatOption, setSelectedAnsStatOption] = useState<string[]>([]);
    const [selectedRiskOption, setSelectedRiskOption] = useState<string[]>([]);
    const [clearModalVisible, setClearModalVisible] = useState<boolean>(false);

    const showDialog = () => setClearModalVisible(true);
    const hideDialog = () => setClearModalVisible(false);
    const {
        questions,
        setQuestions,
    } = useQuestions();

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <View style={styles.headerCard}>
                    <IconButton icon="arrow-left" onPress={() => router.back()} />
                    <Text variant="headlineSmall" style={styles.headerTitle}>
                        Filter
                    </Text>
                </View>
                <Button mode="text" onPress={() => showDialog()}>
                    Clear Filters
                </Button>

            </View>
            <Divider />
            <View style={styles.mainRow}>
                <View style={styles.sidebar}>
                    {filterTabs.map((t) => {
                        const selected = t === active;
                        return (
                            <TouchableRipple
                                key={t}
                                onPress={() => setActive(t)}
                                style={[styles.tabItem, selected && styles.tabItemActive]}
                                rippleColor="rgba(0, 0, 0, .32)"
                            >
                                <View style={{
                                    flexDirection: 'row', justifyContent: 'space-between',
                                    padding: 5
                                }}>
                                    <Text
                                        style={[
                                            styles.tabText,
                                            selected && styles.tabTextActive,
                                        ]}
                                    >
                                        {t}
                                    </Text>
                                    {/* "ROVIQ List", "Ranks", "Answer Status", "Risk Levels" */}
                                    {t === "ROVIQ List" && <Badge style={{ backgroundColor: '#3194a0' }}>{selectedRoviqOption.length || 0}</Badge>}
                                    {t === "Ranks" && <Badge style={{ backgroundColor: '#3194a0' }}>{selectedRankOption.length || 0}</Badge>}
                                    {t === "Answer Status" && <Badge style={{ backgroundColor: '#3194a0' }}>{selectedAnsStatOption.length || 0}</Badge>}
                                    {t === "Risk Levels" && <Badge style={{ backgroundColor: '#3194a0' }}>{selectedRiskOption.length || 0}</Badge>}
                                </View>
                            </TouchableRipple>
                        );
                    })}
                </View>
                <View style={styles.optiontab}>
                    <View>
                        {active === "ROVIQ List" && (
                            <View style={styles.card}>
                                <FlatList data={roviqList}
                                    keyExtractor={(_, index) => index.toString()}
                                    contentContainerStyle={{ paddingVertical: 10 }}
                                    renderItem={({ item }) => {
                                        const checked = selectedRoviqOption.includes(item);
                                        return (
                                            < TouchableOpacity style={{
                                                flex: 1,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                padding: 5
                                            }} onPress={() => {
                                                setSelectedRoviqOption((prev) =>
                                                    checked
                                                        ? prev.filter((v) => v !== item)
                                                        : [...prev, item]
                                                );

                                            }}>
                                                <Checkbox
                                                    color='#3194a0'
                                                    status={checked ? 'checked' : 'unchecked'}
                                                />
                                                <Text>{item}</Text>
                                            </TouchableOpacity>
                                        )
                                    }}
                                />
                            </View>
                        )}

                        {active === "Ranks" && (
                            <View style={styles.card}>
                                <FlatList data={ranks}
                                    keyExtractor={(_, index) => index.toString()}
                                    contentContainerStyle={{ paddingVertical: 10 }}
                                    scrollEnabled
                                    renderItem={({ item }) => {
                                        const checked = selectedRankOption.includes(item);
                                        return (
                                            < TouchableOpacity style={{
                                                flex: 1,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                padding: 5
                                            }} onPress={() => {
                                                setSelectedRankOption((prev) =>
                                                    checked
                                                        ? prev.filter((v) => v !== item)
                                                        : [...prev, item]
                                                );
                                            }}>
                                                <Checkbox
                                                    color='#3194a0'
                                                    status={checked ? 'checked' : 'unchecked'}
                                                />
                                                <Text>{item}</Text>
                                            </TouchableOpacity>
                                        )
                                    }}
                                />
                            </View>
                        )}

                        {active === "Answer Status" && (
                            <View style={styles.card}>
                                <FlatList data={answerStatusList}
                                    keyExtractor={(_, index) => index.toString()}
                                    contentContainerStyle={{ paddingVertical: 10 }}
                                    scrollEnabled
                                    renderItem={({ item }) => {
                                        const checked = selectedAnsStatOption.includes(item);
                                        return (
                                            < TouchableOpacity style={{
                                                flex: 1,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                padding: 5
                                            }} onPress={() => {
                                                setSelectedAnsStatOption((prev) =>
                                                    checked
                                                        ? prev.filter((v) => v !== item)
                                                        : [...prev, item]
                                                );
                                            }}>
                                                <Checkbox
                                                    color='#3194a0'
                                                    status={checked ? 'checked' : 'unchecked'}
                                                />
                                                <Text>{item}</Text>
                                            </TouchableOpacity>
                                        )
                                    }}
                                />
                            </View>
                        )}

                        {active === "Risk Levels" && (
                            <View style={styles.card}>
                                <FlatList data={roviqList}
                                    keyExtractor={(_, index) => index.toString()}
                                    contentContainerStyle={{ paddingVertical: 10 }}
                                    scrollEnabled
                                    renderItem={({ item }) => {
                                        const checked = selectedRiskOption.includes(item);
                                        return (
                                            < TouchableOpacity style={{
                                                flex: 1,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                padding: 5
                                            }} onPress={() => {
                                                setSelectedRiskOption((prev) =>
                                                    checked
                                                        ? prev.filter((v) => v !== item)
                                                        : [...prev, item]
                                                );
                                            }}>
                                                <Checkbox
                                                    color='#3194a0'
                                                    status={checked ? 'checked' : 'unchecked'}
                                                />
                                                <Text>{item}</Text>
                                            </TouchableOpacity>
                                        )
                                    }}
                                />
                            </View>
                        )}
                    </View>

                </View>

            </View>
            <Divider />
            <View style={styles.footer}>
                <View style={{ alignItems: 'center', padding: 5 }}>
                    <Text style={{ fontSize: hp(1.5), fontWeight: 'bold' }}>{questions.length}</Text>
                    <Text>Results Found</Text>
                </View>
                <Button mode="contained-tonal" style={{ width: wp('30%'), backgroundColor: '#3194a0', padding: 5 }} >
                    <Text
                        style={{ fontSize: hp(1.3), color: '#ffffff' }}>
                        Apply
                    </Text>
                </Button>
            </View>
            <Portal>
                <Dialog visible={clearModalVisible} onDismiss={hideDialog} style={{ borderRadius: 5, }}>
                    <Dialog.Title style={{ color: '#3194a0' }}>Clear Filters</Dialog.Title>
                    <Dialog.Content>
                        <Text variant="bodyMedium" >  Would you like to clear the following filters ?</Text>
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button mode='contained' style={{ borderRadius: 5, paddingHorizontal: 5, backgroundColor: '#3194a0' }} onPress={() => hideDialog()} > Clear</Button>
                        <Button onPress={() => hideDialog} > close</Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </View >
    )
}
const styles = StyleSheet.create({
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8, marginHorizontal: 16 },
    centerRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: 8 },
    h3: { fontSize: 20, fontWeight: 'bold', marginHorizontal: 16, marginVertical: 4 },
    h5: { fontSize: 16, marginHorizontal: 16, marginVertical: 4 },

    container: {
        height: '100%'
    },

    headerCard: {
        flexDirection: "row",
        alignItems: "center",
    },

    headerTitle: {
        fontSize: hp(1.5),
        textAlign: 'center',
        fontWeight: '700',
    },

    tabItem: {
        padding: 12,
        borderRightColor: "#3194a0",
    },

    tabItemActive: {
        backgroundColor: "rgba(49,148,160,0.12)",
        borderRightWidth: 3,
    },
    tabText: {
        color: "#555",
        fontWeight: "600",
        fontSize: hp(1.2)
    },
    tabTextActive: {
        color: "#3194a0",
        fontWeight: "700",
    },
    // Scroll area
    scroll: {
        flex: 1
    },
    scrollContent: {
        paddingBottom: 12,
        gap: 6,
    },
    card: {
        padding: 14,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "rgba(0,0,0,0.06)",
        height: '100%',

    },
    sectionCard: {
        backgroundColor: "rgba(255,255,255,1)",
        borderRadius: 16,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "rgba(0,0,0,0.05)",
        padding: 6,
    },
    sectionTitle: {
        color: "#111",
    },

    footer: {
        flexDirection: "row",
        justifyContent: 'space-between',
        gap: 10,
        padding: 8,
    },
    actionBtn: {
        flex: 1,
        borderRadius: 25,
        padding: 10,
        fontSize: 32
    },
    mainRow: {
        flexDirection: 'row',
        height: hp('78%'),
    },
    sidebar: {

        width: '30%',
        backgroundColor: '#e7e7e7ff',
        padding: 4,
    },
    optiontab: {
        width: '75%',
    }
})
export default Filter