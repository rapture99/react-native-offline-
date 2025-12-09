import React from 'react';
import { View } from 'react-native';
type InspectionOperatorProp = {
    ExtraComponent?: React.ReactNode
};

const InspectionOperator = ({ ExtraComponent }: InspectionOperatorProp) => {
    return (

        <View style={{ marginTop: 20 }}>
            {ExtraComponent}

        </View>
    )
}

export default InspectionOperator