const Product = require('../Models/productModel')

exports.addProduct = async (req, res) => {
    try {
        const newProduct = new Product({
            title: req.body.title,
            des: req.body.des,
            price: req.body.price,
            image: req.file.path
        })
        const result = await newProduct.save()
        res.json({ data: result })
    } catch (error) {
        res.status(500).json({ message: "Error Adding product" })

    }
}


exports.updateProduct = async (req, res) => {
    try {
        const id = req.params.id;

        let updateData = {
            title: req.body.title,
            des: req.body.des,
            price: req.body.price
        };
        if (req.file) {
            updateData.image = req.file.path;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        res.status(200).json({
            message: "Product Updated",
            product: updatedProduct
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error in updating product" });
    }
};

exports.getproduct = async (req, res) => {
    try {
        const product = await Product.find()
        res.json({ message: "Product Found", product })
    } catch (error) {
        console.log(error);

    }
}

exports.getSingleproduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        if (!product) {
            return res.json({ message: "data not found" })
        }
        res.json({ message: "Product Found", product })
    } catch (error) {
        console.log(error);

    }
}

exports.deletProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id)
        if (!deletedProduct) {
            return res.json({ message: "Product id is missing" })
        }
        res.json({ message: "Product Deleted", deletedProduct })
    } catch (error) {
        console.log(error);

    }
}