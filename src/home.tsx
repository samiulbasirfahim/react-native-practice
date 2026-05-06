import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LegendList } from '@legendapp/list';
import { StaticScreenProps, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '.';

export default function Home() {
    const navigation =
        useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const data = [
        {
            title: 'Flash List',
            onPress: () => {
                navigation.push('FlashList');
            },
        },

        {
            title: 'Flat List',
            onPress: () => {
                navigation.push('FlatList');
            },
        },
        {
            title: LegendList,
            onPress: () => {
                navigation.push('LegendList');
            },
        },
    ];

    return (
        <SafeAreaView>
            <View>
                <LegendList
                    data={data}
                    renderItem={item => {
                        return (
                            <Pressable
                                onPress={item.item.onPress}
                                style={[
                                    styleSheet.linkButton,
                                    item.index !== data.length - 1 && styleSheet.isNonLast,
                                ]}
                            >
                                <Text>{item.item.title}</Text>
                            </Pressable>
                        );
                    }}
                />
            </View>
        </SafeAreaView>
    );
}

const styleSheet = StyleSheet.create({
    linkButton: {
        paddingVertical: 16,
        paddingHorizontal: 30,
        backgroundColor: 'hotpink',
    },
    isNonLast: {
        borderBottomColor: 'aqua',
        borderBottomWidth: 2,
    },
});
