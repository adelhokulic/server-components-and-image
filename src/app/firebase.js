import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
	apiKey: "AIzaSyAjwAuCd7cIrbCytbifzXtHW6amyfOuddo",
	authDomain: "fir-next-project-13ad7.firebaseapp.com",
	projectId: "fir-next-project-13ad7",
	storageBucket: "fir-next-project-13ad7.firebasestorage.app",
	messagingSenderId: "1098703205857",
	appId: "1:1098703205857:web:e4ea89da51d9a2d3e18ea0",
	measurementId: "G-PT8TNL5EP2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getFirestore(app);
