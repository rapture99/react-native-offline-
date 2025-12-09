import { TreeNode } from '@/interfaces/hardware.interface';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { List, RadioButton, Text } from 'react-native-paper';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface AccordionNodeProps {
    node: TreeNode;
    onSelect: (node: TreeNode) => void;
    selectedOption: string;
    level?: number;
}

const ACCENT = '#3194a0';

const AccordionNode: React.FC<AccordionNodeProps> = ({
    node,
    onSelect,
    selectedOption,
    level = 0,
}) => {
    const [expanded, setExpanded] = useState(false);

    if (!node.children?.length) {
        return (
            <TouchableOpacity style={[styles.leafRow]} onPress={() => onSelect(node)}>
                <RadioButton.Group
                    onValueChange={() => ([])}
                    value={selectedOption}
                >
                    <View style={styles.leafInner}>
                        <RadioButton value={node.label} color={'#3194a0'} />
                        <Text style={{ fontSize: hp(1) }}>{node.label}</Text>
                    </View>
                </RadioButton.Group>

            </TouchableOpacity>
        );
    }

    return (
        <View
            style={[
                styles.accordionContainer,
                expanded && styles.accordionExpanded, { borderWidth: StyleSheet.hairlineWidth, }
            ]}
        >
            <List.Accordion
                title={node.label}
                expanded={expanded}
                onPress={() => setExpanded((e) => !e)}
                style={styles.accordion}
                titleStyle={[styles.accordionTitle, expanded && styles.accordionTitleExpanded]}
                right={(props) => <List.Icon {...props} icon={expanded ? 'chevron-up' : 'chevron-down'} />}
            >
                {node.children.map((child, idx) => (
                    <AccordionNode
                        key={`${node.label}-${idx}`}
                        node={child}
                        onSelect={onSelect}
                        selectedOption={selectedOption}
                        level={level + 1}
                    />

                ))}
            </List.Accordion>
        </View>
    );
};

const styles = StyleSheet.create({
    leafRow: {
        paddingVertical: hp(0.7),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#00000035'

    },
    leafInner: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 5
    },
    accordionContainer: {
        borderRadius: 8,
        marginVertical: 2,

    },
    accordion: {
        borderRadius: 8,
    },
    accordionExpanded: {
        backgroundColor: 'rgba(49, 149, 160, 0.06)',
        borderLeftColor: ACCENT,
        marginLeft: 2,

    },
    accordionTitle: {
        fontWeight: '600',
    },
    accordionTitleExpanded: {
        color: ACCENT,
        fontWeight: '700',
    },
});

export default AccordionNode;
