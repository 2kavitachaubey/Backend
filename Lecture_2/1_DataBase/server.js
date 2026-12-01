/* server start
server connect db */

const app = require("./src/app");
const mongoose = require("mongoose");

function connectToDb() {
  mongoose
    .connect(
      "mongodb+srv://chaubeykavita750_db_user:rink3dw4-Firx.L@cluster0.t5x0wiw.mongodb.net/dbConnection1",
    )
    .then(() => console.log("Connected to Database"))
    .catch((err) => console.log("DB connect failed", err.message));
}
connectToDb();

app.listen(3000, () => {
  console.log("Server is running on 3000");
});
