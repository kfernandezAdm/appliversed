
const products = require('../../models').Product;
const sells = require('../../models').Sells;
const complaints = require('../../models').Complaints;


exports.getDashboardPage = async (req, res) => {
  try {
    return res.render('dashboard', {}, (err, html) => {
      if (err) { console.log(err) }
      
      return res.status(200).send(html);
    })
  } catch (error) {
    
  }
};

// crud for main
// crud for products

exports.getProducts = async (req, res) => {
   try {
    const id = req.query.id;

    if (id) {
      const product = await products.findOne({
        where: {
          id
        }
      });

      if (product) {
        return res.status(200).json({
          product
        });
      } else {
        return res.status(404).json({
          message: 'Product not found'
        });
      }
    } else {
      const product = await products.findAll();

      if (product) {
        return res.status(200).json({
          product
        });
      } else {
        return res.status(404).json({
          message: 'Products not found'
        });
      }
    }
   } catch (error) {
    
   }
};


exports.createProduct = async (req, res) => {
  try {
    const { product, description, maxprices, minprice, perks, includes, liked, bought } = req.body;

    const newProduct = await products.create({
      product,
      description,
      maxprices: maxprices? maxprices : 1400,
      minprice: minprice? minprice : 400,
      perks,
      includes,
      liked: null,
      bought
    });

    if (newProduct) {
      return res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
      });
    } else {
      return res.status(500).json({
        message: 'Internal server error'
      });
    }
  } catch (error) {
      console.error('Error in createProduct:', error);
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message,
      });
    }
};

exports.updateProduct = async (req, res) => {
  try {
    const id = req.query.id;
    const { product, description, maxprices, minprice, perks, includes, liked, bought } = req.body;

    const productToUpdate = await products.update({ ...req.body }, { where: { id } });

    if (productToUpdate) {
      return res.status(200).json({
        message: 'Product updated successfully'
      });
    } else {
      return res.status(500).json({
        message: 'Internal server error'
      });
    }
  } catch (error) {
    
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const id = req.query.id;

    // Check if the product exists before attempting to delete it
    const productToDelete = await products.destroy({ where: { id } });

    if (productToDelete) {
      return res.status(200).json({
        message: 'Product deleted successfully',
      });
    } else {
      return res.status(404).json({
        message: 'Product not found',  // Changed to 404 if the product doesn't exist
      });
    }
  } catch (error) {
    // Catch any errors and return a 500 error with the error message
    return res.status(500).json({
      message: 'Internal server error',
      error: error.message,
    });
  }
};



// crud for marketing
// crud for personal
// crud for finanzas
// crud for Sells
// crud for projectos
// crud for quejas






// (req, res) => {
//   try {
//     return res.render('dashboard', {}, (err, html) => {
//       if (err) { console.log(err) }
      
//       return res.status(200).send(html);
//     })
//   } catch (error) {
    
//   }
// }