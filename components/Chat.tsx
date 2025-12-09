import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    LayoutChangeEvent,
    Platform,
    SectionList,
    StyleSheet,
    View,
} from "react-native";
import { Avatar, Divider, IconButton, Text, TextInput } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type Message = {
    id: string;
    text: string;
    createdAt: number;
    avatarUrl?: string;
    name?: string;
};

type Props = {
    question?: string;
    height?: number;                   // optional fixed height area for dialog
};

type GroupedMessages = {
    title: string;          // e.g. "Today", "Yesterday", "12 Sep 2025"
    data: Message[];
};

export default function Chat({ question, height = 680 }: Props) {
    const insets = useSafeAreaInsets();
    const [text, setText] = useState("");
    const [headerH, setHeaderH] = useState(0);
    const listRef = useRef<FlatList<Message>>(null);
    const [messages, setMessages] = useState<Record<string, Message[]>>(
    );

    useEffect(() => { groupMessagesByDate() }, [])
    const groupMessagesByDate = (): GroupedMessages[] => {
        const chatMessages = [
            {
                "id": "msg_001",
                "text": "Hey! How’s it going?",
                "sender": "other",
                "createdAt": 1634567890000,
                "avatarUrl": "https://example.com/avatars/user1.jpg",
                "name": "Alex"
            },
            {
                "id": "msg_002",
                "text": "Pretty good! Just finished a project. You?",
                "name": "me",
                "createdAt": 1634567900000
            },
            {
                "id": "msg_003",
                "text": "That’s awesome! What was the project about?",
                "sender": "other",
                "createdAt": 1634567910000,
                "avatarUrl": "https://example.com/avatars/user1.jpg",
                "name": "Alex"
            },
            {
                "id": "msg_004",
                "text": "It was a React Native app for a client. Spent way too much time on animations 😅",
                "name": "me",
                "createdAt": 1634567920000
            },
            {
                "id": "msg_005",
                "text": "Haha, animations can be tricky! I’m working on a similar project. Got any tips?",
                "sender": "other",
                "createdAt": 1634567930000,
                "avatarUrl": "https://example.com/avatars/user1.jpg",
                "name": "Alex"
            },
            {
                "id": "msg_006",
                "text": "Use `react-native-reanimated`! It’s a game-changer for smooth animations.",
                "name": "me",
                "createdAt": 1634567940000
            },
            {
                "id": "msg_007",
                "text": "Thanks! I’ll check it out. By the way, are you free for a quick call tomorrow?",
                "sender": "other",
                "createdAt": 1634567950000,
                "avatarUrl": "https://example.com/avatars/user1.jpg",
                "name": "Alex"
            },
            {
                "id": "msg_008",
                "text": "Sure, what time works for you?",
                "name": "me",
                "createdAt": 1634567960000
            },
            {
                "id": "msg_009",
                "text": "How about 2 PM?",
                "sender": "other",
                "createdAt": 1634567970000,
                "avatarUrl": "https://example.com/avatars/user1.jpg",
                "name": "Alex"
            },
            {
                "id": "msg_010",
                "text": "Perfect! See you then.",
                "name": "me",
                "createdAt": 1634567980000
            },
            {
                "id": "msg_011",
                "text": "Hey, did you see the new update for the design tools?",
                "sender": "other",
                "createdAt": 1634567990000,
                "avatarUrl": "https://example.com/avatars/user2.jpg",
                "name": "Jamie"
            },
            {
                "id": "msg_012",
                "text": "Not yet! What’s new?",
                "name": "me",
                "createdAt": 1634568000000
            },
            {
                "id": "msg_013",
                "text": "They added real-time collaboration. It’s super useful for team projects!",
                "sender": "other",
                "createdAt": 1634568010000,
                "avatarUrl": "https://example.com/avatars/user2.jpg",
                "name": "Jamie"
            }
        ]
        const groups: Record<string, Message[]> = {};

        chatMessages.forEach((msg) => {
            const key = new Date(msg.createdAt).toDateString(); // e.g. "Sat Sep 13 2025"
            if (!groups[key]) groups[key] = [];
            groups[key].push(msg);
        });

        return Object.keys(groups).map((date) => ({
            title: date,
            data: groups[date],
        }));
    };

    const kbOffset = useMemo(
        () => (Platform.OS === "ios" ? insets.top + headerH + 8 : 0),
        [insets.top, headerH]
    );
    console.log(question);

    const handleSend = useCallback(() => {
        const t = text.trim();
        if (!t) return;
        //  onSend(t);
        setText("");
        // scroll to bottom (top of inverted list)
        requestAnimationFrame(() => {
            listRef.current?.scrollToOffset({ offset: 0, animated: true });
        });
    }, [text]);

    const renderItem = useCallback(({ item }: { item: Message }) => {
        const mine = item.name === "me";
        return (
            <View style={[styles.row, mine ? styles.rowSelf : styles.rowOther]}>
                {!mine && (
                    <Avatar.Text
                        size={26}
                        label={(item.name?.[0] || "U").toUpperCase()}
                        style={styles.avatar}
                    />
                )}
                <View style={[styles.bubble, mine ? styles.bubbleSelf : styles.bubbleOther]}>
                    {!!item.name && !mine && (
                        <Text variant="labelSmall" style={styles.name}>{item.name}</Text>
                    )}
                    <Text style={styles.messageText}>{item.text}</Text>
                    <Text style={styles.time}>
                        {new Date(item.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </Text>
                </View>
            </View>
        );
    }, []);
    const sections = groupMessagesByDate()
    return (
        <KeyboardAvoidingView
            style={[styles.container, { height }]}   // <-- give the chat area a height inside the dialog
            behavior={Platform.select({ ios: "padding", android: undefined })}
            keyboardVerticalOffset={kbOffset}
        >
            {/* Pinned question header (non-scroll) */}
            {question && (
                <View
                    style={styles.questionWrap}
                    onLayout={(e: LayoutChangeEvent) => setHeaderH(e.nativeEvent.layout.height)}
                >
                    <View style={styles.questionCard}>
                        <Text variant="titleMedium" style={styles.questionTitle}>Question</Text>
                        <Text variant="bodyMedium" style={styles.questionText}>{question}</Text>
                    </View>
                    <Divider />
                </View>
            )}


            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}                  // your existing renderItem
                renderSectionHeader={({ section }) => (
                    <View style={styles.dateHeader}>
                        <Text style={styles.dateHeaderText}>{section.title}</Text>
                    </View>
                )}
                inverted // keep newest at bottom if you want
            />

            {/* Input bar (sticky) */}
            <View style={[styles.inputBar, { paddingBottom: Math.min(insets.bottom, 8) }]}>
                <TextInput
                    mode="outlined"
                    label="Message"
                    value={text}
                    onChangeText={setText}
                    style={styles.input}
                    numberOfLines={2}
                    multiline
                    right={<TextInput.Icon icon="paperclip" onPress={() => { /* attach */ }} />}
                    onSubmitEditing={handleSend}
                    returnKeyType="send"
                />
                <IconButton
                    icon="send"
                    size={22}
                    onPress={handleSend}
                    style={styles.sendBtn}
                    mode="contained"
                    disabled={!text.trim()}
                />
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { width: "100%", backgroundColor: "#f8fafb04" },

    questionWrap: {
        backgroundColor: "#ffffff07",
        paddingHorizontal: 12,
        paddingTop: 8,
        paddingBottom: 8,
    },
    questionCard: {
        backgroundColor: "#eef8fa",
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "rgba(0,0,0,0.06)",
    },
    questionTitle: { fontWeight: "700", marginBottom: 4, color: "#1f2a37" },
    questionText: { color: "#334155" },

    list: { flex: 1 },
    listContent: { paddingHorizontal: 12, paddingVertical: 12 },

    row: { flexDirection: "row", marginBottom: 10, alignItems: "flex-end" },
    rowOther: { justifyContent: "flex-start" },
    rowSelf: { justifyContent: "flex-end" },
    avatar: { marginRight: 8, backgroundColor: "#94a3b8" },

    bubble: {
        maxWidth: "80%",
        borderRadius: 16,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    bubbleOther: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 6,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "rgba(0,0,0,0.08)",
    },
    bubbleSelf: {
        backgroundColor: "#e6f7fb0c",
        borderTopRightRadius: 6,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "rgba(49,148,160,0.25)",
    },

    name: { marginBottom: 2, color: "#475569" },
    messageText: { color: "#0f172a" },
    time: { alignSelf: "flex-end", opacity: 0.55, marginTop: 4, fontSize: 11 },

    inputBar: {
        flexDirection: "row",
        alignItems: "flex-end",
        gap: 8,
        paddingHorizontal: 8,
        paddingTop: 6,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "rgba(0,0,0,0.12)",
        backgroundColor: "#ffffff07",
    },
    input: { flex: 1, padding: 2, borderRadius: 12 },
    sendBtn: { backgroundColor: "#3194a0", borderRadius: 10, color: '#ffffff' },
    dateHeader: {
        alignSelf: "center",
        marginVertical: 8,
        backgroundColor: "#e5e7eb",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    dateHeaderText: {
        fontSize: 12,
        color: "#374151",
        fontWeight: "500",
    },

});
