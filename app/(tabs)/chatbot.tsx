import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Markdown from "react-native-markdown-display";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Input from "@/components/input";
import Button from "@/components/button";

import { Colors } from "@/constant/Colors";

export default function Chatbot() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState({ role: "user", message: "" });
  const scrollViewRef = useRef<ScrollView>(null);

  const loadMessages = async () => {
    const messages = await AsyncStorage.getItem("messages");
    if (messages) setMessages(JSON.parse(messages));
  };

  const saveMessages = async (message: any) => {
    await AsyncStorage.setItem("messages", JSON.stringify(messages));
  };

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  useEffect(() => {
    // Ensure scroll happens after the UI has updated
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  async function sendMessage({ message }: { message: string }) {
    if (!message) return;
    setMessages((prevMessages) => [...prevMessages, { role: "user", message }]);

    // Scroll to bottom after user message is added
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);

    const response = await fetch("https://nutridetect-api.vercel.app/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ chat: message }),
    });
    const data = await response.json();
    setMessages((prevMessages) => [
      ...prevMessages,
      { role: "bot", message: data.content },
    ]);

    // Scroll to bottom after bot response is received
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <Text style={styles.title}>NutriBot</Text>

        <ScrollView
          ref={scrollViewRef}
          style={styles.chatContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Message */}
          {messages.map((message, index) => (
            <View
              key={index}
              style={[
                styles.messageBubble,
                message.role === "user"
                  ? styles.userMessage
                  : styles.botMessage,
              ]}
            >
              <Markdown>{message.message}</Markdown>
            </View>
          ))}
        </ScrollView>

        {/* Input Field */}
        <View style={styles.inputContainer}>
          <Input
            placeholder="Tulis pesan disini..."
            value={input.message}
            onChangeText={(message) => setInput({ ...input, message })}
            style={{ flex: 1 }}
          />
          <Button
            title="Kirim"
            onPress={() => {
              sendMessage(input);
              setInput({ ...input, message: "" });
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Blue50,
    padding: 20,
    paddingBottom: 0,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: Colors.Blue600,
  },
  chatContainer: {
    flex: 1,
    padding: 20,
  },
  messageBubble: {
    borderRadius: 10,
    paddingVertical: 0,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  userMessage: {
    backgroundColor: Colors.Blue400,
    alignSelf: "flex-end",
    maxWidth: "80%",
  },
  botMessage: {
    backgroundColor: Colors.White,
    alignSelf: "flex-start",
    maxWidth: "80%",
  },
  messageText: {
    fontSize: 14,
    color: Colors.Blue950,
    lineHeight: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 8,
    marginBottom: 4,
  },
});
