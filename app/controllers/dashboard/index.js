

exports.getDashboardPage = (req, res) => {
  try {
    return res.render('dashboard', {}, (err, html) => {
      if (err) { console.log(err) }
      
      return res.status(200).send(html);
    })
  } catch (error) {
    
  }
}