import Sequelize from "sequelize"

const connection = new Sequelize({
    database: 'theboys',
    username: 'root',
    dialect: 'mysql',
    host: 'localhost',    
    timezone: "-03:00"
})

export default connection