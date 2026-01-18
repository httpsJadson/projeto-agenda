const Login = require('../models/LoginModel');

exports.index = (req, res) => {
  if(req.session.user) return res.render('login-logado');
  return res.render('login');
};

exports.validation = async function(req, res) {
  try {
    const login = new Login(req.body);
    await login.validation();

    if(login.errors.length > 0) {
      req.flash('errors', login.errors);
      req.session.save(function() {
        return res.render('login', { formData: req.body, errors: login.errors, success: [] });

      });
      return;
    }

    req.flash('success', `Seja bem vindo ${login.user.user_name}`);


    req.session.user = login.user;
    req.session.save(function() {
      return res.redirect('back');
    });
  } catch(e) {
    console.log(e);
    return res.render('404Page');
  }
};


exports.logout = function(req, res) {
  req.session.destroy();
  res.redirect('/');
};

