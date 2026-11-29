// 카카오 JavaScript 키를 아래 따옴표 안에 붙여 넣으세요. (따옴표는 지우지 마세요)
window.KAKAO_KEY = "9871332a11f6c613fcf4229bf990b346";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAb7zKMgOXiswPEOnF_xat8C-yrgiwUl2s",
  authDomain: "blue-trip-3ec74.firebaseapp.com",
  projectId: "blue-trip-3ec74",
  storageBucket: "blue-trip-3ec74.firebasestorage.app",
  messagingSenderId: "21062534577",
  appId: "1:21062534577:web:ff8613b975e36331aea990"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
