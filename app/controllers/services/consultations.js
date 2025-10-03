const nodemailer = require("nodemailer");
const { services } = require('./listServices')

exports.getServicesPage = async (req, res) => {
  try {
    return await res.render(
      "services",
      { title: "Services", services },
      (err, html) => {
        if (err) {
          console.log(err);
        }

        res.send(html);
      }
    );
  } catch (error) {
    console.error(error);
  }
};

exports.getServicePage = async (req, res) => {
  const slug = req.params.slug;

  try {
    const service = services.find((s) => s.slug === slug);

    res.render("service", { service }, (err, html) => {
      if (err) throw Error(err);

      res.send(html);
    });
  } catch (error) {
    console.error(error);
  }
};

exports.getConsultationsPage = (req, res) => {
  const { service } = req.query;
  try {
    if (service) {
      return res.render("consultations", { service }, (err, html) => {
        if (err) console.log(err);

        return res.status(200).send(html);
      });
    }
    return res.render("consultations", { services }, (err, html) => {
      if (err) console.log(err);

      return res.status(200).send(html);
    });
  } catch (error) {}
};

exports.postConsultationForm = async (req, res) => {
  const data = req.body;
  try {
    console.log(req.body);

    // Persist in DB
    try {
      const { Consultation } = require("../../models");
      // await Consultation.create({
      //   name: req.body.name,
      //   lastname: req.body.lastname,
      //   phone: req.body.phone,
      //   email: req.body.email,
      //   services: req.body.services,
      //   comment: req.body.comment,
      //   status: 'new'
      // });

      await Consultation.create({
        businessName: req.body.business_name,
        website: req.body.website,
        service: req.body.service,
        contact_name: req.body.contact_name,
        email:req.body.email,
        phone: req.body.phone,
        preferred_date: req.body.preferred_date,
        details: req.body.details,
        status: "new",
      });
    } catch (dbErr) {
      console.error("Persist consultation error:", dbErr);
    }

    const msg = {
      to: "kfernandezadm@appliversed.com", // Change to your recipient
      from: "kfernandezadm@appliversed.com", // Change to your verified sender
      subject: "Service Requested " + req.body.service,
      html: `<h1>Full Name ${req.body.contact_name}</h1>
      <p>You have a possible client</p>
      <h2>Data: ${req.body.preferred_date} </h2>
      <h2>Description:</h2>
        <p>${req.body.detials}<p>


      <h2>Contact:</h2>
      <div>
       <p>Phone: ${req.body.phone}</p>
       <p>Email: ${req.body.email}</p>
       </div>
      `,
    };
    const transporter = nodemailer.createTransport({
      service: "gmail.com",
      auth: {
        user: "kfernandezadm@appliversed.com",
        pass: "hvyk umqi bbaw uaib",
      },
    });

    transporter.sendMail(msg, (error, info) => {
      if (error) {
        console.error(error);
      } else {
        console.log("Email sent: " + info.response);
      }
    });

    res.redirect("/");
  } catch (error) {
    console.log(error);
  }
};

const serviceProvider = (services) => {
  switch (services) {
    case "product_design":
    case "custom_landing_website":
    case "custom_website":
      console.log("kevin is selected");
      return "kevinfernandezsoftdev@gmail.com";
    case "digital_brand":
      return "denissa.osorio@hotmail.com";

    case "digital_marketing":
      return "yulitsaosorio5@gmail.com";
    default:
      break;
  }
};
