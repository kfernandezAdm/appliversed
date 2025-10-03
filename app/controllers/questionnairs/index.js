


exports.getCreateQuestionnairePage = (req, res) => {
  try {
    res.render('create-questionnaire', {
      title: 'Create Questionnaire',
      user: req.user,
      csrfToken: req.csrfToken(),
    } , (err, html) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Internal Server Error');
      }
      return res.status(200).send(html);
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
}