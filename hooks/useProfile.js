import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ProfileContext = createContext();

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "user@example.com",
    birthday: "01/01/2000",
    gender: "Male",
    avatar:
      "https://cdn-icons-png.flaticon.com/512/847/847969.png",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const stored = await AsyncStorage.getItem("user_profile");
    if (stored) setProfile(JSON.parse(stored));
  };

  const updateProfile = async (data) => {
    const updated = { ...profile, ...data };
    setProfile(updated);
    await AsyncStorage.setItem("user_profile", JSON.stringify(updated));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => useContext(ProfileContext);
