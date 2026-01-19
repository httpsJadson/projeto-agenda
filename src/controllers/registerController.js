const Login = require('../models/loginModel');

exports.index = (req, res) => {
  // Garante que as variáveis estejam sempre definidas
  res.render('cadastro', {
    errors: req.flash('errors') || [],
    success: req.flash('success') || [],
    formData: {}
  });
};

exports.register = async function(req, res) {
  try {
    const login = new Login(req.body);
    await login.register();

    if(login.errors.length > 0) {
      req.flash('errors', login.errors);
      req.session.save(function() {
        // Renderiza a tela de cadastro novamente, mantendo os dados preenchidos
        return res.render('cadastro', { formData: req.body, errors: login.errors, success: [] });
      });
      return;
    }

    req.flash('success', 'Seu usuário foi criado com sucesso.');
    req.session.save(function() {
      return res.redirect('/login/index');
    });
  } catch(e) {
    console.log(e);
    return res.render('404Page');
  }
};