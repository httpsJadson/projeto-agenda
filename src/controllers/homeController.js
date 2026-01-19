const Contato = require('../models/contatoModel');

exports.index = async (req, res) => {
  const ownerId = req.session.user ? req.session.user._id : null;
  const contatos = await Contato.buscaContatos(ownerId);
  res.render('index', { contatos });
};
