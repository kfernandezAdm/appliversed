exports.getSignInPage = (req, res) => {
  try {
    return res.render('login', {}, (err, html) => {
      if (err) console.log(err);

      return res.status(200).send(html);
    })
  } catch (error) {
    
  }
}

exports.getSignUpPage = (req, res) => {
  try {
    return res.render('signup', {}, (err, html) => {
      if (err) console.log(err);

      return res.status(200).send(html);
    })
  } catch (error) {
    
  }
}