import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
    createStaticNavigation,
    StaticParamList,
} from '@react-navigation/native';
import FlashList from './flashlist';
import Home from './home';
import FlatList from './flatlist';
import LegendList from './legendlist';

const RootStack = createNativeStackNavigator({
    screens: {
        Home: Home,
        FlashList: FlashList,
        FlatList: FlatList,
        LegendList: LegendList,
    },
    screenOptions: props => ({
        headerShown: false,
    }),
});

export const Navigation = createStaticNavigation(RootStack);

export type RootStackParamList = StaticParamList<typeof RootStack>;

export default function App() {
    return <Navigation />;
}
