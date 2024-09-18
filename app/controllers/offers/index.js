const product = require('../../models').Product;

exports.getOffersPage = async (req, res) => {
  try {
    const products = await product.findAll();
    console.log(products);
    res.render("offers", { products }, (err, html) => {
      if (err) {
        console.log(err);
      } else {
        res.send(html);
      }
    });
  } catch (error) {
    
  }
}