const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('booking_app', 'root', 'SDbuilds@2399', {
    host: 'localhost',
    dialect: 'mysql'
});

sequelize.authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch(err => console.log("❌ DB Error: " + err));

module.exports = sequelize;
