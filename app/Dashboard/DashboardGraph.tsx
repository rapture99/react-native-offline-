import Bargraph from '@/components/Bargraph';
import PieGraph from '@/components/PieChart'; // <— ensure this path matches the file
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const DashboardGraph = () => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Bargraph />
            <PieGraph />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: wp('1%'),
        paddingVertical: hp('0%'),
    },
});

export default DashboardGraph;
