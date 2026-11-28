import { getProductFromFirebase } from "@/services/productService";
import Container from "react-bootstrap/Container";
import EditProductForm from "@/components/EditProductForm";

const EditProduct = async ({ params }) => {
	const paramsResponse = await params;
	const data = await getProductFromFirebase(paramsResponse.id);

	if (!data) {
		return <h1 className="not-found">This page doesn't exist</h1>;
	}
	return (
		<Container as="main" className="page-main form-page">
			<a href={`/product/${data.id}`} className="back-link">
				← Back To Product
			</a>
			<h1 className="page-title">Edit Product</h1>
			<EditProductForm product={data} />
		</Container>
	);
};

export default EditProduct;
