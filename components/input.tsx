import { TextInput, StyleSheet } from "react-native";

import { Colors } from "@/constant/Colors";

export default function Input({
  value,
  placeholder,
  onChangeText,
  secureTextEntry,
  style,
}: {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  style?: any;
}) {
  return (
    <TextInput
      autoCapitalize="none"
      value={value}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      onChangeText={onChangeText}
      style={[styles.input, style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 12,
    borderColor: Colors.Blue400,
    color: Colors.Blue400,
  },
});
