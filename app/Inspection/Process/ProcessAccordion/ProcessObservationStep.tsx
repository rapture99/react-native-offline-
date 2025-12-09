import { processtreeData, processTreeNode } from '@/interfaces/process.interface';
import React from 'react';
import { StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import AccordionNode from './AccordionNode';
interface ProcessObservationStepProps {
    onSelect: (node: processTreeNode) => void;
    selectedOption: string
}
const ProcessObservationStep: React.FC<ProcessObservationStepProps> = ({ onSelect, selectedOption }) => {
    return (
        <Card style={styles.card} elevation={1}>
            {processtreeData.map((node, index) => (
                <AccordionNode key={index} node={node} onSelect={onSelect} selectedOption={selectedOption} />
            ))}
        </Card>
    )
}
const styles = StyleSheet.create({
    card: {
        margin: 10,
        marginHorizontal: 15,
    },
});
export default ProcessObservationStep