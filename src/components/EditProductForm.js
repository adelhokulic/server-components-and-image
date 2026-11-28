"use client";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import { useState } from "react";
import { updateProduct } from "@/services/productService";

const EditProductForm = ({ product }) => {
	const [title, setTitle] = useState(product.title);
	const [description, setDescription] = useState(product.description);
	const [price, setPrice] = useState(product.price);
	const [thumbnail, setThumbnail] = useState(product.thumbnail);
	const [errorMessage, setErrorMessage] = useState("");

	const saveEditedProduct = async (e) => {
		e.preventDefault();

		if (
			title.trim() === "" ||
			description.trim() === "" ||
			price === "" ||
			thumbnail.trim() === "" ||
			!thumbnail.startsWith("https://cdn.dummyjson.com/")
		) {
			setErrorMessage("Invalid data. Please check all fields.");
			return;
		}
		try {
			await updateProduct(product.id, title, description, price, thumbnail);
			window.location.href = `/product/${product.id}`;
		} catch (error) {
			setErrorMessage("Could not save changes. Please try again.");
		}
	};
	return (
		<Form
			onSubmit={saveEditedProduct}
			className="form-card d-flex flex-column gap-3"
		>
			<Form.Group controlId="title">
				<Form.Label>Title</Form.Label>
				<Form.Control
					type="text"
					name="title"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
				/>
			</Form.Group>

			<Form.Group controlId="description">
				<Form.Label>Description</Form.Label>
				<Form.Control
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					as="textarea"
					name="description"
					rows={4}
				/>
			</Form.Group>

			<Form.Group controlId="price">
				<Form.Label>Price ($)</Form.Label>
				<Form.Control
					value={price}
					onChange={(e) => setPrice(e.target.value)}
					type="number"
					name="price"
					min="0"
					step="0.01"
				/>
			</Form.Group>

			<Form.Group controlId="thumbnail">
				<Form.Label>Thumbnail</Form.Label>
				<Form.Control
					value={thumbnail}
					onChange={(e) => setThumbnail(e.target.value)}
					type="text"
					name="thumbnail"
				/>
			</Form.Group>

			{errorMessage && (
				<Alert variant="danger" className="mb-0">
					{errorMessage}
				</Alert>
			)}

			<Button type="submit" size="lg">
				Save Changes
			</Button>
		</Form>
	);
};

export default EditProductForm;
