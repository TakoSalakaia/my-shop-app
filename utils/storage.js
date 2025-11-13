import AsyncStorage from "@react-native-async-storage/async-storage";

export const storage = {
  async get(key, fallback = null) {
    const v = await AsyncStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  },
  async set(key, value) {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  async remove(key) {
    await AsyncStorage.removeItem(key);
  }
};
