const express = require('express');

const app = express();
const cors = require('cors');

const path = require('path');

const bodyParser = require('body-parser');

const cookieParser = require('cookie-parser');

const Router = require('./Routes/router');

require('dotenv').config();

require('./Models/dbConnection');const helmet = require("helmet");

const rateLimit = require("express-rate-limit");

app.use(helmet());

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200
}));

const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));

app.use(cookieParser());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// app.use(cors({
    
//     origin:"*",
//     methods:["GET","POST","PUT","DELETE"],
//     credentials:true
// }));

const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

app.use(cors({
  origin: function(origin, cb) {

    if (!origin) return cb(null, true);

    if (allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error("Not allowed by CORS"));
  },
  methods: ["GET","POST","PUT","DELETE"],
  credentials: true
}));

// app.use((req, res, next) => {
//     res.header({"Access-Control-Allow-Origin": "*"});
//     next();
//   });

app.use('/auth',Router);


app.listen(PORT,()=> {
    console.log(PORT)
})