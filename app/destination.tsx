import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { View } from "react-native";

const DestinationScreen = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <TrueSheet
        detents={[0.2, 0.5]}
        initialDetentIndex={0}
        dimmed={false}
        backgroundColor="red"
      />
    </View>
  );
};

export default DestinationScreen;
