import { searchProductByQuery } from "@/services/productService";

const Handler = async (req, res) => {
	if (!req.query.query) {
		return res
			.status(400)
			.json({ message: "Please provide a search term." });
	}

	const data = await searchProductByQuery(req.query.query);
	res.status(200).json(data.products);
};

export default Handler;
