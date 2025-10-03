const { Service } = require('../../models');

exports.renderList = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const size = Math.min(100, Math.max(1, parseInt(req.query.size) || 10));
    const active = req.query.active;
    const where = {};
    if (active === 'true') where.isActive = true;
    if (active === 'false') where.isActive = false;
    const { rows, count } = await Service.findAndCountAll({ where, order: [['createdAt', 'DESC']], limit: size, offset: (page - 1) * size });
    const pages = Math.max(1, Math.ceil(count / size));
    const ok = req.query.ok || '';
    return res.render('dashboard/services', { rows, page: 'services', pagination: { page, size, pages, count, active }, ok }, (err, html) => {
      if (err) return res.status(500).send('Template error');
      return res.status(200).send(html);
    });
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_LIST_ERR', message: 'Failed to load services', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.bulkRemove = async (req, res) => {
  try {
    const ids = Array.isArray(req.body.ids) ? req.body.ids : (req.body.ids || '').split(',').filter(Boolean);
    if (ids.length) await Service.destroy({ where: { id: ids } });
    return res.redirect('/api/dashboard/services/view?ok=deleted');
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_BULK_DELETE_ERR', message: 'Failed to bulk delete', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.bulkActive = async (req, res) => {
  try {
    const ids = Array.isArray(req.body.ids) ? req.body.ids : (req.body.ids || '').split(',').filter(Boolean);
    const isActive = req.body.isActive === 'true';
    if (ids.length) await Service.update({ isActive }, { where: { id: ids } });
    return res.redirect('/api/dashboard/services/view?ok=updated');
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_BULK_ACTIVE_ERR', message: 'Failed to bulk set active', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.list = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const size = Math.min(100, Math.max(1, parseInt(req.query.size) || 10));
    const active = req.query.active;
    const where = {};
    if (active === 'true') where.isActive = true;
    if (active === 'false') where.isActive = false;
    const { rows, count } = await Service.findAndCountAll({ where, order: [['createdAt', 'DESC']], limit: size, offset: (page - 1) * size });
    const pages = Math.max(1, Math.ceil(count / size));
    return res.status(200).json({ rows, pagination: { page, size, pages, count } });
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_LIST_ERR', message: 'Failed to list services', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.getOne = async (req, res) => {
  try {
    const row = await Service.findByPk(req.params.id);
    if (!row) return res.status(404).json({ code: 'SERVICE_NOT_FOUND', message: 'Not found', context: { id: req.params.id } });
    return res.status(200).json({ row });
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_GET_ERR', message: 'Failed to get service', context: { id: req.params.id }, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.create = async (req, res) => {
  try {
    const payload = (({ key, title, description, isActive }) => ({ key, title, description, isActive: isActive !== 'false' }))(req.body);
    await Service.create(payload);
    return res.redirect('/api/dashboard/services/view?ok=created');
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_CREATE_ERR', message: 'Failed to create service', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.body;
    const payload = (({ key, title, description, isActive }) => ({ key, title, description, isActive: isActive !== 'false' }))(req.body);
    await Service.update(payload, { where: { id } });
    return res.redirect('/api/dashboard/services/view?ok=updated');
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_UPDATE_ERR', message: 'Failed to update service', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.body;
    await Service.destroy({ where: { id } });
    return res.redirect('/api/dashboard/services/view?ok=deleted');
  } catch (e) {
    return res.status(500).json({ code: 'SERVICE_DELETE_ERR', message: 'Failed to delete service', context: {}, ...(process.env.DEBUG==='true' ? { stack: e.stack } : {}) });
  }
};

