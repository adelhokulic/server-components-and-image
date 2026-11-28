import { database } from "@/app/firebase";
import {
	addDoc,
	collection,
	getDoc,
	getDocs,
	doc,
	deleteDoc,
	updateDoc,
} from "firebase/firestore";

export const getProductsFromFirebase = async () => {
	const response = collection(database, "products");
	const responseData = await getDocs(response);
	return responseData.docs.map((product) => {
		return {
			id: product.id,
			...product.data(),
		};
	});
};

export const getProductFromFirebase = async (productId) => {
	const response = doc(database, "products", productId);
	const responseData = await getDoc(response);
	if (!responseData.exists()) {
		return false;
	}
	return {
		id: responseData.id,
		...responseData.data(),
	};
};

export const deleteProduct = async (productId) => {
	const response = doc(database, "products", productId);
	await deleteDoc(response);
};

export const addProduct = async (title, description, price, thumbnail) => {
	const response = collection(database, "products");
	const newDoc = await addDoc(response, {
		title: title,
		description: description,
		price: Number(price),
		thumbnail: thumbnail,
	});
	return {
		id: newDoc.id,
		title: title,
		description: description,
		price: Number(price),
		thumbnail: thumbnail,
	};
};

export const updateProduct = async (
	productId,
	title,
	description,
	price,
	thumbnail,
) => {
	const response = doc(database, "products", productId);
	await updateDoc(response, {
		title: title,
		description: description,
		price: Number(price),
		thumbnail: thumbnail,
	});
};
