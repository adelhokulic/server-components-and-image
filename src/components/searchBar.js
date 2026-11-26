"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";

const SearchBar = ({ children }) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [searchResults, setSearchResults] = useState([]);
	const [isSearching, setIsSearching] = useState(false);

	const search = async (searchTerm, signal) => {
		try {
			const response = await fetch(
				"http://localhost:3000/api/search?query=" + searchTerm,
				{ signal },
			);
			const data = await response.json();
			setIsSearching(false);
			setSearchResults(data);
		} catch (error) {
			if (error.name === "AbortError") {
				return;
			}
			console.error(error);
		}
	};

	useEffect(() => {
		if (!searchTerm.trim()) {
			setIsSearching(false);
			setSearchResults([]);
			return;
		}
		setIsSearching(true);
		const controller = new AbortController();
		const newTimer = setTimeout(() => {
			search(searchTerm, controller.signal);
		}, 300);

		return () => {
			clearTimeout(newTimer);
			controller.abort();
		};
	}, [searchTerm]);
	return (
		<Container as="main" className="page-main">
			<section className="hero-card">
				<p className="hero-label">My Shop</p>
				<h1 className="hero-title">Discover products</h1>
				<p className="hero-text">
					Browse the whole catalog or search for a product by its name.
				</p>
				<Form onSubmit={(e) => e.preventDefault()} role="search">
					<InputGroup className="search-group">
						<InputGroup.Text aria-hidden="true">
							<svg
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2.2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<circle cx="11" cy="11" r="7" />
								<path d="m20 20-3.5-3.5" />
							</svg>
						</InputGroup.Text>
						<Form.Control
							type="text"
							onChange={(e) => setSearchTerm(e.target.value)}
							placeholder="Type Product Name...."
							aria-label="Search products"
						/>
					</InputGroup>
				</Form>
			</section>

			{searchTerm.trim() ? (
				<>
					<div className="section-head">
						<h2 className="section-title">Products</h2>
						{isSearching && (
							<Spinner animation="border" size="sm" role="status" />
						)}
					</div>
					{searchResults.length === 0 && !isSearching && (
						<p className="empty-state">No product found with that name</p>
					)}

					<Row xs={1} sm={2} lg={3} className="g-4">
						{searchResults.map((product) => {
							return (
								<Col key={product.id}>
									<ProductCard product={product} />
								</Col>
							);
						})}
					</Row>
				</>
			) : (
				children
			)}
		</Container>
	);
};

export default SearchBar;
