const mongoose = require('mongoose');
const validator = require('validator');

const contatoSchema = new mongoose.Schema({
    userId: {type: String, required: false},
    nome: {type: String, required: true},
    sobrenome: {type: String, required: false, default: ''},
    telefone: {type: String, required: false, default: ''},
    email: {type: String, required: false, default: ''},
    criadoem: {type: Date, default: Date.now},
});

const contatoModel = mongoose.model('contato', contatoSchema);

function Contato(body){
    this.body = body,
    this.errors = [],
    this.contato = null
};
Contato.buscaPorID = async function(id){
    if(typeof(id) !== 'string') return;

    const user = await contatoModel.findById(id);
    return user
}
Contato.prototype.create = async function(){
    this.valida()
    if(this.errors.length > 0) return;
    this.contato = await contatoModel.create(this.body);
};

Contato.prototype.valida = function (){
    this.cleanUp();
    //validação de email
    if(this.body.email){
        if(!validator.isEmail(this.body.email)) this.errors.push('E-mail inválido');
    }
    if(!this.body.nome) this.errors.push('Nome é um campo obrigatório');
    if(!this.body.email && !this.body.telefone) 
        {this.errors.push('Email ou telefone devem ser cadastrados');}

}

Contato.prototype.update = async function(id) {
  if(typeof id !== 'string') return;
  this.valida();
  if(this.errors.length > 0) return;
  this.contato = await contatoModel.findByIdAndUpdate(id, this.body, { new: true });
};

Contato.prototype.cleanUp = function(){
    for(const key in this.body){
        if(typeof this.body[key] !== 'string'){
            this.body[key] = '';
        }
    }

    this.body = {
        nome: this.body.nomeContato,
        sobrenome: this.body.SobreNomeContato,
        telefone: this.body.telefone,
        email: this.body.email,
        userId: this.body.userId,
        
    }
}

Contato.delete = async function(id) {
  if(typeof id !== 'string') return;
  const contato = await contatoModel.findOneAndDelete({_id: id});
  return contato;
};

Contato.buscaContatos = async function(ownerId){
    const contatos = await contatoModel.find({ userId: ownerId}).sort({ criadoem: -1});
    return contatos;
}

module.exports = Contato;
