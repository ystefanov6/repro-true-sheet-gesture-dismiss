import { Link } from "expo-router";
import { Button, View } from "react-native";

const OriginScreen = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Link href="/destination" asChild>
        <Button title="Open Destination Screen" />
      </Link>
    </View>
  );
};

export default OriginScreen;
