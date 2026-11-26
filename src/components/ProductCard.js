import Image from "next/image";
import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardTitle from "react-bootstrap/CardTitle";
import CardText from "react-bootstrap/CardText";
import Button from "react-bootstrap/Button";

const ProductCard = ({ product }) => {
	return (
		<Card className="product-card">
			<div className="product-card__image-wrap">
				<Image
					className="product-card__image"
					src={product.thumbnail}
					alt={product.title}
					width="500"
					height="300"
				/>
			</div>
			<CardBody className="d-flex flex-column gap-2 p-4">
				<CardTitle as="h2" className="product-card__title">
					{product.title}
				</CardTitle>
				<CardText className="product-card__text">
					{product.description}
				</CardText>
				<div className="d-flex align-items-center justify-content-between gap-2 mt-auto pt-2">
					<p className="price">{product.price} $</p>
					<Button href={`/product/${product.id}`} size="sm">
						View Details
					</Button>
				</div>
			</CardBody>
		</Card>
	);
};

export default ProductCard;
