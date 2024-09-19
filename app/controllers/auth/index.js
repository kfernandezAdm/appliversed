const dotenv = require('dotenv');

exports.getSignInPage = (req, res) => {
  try {
    return res.render('login', { message: null }, (err, html) => {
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

exports.postSignIn = (req, res) => {
  try {
    const { key } = req.body;


    console.log(key);
    console.log(process.env.KEY);

    if (!key) {
      return res.status(400).render('login', { message: 'Key is required.' });
    }

    if (key != process.env.KEY) {
      return res.status(401).render('login', { message: 'Invalid key. Please try again.' });
    }

    req.session.isAuthenticated = true;
    return res.redirect('/dashboard/main');

  } catch (error) {
    console.error('Authentication error:', error);
    res.status(500).render('login', { message: 'Internal Server Error' });
  }
};


exports.deleteSession = (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ message: 'Failed to log out' });
    }

    res.clearCookie('connect.sid');  // Clear the session cookie

    return res.redirect('/');  // Redirect after session is destroyed and cookie is cleared
  });
};





exports.guard = (req, res, next) => {
  console.log('Guarding');
  if (req.session.isAuthenticated) {
    next();
  } else {
    res.redirect('/auth/login');
  }
}