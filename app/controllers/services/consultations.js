const sgMail = require('@sendgrid/mail')
sgMail.setApiKey(process.env.SENDGRID_API_KEY)

exports.getConsultationsPage = (req, res) => {
  console.log(process.env.SENDGRID_API_KEY)
  try {

    return res.render('consultations', {}, (err, html) => {
      if (err) console.log(err);

      return res.status(200).send(html);
    })
    
  } catch (error) {
    
  }
}

exports.postConsultationForm = (req, res) => {
  const data = req.body;
  try {
    console.log(req.body);
    
    const msg = {
      to: req.body.email, // Change to your recipient
      from: serviceProvider(req.body.services), // Change to your verified sender
      subject: req.body.services,
      text: `Full Name ${req.body.name + " " + req.body.lastname}
      Description:
        ${req.body.comment}

      Contact:
       Phone: ${req.body.phone}
       Email: ${req.body.email}
      `,
      html: '<strong>and easy to do anywhere, even with Node.js</strong>',
    }
    sgMail
      .send(msg)
      .then(() => {
        console.log('Email sent')
      })
      .catch((error) => {
        console.error(error)
      })

    res.redirect('/');
  } catch (error) {

    console.log(error)
    
  }
}


const serviceProvider = (services) => {
  switch (services) {
    case "product_design":
    case "custom_landing_website":
    case "custom_website":
      console.log("kevin is selected");
      return "kevinfernandezsoftdev@gmail.com"
  
    default:
      break;
  }
}