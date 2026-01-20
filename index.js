const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const states = { "MUSK25": 0 };

app.get("/", (req, res) => res.send("SMARTLIGHT API OK"));

app.get("/api/get_state", (req, res) => {
  const token = (req.query.token || "").trim();
  if (!token) return res.status(400).send("TOKEN MANQUANT");
  if (!(token in states)) return res.status(404).send("DEVICE INCONNU");
  return res.send(`ETAT : ${states[token]}`);
});

app.post("/api/set_state", (req, res) => {
  const token = (req.body.token || "").trim();
  const etat = String(req.body.etat ?? "").trim();

  if (!token || etat === "") return res.status(400).send("DONNEES MANQUANTES");
  if (!(token in states)) return res.status(404).send("DEVICE INCONNU");
  if (etat !== "0" && etat !== "1") return res.status(400).send("DONNEES INVALIDES");

  states[token] = Number(etat);
  return res.send("OK");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Listening on", port));
