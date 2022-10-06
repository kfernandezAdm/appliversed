

exports.getHomePage = (req, res) => {
  try {
    
    return res.render('index', {}, (err, html) => {
      if (err) return console.log(err);
      return res.status(200).send(html);
    });
  } catch (errors) {
    return error(errors);
  }
}