const dados = require('../models/dados');

exports.index = (req, res) => {
  res.render('index', { personagens: dados.personagens });
};

exports.perfil = (req, res) => {
  res.render('perfil');
};

exports.personagens = (req, res) => {
  res.render('personagens', { personagens: dados.personagens });
};

exports.temporadas = (req, res) => {
  res.render('temporadas', { temporadas: dados.temporadas });
};