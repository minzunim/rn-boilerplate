import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function HomeScreen() {
  return (
    // 웹뷰 영역
    <WebView
      style={styles.container}
      source={{ uri: "http://10.0.2.2:5173" }} // 개발 환경에 따라 uri 분기 처리 필요
      javaScriptEnabled
      domStorageEnabled
      startInLoadingState
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
