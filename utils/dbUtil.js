const sql = require('mssql');

const config = {
  user: 'shopadmin',
  password: '1234',
  server: 'DESKTOP-OQBOPF5',
  database: 'inventorysystem',
  options: {
    encrypt: true,
    trustServerCertificate: true
  }
};

const connectDB = async () => {
  try {
    await sql.connect(config);
    console.log('Connected to SQL Server');
    return sql;
  } catch (err) {
    console.error('Database connection failed:', err);
  }
};

module.exports = connectDB;
