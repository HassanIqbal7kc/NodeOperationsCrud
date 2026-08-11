const mysql = require("mysql2/promise");

const dbConnection = async (env = process.env.DEFAULT_ENV || "DEV") => {
    const host = process.env.DB_HOST || 'localhost';
    const user = process.env.DB_USER || 'root';
    const password = process.env.DB_PASSWORD  || '';
    const database = process.env[`DB_${env}_NAME`]  || 'userManagementDEV';

     const credentials = { host, user, password, database };

    // // Log non-sensitive DB info for debugging
    console.log('DB config:', { host: credentials.host, user: credentials.user, database: credentials.database, password: credentials.password ? '****' : '(not set)' });


    return mysql.createPool(credentials);
};

module.exports = dbConnection;
