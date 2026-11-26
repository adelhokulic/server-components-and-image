import { getProductById } from "@/services/productService";
import Image from "next/image";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Badge from "react-bootstrap/Badge";

const ProductId = async ({ params }) => {
	const paramsResponse = await params;
	const data = await getProductById(paramsResponse.id);

	if (!data) {
		return <h1 className="not-found">This page doesn't exist</h1>;
	}
	return (
		<Container as="main" className="page-main product-page">
			<a href="/" className="back-link">
				← Back To Products
			</a>

			<Row className="g-4 g-lg-5 align-items-start">
				<Col lg={7}>
					<div className="product-gallery">
						{data.images.map((image) => {
							return (
								<Image
									key={image}
									src={image}
									alt={`${data.title}`}
									width="600"
									height="600"
								/>
							);
						})}
					</div>
				</Col>

				<Col lg={5}>
					<div className="info-card d-flex flex-column gap-3">
						<p className="product-category mb-0">{data.category}</p>
						<h1 className="product-title">{data.title}</h1>
						<p className="product-rating">★ {data.rating} / 5</p>
						<p className="product-description">{data.description}</p>

						<div className="price-row d-flex align-items-center gap-3">
							<p className="price">{data.price} $</p>
							<Badge bg="danger" pill className="fs-6">
								-{data.discountPercentage}%
							</Badge>
						</div>

						<div className="d-flex flex-wrap align-items-center gap-3">
							<span className="tech-pill">{data.availabilityStatus}</span>
							<span className="stock-text">In stock: {data.stock}</span>
						</div>
					</div>
				</Col>
			</Row>
		</Container>
	);
};

export default ProductId;
