import 'dotenv/config';
import express from 'express';


//CONSTANTES
const PORT = process.env.PORT;
const app = express();

//MIDDLEWARES
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//MOTOR DE PLANTILLAS
app.set('view engine', 'pug');
app.set('views', './views');


//ROUTES
app.get('/', (req, res) => {
    res.render('index');
});
app.get('publicacion/detalle', (req, res) => {
    res.render('detalle');
});
app.get('publicacion/crear', (req, res) => {
    res.render('crear');
});


//SERVER
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
