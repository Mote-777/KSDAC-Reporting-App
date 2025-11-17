import { initializeApp, getApps, getApp } from "firebase/app";
import { 
    getAuth, 
    GoogleAuthProvider, 
    signInWithPopup, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    sendEmailVerification,
    type User
} from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAVSvNqfXPZjiff-wbZVuY8CiITDbke44o",
  authDomain: "ksdacreportv1.firebaseapp.com",
  projectId: "ksdacreportv1",
  storageBucket: "ksdacreportv1.appspot.com",
  messagingSenderId: "762547753947",
  appId: "1:762547753947:web:40e987b93604965c850dfe",
  measurementId: "G-WDKZ1S61EQ"
};

// FIX: Switched from a namespace import to named imports for "firebase/app" functions.
// This is the correct pattern for Firebase v9+ and resolves the module errors where 'getApps', 'initializeApp', and 'getApp' were not found.
// The logic correctly initializes Firebase in an idempotent way to prevent re-initialization errors.
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Export auth functions to be used in components
export { 
    signInWithPopup, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    sendEmailVerification,
    User
};
