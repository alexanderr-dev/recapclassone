const express = require('express');
const app = express()
const port = 3322;
const worldCup = [
  {
    Country: "Nigeria",
    player: "oshimhe",
    coach: "finidi john"
  },
  {
    Country: "England",
    player: "harry kane",
    coach: "Garett john"
  },
  {
    Country: "portugal",
    player: "ronaldo",
    coach: "finidi john"
  },
  {
    Country: "Netherland",
    player: "oshimhe",
    coach: "finidi john"
  }
]

app.get('/home', (req, res) => {
  res.send('Welcome to backend class!')
  console.log('i have accessed the path');

})

app.get('/worldCups', (req, res) => {
  res.send(worldCup)

})

app.get('/hurray', (req, res) => {
  res.send('i gat my first API')

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
