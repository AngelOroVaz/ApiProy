const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API fabrica funcionando");
});

app.get("/estado", (req, res) => {
  const energia = Math.floor(Math.random() * 100);
  const errorPrensa = Math.random() < 0.2;

  res.json({
    puerta: {
      estado: "cerrada",
      ultimoAcceso: "Sin accesos",
      accesoPermitido: true
    },
    prensa: {
      estado: errorPrensa ? "error" : "trabajando",
      ciclos: Math.floor(Math.random() * 200),
      error: errorPrensa
    },
    generador: {
      estado: energia < 25 ? "critico" : energia <= 50 ? "bajo consumo" : "normal",
      energia: energia,
      consumo: Math.random() * 20 + 5
    },
    alarmaGeneral: energia < 25 || errorPrensa,
    mensaje: energia < 25 || errorPrensa ? "Alarma activa" : "Sistema estable"
  });
});

const port = process.env.PORT || 10000;
app.listen(port, "0.0.0.0", () => {
  console.log("API escuchando en puerto " + port);
});