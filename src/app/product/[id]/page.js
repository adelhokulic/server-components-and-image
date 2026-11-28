import { getProductFromFirebase } from "@/services/productService";
import Image from "next/image";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import DeleteButton from "@/components/DeleteButton";
import Button from "react-bootstrap/Button";

const ProductId = async ({ params }) => {
	const paramsResponse = await params;
	const data = await getProductFromFirebase(paramsResponse.id);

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
						<Image
							src={data.thumbnail}
							alt={data.title}
							width="600"
							height="600"
						/>
					</div>
				</Col>

				<Col lg={5}>
					<div className="info-card d-flex flex-column gap-3">
						<h1 className="product-title">{data.title}</h1>
						<p className="product-description">{data.description}</p>

						<div className="price-row d-flex align-items-center gap-3">
							<p className="price">{data.price} $</p>
							<Button
								variant="outline-primary"
								href={`/product/${data.id}/edit`}
							>
								Edit
							</Button>
							<DeleteButton productId={data.id} />
						</div>
					</div>
				</Col>
			</Row>
		</Container>
	);
};

export default ProductId;
