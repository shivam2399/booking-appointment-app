const sequelize = require("../config/db");
const User = require("./user");

sequelize.sync({ alter: true }) 
  .then(() => console.log("✅ Tables synced"))
  .catch(err => console.log("❌ Sync Error: " + err));

module.exports = { User };
