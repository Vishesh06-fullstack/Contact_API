require('dotenv').config();
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const UserRouter = require('./routes/user.route.js');
const Contactrouter = require('./routes/contact.route.js');
const cors = require('cors');
app.use(bodyParser.json());

app.use(cors({
  origin : true,
  methods : ["GET", "POST", "PUT", "DELETE"],
  credentials : true
}));

const port = 3000;

// mongodb setup
async function main() {
  await mongoose.connect(
    process.env.MONGODB_URL
  );
}
main()
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

  // userRoute
  app.use('/api/user', UserRouter);
  // contactRoute
  app.use('/api/contacts', Contactrouter);

const contacts = [
  { id: 1, name: "superman", email: "super@example.com", phone: "124556654" },
  { id: 2, name: "spiderman", email: "j@example.com", phone: "124556655" },
  { id: 3, name: "hawkye", email: "hawk@example.com", phone: "124556656" },
  { id: 4, name: "hulk", email: "hulk@example.com", phone: "124556657" },
  { id: 5, name: "ironman", email: "iron@example.com", phone: "124556658" },
];


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
