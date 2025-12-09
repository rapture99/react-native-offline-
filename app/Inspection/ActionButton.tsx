import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, useTheme } from 'react-native-paper';

const ActionButton = ({ isFirst,
    isLast,
    currentQuestionData,
    normalizedUserRank,
    navigateQuestion,
    handleSaveUserProgress,
}: {
    isFirst: boolean;
    isLast: boolean;
    currentQuestionData: any;
    normalizedUserRank: string;
    navigateQuestion: (dir: 'previous' | 'next') => void;
    handleSaveUserProgress: () => void;
}) => {
    const theme = useTheme();
    const canSave =
        ((currentQuestionData?.Ranks ?? '')
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '') === normalizedUserRank) || normalizedUserRank === 'master';
    return (
        <View style={styles.absoluteBar}>
            {/* Prev */}
            <Button
                mode="outlined"
                onPress={() => navigateQuestion('previous')}
                disabled={isFirst}
                style={[
                    styles.btn,
                    { backgroundColor: '#3194a0', opacity: isFirst ? 0.5 : 1 },
                ]}
                contentStyle={styles.btnContent}
                labelStyle={{ color: '#ffffff' }}
            >
                Prev
            </Button>

            {/* Save + Next */}
            <View style={styles.row}>
                {canSave ? (
                    <Button
                        mode="outlined"
                        onPress={handleSaveUserProgress}
                        style={[styles.btn, { backgroundColor: '#3194a0' }]}
                        contentStyle={styles.btnContent}
                        labelStyle={{ color: '#ffffff' }}
                    >
                        Save
                    </Button>
                ) : null}

                <Button
                    mode="outlined"
                    onPress={() => navigateQuestion('next')}
                    disabled={isLast}
                    style={[
                        styles.btn,
                        { backgroundColor: '#3194a0', opacity: isLast ? 0.5 : 1 },
                    ]}
                    contentStyle={styles.btnContent}
                    labelStyle={{ color: '#ffffff' }}
                >
                    Next
                </Button>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    absoluteBar: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24, // ~ $6
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 20, // or use marginRight on the first button if columnGap not available
    },
    btn: {
        width: 120,

        backgroundColor: 'transparent',
        color: '#ffffff'
    },
    btnContent: {
        height: 44, // approx size="$6"
        color: '#ffffff'
    },
});
export default ActionButton