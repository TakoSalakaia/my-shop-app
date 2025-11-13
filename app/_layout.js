import { Slot, Stack } from "expo-router";
import { CartProvider } from "../hooks/useCart";
import { ProfileProvider } from "../hooks/useProfile";

export default function RootLayout() {
  return (
    <ProfileProvider>
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Slot />
        </Stack>
      </CartProvider>
    </ProfileProvider>
  );
}
