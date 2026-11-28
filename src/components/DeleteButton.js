"use client";

import { deleteProduct } from "@/services/productService";
import Button from "react-bootstrap/Button";

const DeleteButton = ({ productId }) => {
	const handleDelete = async () => {
		const areYouSure = window.confirm(
			"Are you sure you want to delete this product?",
		);
		if (!areYouSure) {
			return;
		}
		try {
			await deleteProduct(productId);
			window.location.href = "/";
		} catch (error) {
			window.alert("Could not delete the product. Please try again.");
		}
	};
	return (
		<Button
			variant="outline-danger"
			type="button"
			onClick={() => handleDelete()}
		>
			Delete
		</Button>
	);
};

export default DeleteButton;
