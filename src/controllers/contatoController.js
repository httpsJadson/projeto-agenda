const Contato = require('../models/contatoModel')

exports.index = (req, res) => {
    res.render('contato', {
        contato: {},
        userId: req.session.user._id,
    });
}

exports.create = async (req, res) => {
    try {
        const contato = new Contato(req.body);
        await contato.create();
        if (contato.errors.length > 0) {
            req.flash('erros', contato.errors);
            console.log(contato.errors);
            req.session.save(() => res.redirect('back'));
            return;
        }
    
        req.flash('success', 'Contato registrado com sucesso!');
        req.session.save(() => res.redirect(`/contato/index/${contato.contato._id}`));
        return;
        
    } catch (error) {
        console.log(error);
        return req.render('404Page');
    }
}

exports.updateRender = async (req, res) => {
    if(!req.params.id) return res.send('Sem parametros');

    const contato = await Contato.buscaPorID(req.params.id);
    if(!contato){
        return res.render('404Page')
    }
    res.render('contato', {contato, userId: req.session.user._id});
};

exports.update = async function(req, res) {
  try {
    if(!req.params.id) return res.render('404Page');
    const contato = new Contato(req.body);
    await contato.update(req.params.id);

    if(contato.errors.length > 0) {
      req.flash('errors', contato.errors);
      req.session.save(() => res.redirect('back'));
      return;
    }

    req.flash('success', 'Contato editado com sucesso.');
    req.session.save(() => res.redirect(`/contato/index/${contato.contato._id}`));
    return;
  } catch(e) {
    console.log(e);
    res.render('404Page');
  }
};

exports.delete = async function(req, res) {
  if(!req.params.id) return res.render('404Page');

  const contato = await Contato.delete(req.params.id);
  if(!contato) return res.render('404Page');

  req.flash('success', 'Contato apagado com sucesso.');
  req.session.save(() => res.redirect('back'));
  return;
};

