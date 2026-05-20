import express from 'express'
import Personagem from "../models/Personagem.js"
import multer from 'multer'
import path from 'path'

const router = express.Router();

// Configuração de onde a foto vai salvar e qual o nome
const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null, 'public/uploads/')
    },
    filename: function (req, file, cb){
        //salva com o nome original e a data atual
        cb(null, Date.now() + path.extname(file.originalname))
    }
});
const upload = multer({ storage: storage});

// ROTA DO FEED PERSONAGENS
router.get('/feed', (req, res) => {
    Personagem.findAll({ raw: true}).then(listaPersonagens => {
        res.render("feed", { personagens: listaPersonagens});
    }).catch(error => {
        console.log("Erro ao carregar feed: ", error);
        res.render("feed", {personagens: []});
    })
})

router.get('/', (req, res) => {
    res.render('index');
});
 router.get('/perfil', (req, res) => {
    res.render('perfil');
});

// ROTA PERSONAGENS 
 router.get('/personagens', function(req, res){
    Personagem.findAll({ raw: true}).then(listaPersonagens => {
        res.render("personagens", {
            personagens: listaPersonagens
        });
        
    }).catch(error => {
        console.log("Erro ao buscar personagens: ", error)
        res.render("personagens", {personagens: []})
    })
 });
 // ROTA RECEBER DADOS PERSONAGENS DO FORMULÁRIO (POST)
router.post('/personagens/new',upload.single('imagem'), (req, res) => {
    const nome = req.body.nome;

    const temporadasRaw = req.body.temporadas || [];
    // Junta as opções em texto, ou define um texto padrão caso o array esteja vazio
    let temporadas = Array.isArray(temporadasRaw) ? temporadasRaw.join(", ") : temporadasRaw;
    if (temporadas.length === 0) {
        temporadas = "Não informado"; // Garante que nunca irá nulo para o banco de dados
    }

    const descricao = req.body.descricao;
    const imagem = req.file ? req.file.filename : "default.png";       

    // Salva no banco de dados usando o modelo do Sequelize
    Personagem.create({
        nome: nome,
        temporadas: temporadas,
        descricao: descricao,
        imagem : imagem
    }).then(() => {
        // Sucesso! Redireciona o usuário de volta para a tabela atualizada
        res.redirect('/feed');
    }).catch(error => {
        console.log("Erro ao salvar personagem no banco: ", error);
        res.send("Erro ao salvar personagem.");
    });
});

// ROTA EXCLUSÃO PERSONAGENS
router.get('/personagens/delete/:id', (req, res) => {
    const id = req.params.id;

    Personagem.destroy({
        where: {
            id: id
        }
    }).then(() => {
        res.redirect('/personagens');
    }).catch(error => {
        console.log("Erro ao deletar personagem: ", error);
        res.redirect('/personagens');
    })
})
//BUSCAR OS DADOS PERSONAGEM E ABRIR O FORMULÁRIO DE EDIÇÃO (GET)
router.get("/personagens/edit/:id", (req, res) => {
    const id = req.params.id;

    Personagem.findByPk(id).then(personagem => {
        if (personagem) {
            res.render("personagemEdit", {
                // .get({ plain: true }) limpa os metadados do Sequelize para o EJS preencher o formulário sem quebrar
                personagem: personagem.get({ plain: true })
            });
        } else {
            res.redirect("/personagens");
        }
    }).catch(error => {
        console.log("Erro ao buscar personagem para edição: ", error);
        res.redirect("/personagens");
    });
});

// ROTA PARA SALVAR A EDIÇÃO DOS DADOS  PERSONAGEM
router.post("/personagens/update", upload.single('imagem'), (req, res) => {
    const id = req.body.id;
    const nome = req.body.nome;
    // Recebendo dados da checkbox
    const temporadasRaw = req.body.temporadas;
    let temporadas = Array.isArray(temporadasRaw) ? temporadasRaw.join(", ") : temporadasRaw;
    if (temporadas.length === 0) temporadas = "Não informado";
    
    const descricao = req.body.descricao;

    // Monta o objeto de atualização
    let dadosAtualizados = {
        nome : nome,
        temporadas: temporadas,
        descricao: descricao
    };
    // Só atualiza a imagem no banco se o usuario escolheu uma foto nova na edição
    if (req.file) {
        dadosAtualizados.imagem = req.file.filename;
    }

    Personagem.update(dadosAtualizados, {
        where: { id: id } 
    }).then(() => {
        res.redirect("/feed");
    }).catch(error => {
        console.log("Erro ao atualizar personagem: ", error);
        res.redirect("/personagens");
    });
});

// ROTA TEMPORADAS
router.get('/temporadas', (req, res) => {
    res.render('temporadas');
});

export default router;