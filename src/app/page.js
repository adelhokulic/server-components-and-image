import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/searchBar";
import { getProductsFromFirebase } from "@/services/productService";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
export const dynamic = "force-dynamic";
export default async function Home() {
	const data = await getProductsFromFirebase();
	return (
		<SearchBar>
			<div className="section-head">
				<h2 className="section-title">Products</h2>
				<Button href="/product/register">+ Add New Product</Button>
			</div>
			<Row xs={1} sm={2} lg={3} className="g-4">
				{data.map((product) => {
					return (
						<Col key={product.id}>
							<ProductCard product={product} />
						</Col>
					);
				})}
			</Row>
		</SearchBar>
	);
}
