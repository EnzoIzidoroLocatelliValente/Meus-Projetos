const mysql = require('mysql2');
const bcrypt = require('bcrypt');

class BancoNoel{

    static connect(){
        let connection = mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'bdnatal'
        });
        return connection;
    }





}
 
module.exports = BancoNoel