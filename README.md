🛒 My Shop App

React Native (Expo) · Expo Router · AsyncStorage · Permissions

My Shop App is a fully functional mobile e-commerce application built with React Native and Expo Router.
It includes authentication, product browsing, cart management, and a profile system with camera permissions.

📦 Installation

Follow these steps to install and run the project locally:

1️⃣ Install dependencies
npm install

2️⃣ Start the project
npx expo start


You can open the app using:

Expo Go

Android Emulator

iOS Simulator

Custom Dev Build

3️⃣ Required libraries used in the project

(These should already be installed if cloned properly)

npm install expo-router
npm install @react-native-async-storage/async-storage
npm install react-hook-form yup @hookform/resolvers
npm install expo-camera
npm install @expo/vector-icons
npm install react-native-safe-area-context
npm install expo-font

📸 Screenshots

Add your 4 tab screenshots by replacing the images below.

🏠 Home Tab
<img src="app/screenshots/1.jpeg" width="300"/>
🔍 Search Tab
<img src="app/screenshots/2.jpeg" width="300"/>
🛍 Cart Tab
<img src="app/screenshots/3.jpeg" width="300"/>
👤 Profile Tab
<img src="app/screenshots/4.jpeg" width="300"/>

🚀 Features
🔐 Authentication

Login & Register

react-hook-form + yup validation

"Remember me" support

Form error handling

Stored session data

🛍 Product & Details Pages

Product listing

Product details page

Beautiful UI styling

Dynamic product routing (/products/[id])

🛒 Shopping Cart (AsyncStorage)

Add to cart

Remove product

Increase / Decrease quantity

Total price calculation

Persistent cart using AsyncStorage

Cart badge counter in tab bar

👤 Profile

View & edit profile

Upload/change avatar photo

Uses Expo Camera

Saves profile in AsyncStorage

📷 Permissions Library (Expo Camera)

Camera permissions

Take a photo

Preview & save

Front camera support