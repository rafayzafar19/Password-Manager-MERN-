const express = require('express');
const app = express();
require('dotenv').config();
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');
const cors = require('cors');

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'PassOP';
const port = 3000;
app.use(bodyParser.json());
app.use(cors())

async function startServer() {
  await client.connect();

  // get passwords
  app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('documents');
    const findResult = await collection.find({}).toArray();
    res.json(findResult);
  });

  // Save passwords
  app.post('/', async (req, res) => {
    const password = req.body;
    const db = client.db(dbName);
    const collection = db.collection('documents');
    const insertResult = await collection.insertOne(password);
    res.json(insertResult)
  });

  // Delete passwords
  app.delete('/', async (req, res) => {
    const { id } = req.body;
    const db = client.db(dbName);
    const collection = db.collection('documents');
    const deleteResult = await collection.deleteOne({ id });
    res.json(deleteResult);
  });

  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
}

startServer();
