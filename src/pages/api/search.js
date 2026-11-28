import { getProductsFromFirebase } from "@/services/productService";

const Handler = async (req, res) => {
	if (!req.query.query) {
		return res.status(400).json({ message: "Please provide a search term." });
	}

	const products = await getProductsFromFirebase();
	const results = products.filter((product) =>
		product.title.toLowerCase().includes(req.query.query.toLowerCase()),
	);
	res.status(200).json(results);
};

export default Handler;
