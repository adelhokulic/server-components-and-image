import { addProduct } from "@/services/productService";

const Handler = async (req, res) => {
	if (req.method !== "POST") {
		return res.status(405).json({ message: "Method not allowed" });
	}

	const { title, description, price, thumbnail } = req.body || {};

	if (
		typeof title !== "string" ||
		title.trim() === "" ||
		typeof description !== "string" ||
		description.trim() === "" ||
		typeof price !== "number" ||
		price < 0 ||
		typeof thumbnail !== "string" ||
		!thumbnail.startsWith("https://cdn.dummyjson.com/")
	) {
		return res.status(400).json({ message: "Data not valid" });
	}
	try {
		const newProduct = await addProduct(title, description, price, thumbnail);
		res.status(201).json(newProduct);
	} catch (error) {
		res
			.status(500)
			.json({ message: "Could not save the product. Please try again." });
	}
};

export default Handler;
