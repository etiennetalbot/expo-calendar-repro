import DateTimePicker from "@expo/ui/community/datetime-picker";
import { useState } from "react";
import { Button, Modal, StyleSheet, View } from "react-native";

export default function App() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [date, setDate] = useState(new Date());

  return (
    <View style={styles.container}>
      <Button title="Open calendar" onPress={() => setIsModalVisible(true)} />

      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="overFullScreen"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalContent}>
          <DateTimePicker
            value={date}
            mode="date"
            display="inline"
            presentation="inline"
            onValueChange={(_, selectedDate) => setDate(selectedDate)}
          />
          <Button title="Done" onPress={() => setIsModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  modalContent: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
});
