import { Entypo } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

interface RectificationQuestionHeaderProps { section: any, isActive: boolean }
const RectificationQuestionHeader = ({ section, isActive }: RectificationQuestionHeaderProps) => {
    const theme = useTheme()
    const headerBackgroundColor = theme.dark ? '#161616' : '#f5f5f5';
    const textColor = theme.dark ? 'white' : 'black';
    return (
        <View style={{
            backgroundColor: headerBackgroundColor,
            borderRadius: 5,
            padding: 20,
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '90%',
            margin: 5,
            marginLeft: '5%',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            borderWidth: 1,
            borderColor: '#ccc',
            borderBottomWidth: isActive ? 0 : 1,
        }}>
            <Text style={{ color: textColor }}>{section.title}</Text>
            <Entypo name={isActive ? 'chevron-small-down' : 'chevron-small-right'} size={24} color={textColor} />
        </View>
    )
}

export default RectificationQuestionHeader