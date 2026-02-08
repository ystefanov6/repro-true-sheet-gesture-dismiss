import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { View } from "react-native";

const DestinationScreen = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <TrueSheet
        detents={[0.1, 0.5]}
        initialDetentIndex={0}
        dimmedDetentIndex={1}
      />
    </View>
  );
};

export default DestinationScreen;
