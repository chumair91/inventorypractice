const express = require("express");
const app = express();
const port = 3000;
const connectDB = require("./utils/dbUtil"); 

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", "views");
app.get("/add-product", (req, res, next) => {
  res.render("add-product", { title: "Input form" });
});
app.get("/", async (req, res) => {
  try {
    const sql = await connectDB();
    const result = await sql.query`SELECT * FROM Products`;
    res.render("preview", { data: result.recordset });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching data");
  }
});

app.post("/products", async (req, res) => {
  try {
    const sql = await connectDB();
    const { brand, model, price, stock, description } = req.body;

    console.log(req.body);

    await sql.query`
      INSERT INTO Products (brandName, model, price, stock, description)
      VALUES (${brand}, ${model}, ${price}, ${stock}, ${description})
    `;

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error inserting product");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`);
});
