import { HardwareData, TreeNode } from '@/interfaces/hardware.interface';
import React from 'react';
import { StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AccordionNode from './AccordionNode';
interface HardwareObservationStepProps {
    onSelect: (node: TreeNode) => void;
    selectedOption: string
}

const HardwareObservationStep: React.FC<HardwareObservationStepProps> = ({ onSelect, selectedOption }) => {

    return (
        <Card style={styles.card} elevation={1}>
            {HardwareData.map((node, index) => (
                <AccordionNode key={index} node={node} onSelect={onSelect} selectedOption={selectedOption} />
            ))}
        </Card>
    )
}
const styles = StyleSheet.create({
    card: {
        margin: hp(0.5),

    },
});

export default HardwareObservationStep