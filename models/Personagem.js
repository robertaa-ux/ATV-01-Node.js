import Sequelize from "sequelize"
import connection from "../config/sequelize-config.js"

const Personagem = connection.define('personagens',
    {
    nome: {
        type: Sequelize.STRING,
        allowNull: false
    },
    temporadas: {
        type: Sequelize.STRING,
        allowNull: false
    },
    descricao: {
        type: Sequelize.STRING,
        allowNull: false
    },
    imagem: {
        type: Sequelize.STRING,
        allowNull: false
    }
})

//Personagem.sync({force: false})
export default Personagem;