"use client";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";

const Register = () => {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [price, setPrice] = useState("");
	const [thumbnail, setThumbnail] = useState("");
	const [errorMessage, setErrorMessage] = useState("");
	const [addedProduct, setAddedProduct] = useState(null);

	const addProduct = async (e) => {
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
		const response = await fetch("/api/register", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				title: title,
				description: description,
				price: Number(price),
				thumbnail: thumbnail,
			}),
		});
		const data = await response.json();
		if (!response.ok) {
			setErrorMessage(data.message);
			return;
		}
		setAddedProduct(data);
		setTitle("");
		setDescription("");
		setPrice("");
		setThumbnail("");
		setErrorMessage("");
	};
	return (
		<Container as="main" className="page-main form-page">
			<a href="/" className="back-link">
				← Back To Products
			</a>
			<h1 className="page-title">Add Product</h1>

			<Form
				onSubmit={addProduct}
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
						as="textarea"
						name="description"
						rows={4}
						value={description}
						onChange={(e) => setDescription(e.target.value)}
					/>
				</Form.Group>

				<Form.Group controlId="price">
					<Form.Label>Price ($)</Form.Label>
					<Form.Control
						type="number"
						name="price"
						min="0"
						step="0.01"
						value={price}
						onChange={(e) => setPrice(e.target.value)}
					/>
				</Form.Group>

				<Form.Group controlId="thumbnail">
					<Form.Label>Thumbnail</Form.Label>
					<Form.Control
						type="text"
						name="thumbnail"
						value={thumbnail}
						onChange={(e) => setThumbnail(e.target.value)}
					/>
					<Form.Text className="form-hint d-block mt-2">
						USE FOR TEST:
						https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp
					</Form.Text>
				</Form.Group>

				{errorMessage && (
					<Alert variant="danger" className="mb-0">
						{errorMessage}
					</Alert>
				)}

				<Button type="submit" size="lg">
					Add Product
				</Button>
			</Form>
			{addedProduct && (
				<div className="added-product">
					<ProductCard product={addedProduct} />
				</div>
			)}
		</Container>
	);
};

export default Register;
