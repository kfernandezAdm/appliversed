exports.getAppointmentsPage = (req, res) => {
  try {

    return res.render('appointments', {}, (err, html) => {
      if (err) console.log(err);

      return res.status(200).send(html);
    })
    
  } catch (error) {
    
  }
}