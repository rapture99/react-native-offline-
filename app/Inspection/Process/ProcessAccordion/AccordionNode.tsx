import { processTreeNode } from '@/interfaces/process.interface';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Divider, List, RadioButton, Text } from 'react-native-paper';

interface AccordionNodeProps {
    node: processTreeNode;
    onSelect: (node: processTreeNode) => void;
    selectedOption: string;
    level?: number;
}
const ACCENT = '#3194a0';
const AccordionNode: React.FC<AccordionNodeProps> = ({ node, onSelect, selectedOption, level = 0, }) => {
    const [expanded, setExpanded] = useState(false);
    if (!node.children?.length) {
        return (
            <View style={styles.leafRow}>
                <RadioButton.Group
                    onValueChange={() => onSelect(node)}  // Call handleSelectNode when a value is selected
                    value={selectedOption}  // Set the current selected value as node.label
                >
                    <View style={styles.leafInner}>
                        <RadioButton value={node.processlabel} />
                        <Text>{node.processlabel}</Text>
                    </View>

                </RadioButton.Group>
                <Divider style={{ marginVertical: 5 }} />
            </View >
        );
    }
    return (
        <View
            style={[
                styles.accordionContainer,
                expanded && styles.accordionExpanded,

            ]}
        >

            <List.Accordion
                title={node.processlabel}
                expanded={expanded}
                onPress={() => setExpanded((e) => !e)}
                style={styles.accordion}
                titleStyle={[styles.accordionTitle, expanded && styles.accordionTitleExpanded]}
                right={(props) => <List.Icon {...props} icon={expanded ? 'chevron-up' : 'chevron-down'} />}
            >
                {node.children.map((child, idx) => (
                    <AccordionNode
                        key={`${node.processlabel}-${idx}`}
                        node={child}
                        onSelect={onSelect}
                        selectedOption={selectedOption}
                        level={level + 1}
                    />
                ))}
            </List.Accordion>
        </View>
    )
}

const styles = StyleSheet.create({
    leafRow: {
        paddingVertical: 8,
    },
    leafInner: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    accordionContainer: {
        borderRadius: 8,
        marginVertical: 2,
    },
    accordion: {
        borderRadius: 8,
    },
    accordionExpanded: {
        backgroundColor: 'rgba(49,148,160,0.12)',
        borderLeftWidth: 3,
        borderLeftColor: ACCENT,
    },
    accordionTitle: {
        fontWeight: '600',
    },
    accordionTitleExpanded: {
        color: ACCENT,
        fontWeight: '700',
    },
});
export default AccordionNode