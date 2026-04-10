const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const SECRET_KEY = "mi_clave_secreta";

// Middleware
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET','POST','PUT','DELETE']
}));

// LOGIN
app.post('/login', (req, res) => {

  const { usuario, password } = req.body;

  // Usuario de prueba
  if (usuario === "admin" && password === "1234") {

    const token = jwt.sign(
      { usuario: usuario },
      SECRET_KEY,
      { expiresIn: '1h' }
    );

    res.json({
      mensaje: "Autenticación exitosa",
      token: token
    });

  } else {
    res.status(401).json({
      mensaje: "Credenciales incorrectas"
    });
  }

});

// Middleware verificar token
function verificarToken(req, res, next) {

  const bearerHeader = req.headers['authorization'];

  if (typeof bearerHeader !== 'undefined') {

    const token = bearerHeader.split(" ")[1];

    jwt.verify(token, SECRET_KEY, (err, authData) => {

      if (err) {
        res.sendStatus(403);
      } else {
        req.authData = authData;
        next();
      }

    });

  } else {
    res.sendStatus(401);
  }

}

// Ruta protegida
app.get('/usuarios', verificarToken, (req, res) => {

  res.json({
    mensaje: "Ruta protegida",
    datos: "Lista de usuarios"
  });

});

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});

