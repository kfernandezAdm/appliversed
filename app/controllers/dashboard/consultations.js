const { Consultation } = require('../../models');

exports.renderList = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const size = Math.min(100, Math.max(1, parseInt(req.query.size) || 10));
    const status = req.query.status || '';
    const where = {};
    if (status) where.status = status;
    const { rows, count } = await Consultation.findAndCountAll({ where, order: [['createdAt', 'DESC']], limit: size, offset: (page - 1) * size });
    const pages = Math.max(1, Math.ceil(count / size));
    const ok = req.query.ok || '';
    return res.render('dashboard/consultations', { rows, page: 'consultations', pagination: { page, size, pages, count, status }, ok }, (err, html) => {
      if (err) return res.status(500).send('Template error');
      return res.status(200).send(html);
    });
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_LIST_ERR', message: 'Failed to load consultations', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.bulkRemove = async (req, res) => {
  try {
    const ids = Array.isArray(req.body.ids) ? req.body.ids : (req.body.ids || '').split(',').filter(Boolean);
    if (ids.length) await Consultation.destroy({ where: { id: ids } });
    return res.redirect('/api/dashboard/consultations/view?ok=deleted');
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_BULK_DELETE_ERR', message: 'Failed to bulk delete', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.bulkStatus = async (req, res) => {
  try {
    const ids = Array.isArray(req.body.ids) ? req.body.ids : (req.body.ids || '').split(',').filter(Boolean);
    const status = req.body.status;
    if (ids.length && status) await Consultation.update({ status }, { where: { id: ids } });
    return res.redirect('/api/dashboard/consultations/view?ok=updated');
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_BULK_STATUS_ERR', message: 'Failed to bulk update status', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.list = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const size = Math.min(100, Math.max(1, parseInt(req.query.size) || 10));
    const status = req.query.status || '';
    const where = {};
    if (status) where.status = status;
    const { rows, count } = await Consultation.findAndCountAll({ where, order: [['createdAt', 'DESC']], limit: size, offset: (page - 1) * size });
    const pages = Math.max(1, Math.ceil(count / size));
    return res.status(200).json({ rows, pagination: { page, size, pages, count } });
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_LIST_ERR', message: 'Failed to list consultations', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.getOne = async (req, res) => {
  try {
    const row = await Consultation.findByPk(req.params.id);
    if (!row) return res.status(404).json({ code: 'CONSULT_NOT_FOUND', message: 'Not found', context: { id: req.params.id } });
    return res.status(200).json({ row });
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_GET_ERR', message: 'Failed to get consultation', context: { id: req.params.id }, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.create = async (req, res) => {
  try {
    const payload = (({ name, lastname, phone, email, services, comment, status }) => ({ name, lastname, phone, email, services, comment, status: status || 'new' }))(req.body);
    await Consultation.create(payload);
    return res.redirect('/api/dashboard/consultations/view?ok=created');
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_CREATE_ERR', message: 'Failed to create consultation', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.body;
    const payload = (({ name, lastname, phone, email, services, comment, status }) => ({ name, lastname, phone, email, services, comment, status }))(req.body);
    await Consultation.update(payload, { where: { id } });
    return res.redirect('/api/dashboard/consultations/view?ok=updated');
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_UPDATE_ERR', message: 'Failed to update consultation', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.body;
    await Consultation.destroy({ where: { id } });
    return res.redirect('/api/dashboard/consultations/view?ok=deleted');
  } catch (e) {
    return res.status(500).json({ code: 'CONSULT_DELETE_ERR', message: 'Failed to delete consultation', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

