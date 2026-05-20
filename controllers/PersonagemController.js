import express from "express"
import Personagem from "../models/Personagem.js"


const router = express.Router()

// ROTA PERSONAGEM
router.get("/personagens", function(req, res){
   Personagem.findAll({ raw: true }).then(listaPersonagens => {
        res.render("personagens", {
            personagens: listaPersonagens 
        })
    }).catch(error => {
        console.log("Erro ao buscar personagens: ", error)
        res.render("personagens", {personagens: []})
    })
})

// ROTA DE CADASTRO PERSONAGENS
router.post("/personagens/new", (req, res) => {
    const nome = req.body.nome
    const temporadas = req.body.temporadas
    const descricao = req.body.descricao
    Personagem.create({
        nome : nome,
        temporadas : temporadas,
        descricao : descricao
    }).then(() => {
        res.redirect("/personagens")
    })
})

// ROTA DE EXCLUSÃO PERSONAGENS
router.get("/personagens/delete/:id", (req, res) => {
    const id = req.params.id
    Personagem.destroy({
        where: {
            id : id
        }
    }).then(() => 
    res.redirect("/personagens"))
})

// ROTA DE EDIÇÃO PERSONAGEM
router.get("/personagens/edit/:id", (req, res) => {
    const id = req.params.id
    Personagem.findByPk(id).then(personagem => {
        if (personagem){
            res.render("personagemEdit", {
                personagem: personagem.get({ plain: true})
            })
        } else {
            res.redirect("/personagens")
        }  
    }).catch(error => {
        console.log("Erro ao buscar personagem: ", error)
        res.redirect("/personagens")
    })
})

//  ROTA PARA SALVAR A EDIÇÃO DOS DADOS  PERSONAGEM (POST UPDATE)
router.post("/personagens/update", (req, res) => {
    const id = req.body.id
    const nome = req.body.nome
    const temporadas = req.body.temporadas
    const descricao = req.body.descricao

    Personagem.update({
        nome: nome,
        temporadas: temporadas,
        descricao: descricao
    }, {
        where: { id: id }
    }).then(() => {
        res.redirect("/personagens")
    }).catch(error => {
        console.log("Erro ao atualizar personagem: ", error)
        res.redirect("/personagens")
    })
})

export default router