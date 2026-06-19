# `@expo/ui` `DateTimePicker` (`display="inline"`) resizes on first date selection inside an `overFullScreen` Modal

## Summary

When the `@expo/ui` drop-in `DateTimePicker` is rendered with `display="inline"` inside a React Native `Modal` whose `presentationStyle` is `"overFullScreen"`, the inline calendar is laid out at the **wrong (smaller) size on first render**. As soon as the user taps a date for the first time, the calendar **grows / jumps to its correct size**. The layout should be stable from the first render — it should not change size when a date is selected.

## Environment

| | |
|---|---|
| `expo` | 56.0.12 |
| Expo CLI | 56.1.16 |
| `@expo/ui` | 56.0.18 |
| `react-native` | 0.85.3 |
| `react` | 19.2.3 |
| Platform | iOS |
| Host OS | macOS 26.5.1 (build 25F80) |
| Runtime | Expo Go |

## What triggers it

The bug only appears when **both** of these are true:

1. The `Modal`'s `presentationStyle` is `"overFullScreen"`.
2. The `DateTimePicker` uses `display="inline"`.

With `presentationStyle="pageSheet"` the calendar is sized correctly from the first render and selecting a date does not resize it.

## Reproduction steps

1. Create a new Expo SDK 56 app and install `@expo/ui` (`npx expo install @expo/ui`).
2. Replace `App.js` with the [minimal reproduction](#minimal-reproduction-appjs) below.
3. Run the app on iOS in Expo Go (`npx expo start`).
4. Tap **Open calendar** to present the modal.
5. Observe the inline calendar's size when the modal first appears.
6. Tap any date in the calendar.

### Expected

The inline calendar renders at its final size immediately and keeps that size when a date is selected.

### Actual

The calendar first renders at a smaller/incorrect size. On the **first** date tap it suddenly grows to its correct size (a visible layout jump).

## Minimal reproduction (`App.js`)

```js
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
```

## Notes

- This looks like the SwiftUI inline `DatePicker`'s intrinsic content size not being measured/propagated correctly on initial layout inside an `overFullScreen` modal, and only being recomputed after the first interaction triggers a re-layout.
- Switching `presentationStyle` to `"pageSheet"` works around the issue.
