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
      subject: "Service Requested "+req.body.services,
      html: `<h1>Full Name ${req.body.name + " " + req.body.lastname}</h1>
      <p>You have a possible client</p>
      <h2>Description:</h2>
        <p>${req.body.comment}<p>

      <h2>Contact:</h2>
      <div>
       <p>Phone: ${req.body.phone}</p>
       <p>Email: ${req.body.email}</p>
       </div>
      `,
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
      return "kfernandezadm@appliversed.com"
    case "digital_brand":
      return "denissa@appliversed.com"
    
    case "digital_marketing":
      return "yulitsa@appliversed"
    default:
      break;
  }
}