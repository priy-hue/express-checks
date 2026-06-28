import 'dotenv/config'
import express, { json } from "express";
import logger from "./logger.js";
import morgan from "morgan";


const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
const morganFormat = ":method :url :status :response-time ms";

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

let teadata = [];
let nextId = 1;

// add a new person
app.post("/sells", (req, res) => {
logger.error("request to add a person");   // can use warn, info etc.
  
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teadata.push(newTea);
  res.status(200).send(newTea);
});

// get all person
app.get("/sells", (req, res) => {
  res.status(200).send(teadata);
});

//get person by id
app.get("/sells/:id", (req, res) => {
  const tea = teadata.find((t) => t.id === parseInt(req.params.id)); //req.param means request coming from URL
  if (!tea) {
    return res.status(404).send("person not found");
  }
  res.status(200).send(tea);
});

//update the id
//in order to update the id first web need to get the id
app.put("/sells/:id", (req, res) => {
  const tea = teadata.find((t) => t.id === parseInt(req.params.id)); //getting the id
  if (!tea) {
    return res.status(404).send("person cant be updated like this");
  }
  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;
  return (res.status(200).send(tea));
});

//to delete the peson
// in order to delete the particular object first we need to grab index
app.delete("/sells/:id", (req, res) => {
  const index = teadata.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) {
    // if index is -1
    return res.status(404).send("person not found");
  }
  teadata.splice(index, 1); // splice to delete the count thats the 1 we have use
  res.status(200).send("deleted");
});

app.listen(port, () => {
  console.log(`server is running on port: ${port}...`);
});
