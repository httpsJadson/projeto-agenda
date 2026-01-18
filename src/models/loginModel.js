const mongoose = require('mongoose');
const validator = require('validator') ;
const bcryptjs = require('bcryptjs')
const loginSchema = new mongoose.Schema({
  user_name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true }
});

const loginModel = mongoose.model('Login', loginSchema);

class login {
    constructor(body) {
        this.body = body;
        this.errors = [];
        this.sucsess = [];
        this.login = null;
    }
    async validation() {
        this.valida(true);
        if(this.errors.length > 0) return;
        this.user = await loginModel.findOne({ email: this.body.email });

        if(!this.user) {
        this.errors.push('Usuário não existe.');
        return;
        }

        if(!bcryptjs.compareSync(this.body.password, this.user.password)) {
        this.errors.push('Senha inválida');
        this.user = null;
        return;
        }
    }

    async register(){
        this.valida(false);
        if(this.errors.length > 0) return;

        await this.userExists();

        if(this.errors.length > 0) return;

        try {
            const salt = bcryptjs.genSaltSync();
            this.body.password = bcryptjs.hashSync(this.body.password, salt);
            this.user = await loginModel.create(this.body);
            this.sucsess.push('Usuário Cadastrado com Sucesso, Realize seu Login Agora!')
        } catch(e){
            console.log(e);
            this.errors.push('Erro ao cadastrar usuário. Tente novamente mais tarde.');
            return;
        }
    }

    valida(isLogin){
        this.cleanUp();
        //validação de email
        if(!validator.isEmail(this.body.email)) this.errors.push('E-mail inválido');

        if(!isLogin){
            //validação de senha
            if(this.body.password.length < 4 || this.body.password.length > 50){
                this.errors.push('A senha precisa ter entre 4 e 50 caracteres.');
            }
            if(!this.body.password.match(/[a-z]/g)){
                this.errors.push('A senha precisa ter ao menos uma letra minúscula.');
            }
            if(!this.body.password.match(/[A-Z]/g)){
                this.errors.push('A senha precisa ter ao menos uma letra maiúscula.');
            }
            if(!this.body.password.match(/[0-9]/g)){
                this.errors.push('A senha precisa ter ao menos um número.');
            }
            if(!this.body.password.match(/[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\<\>\,\.\/\?]/g)){
                this.errors.push('A senha precisa ter ao menos um caractere especial.');
            }
            if(this.body.password !== this.body.password2){
                this.errors.push('As senhas não conferem.');
            }

        }
    }

    async userExists(){
       const userMail = await loginModel.findOne({email: this.body.email});
       const userName = await loginModel.findOne({user_name: this.body.user_name});
       if(userName) this.errors.push('Nome de usuário ja está cadastrado');
       if(userMail) this.errors.push('E-mail ja está cadastrado');
    }

    cleanUp(){
        for(const key in this.body){
            if(typeof this.body[key] !== 'string'){
                this.body[key] = '';
            }
        }

        this.body = {
            user_name: this.body.user_name,
            email: this.body.email,
            password: this.body.password,
            password2: this.body.password2
        }
    }
}

module.exports = login;
