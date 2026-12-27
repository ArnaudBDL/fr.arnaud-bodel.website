"use strict";

const express = require('express')
const path = require('path')
const ejs = require('ejs')

const fr = require('./locales/fr')
const en = require('./locales/en')

// Base URL used for hreflang / canonical (override with BASE_URL env var in production)
const BASE_URL = (process.env.BASE_URL || 'http://arnaud-bodel.local').replace(/\/$/, '')

// App settings
// --

const app = express()
// const port = process.env.PORT || 3000

app.set('views', path.join(__dirname, 'templates'));
app.set('view engine', 'html');
app.engine('html', ejs.renderFile);

app.use("/assets", express.static( path.join(__dirname, "public") ) );

// Routes
// --

app.get('/', (req, res) => {
//   res.render('index', {t: fr})
  res.render('index', { t: fr, baseUrl: BASE_URL, currentPath: '/' })
})

// app.get('/', (req, res) => {

//     console.log('GET /');

//     res.render('index', {});
// });

// app.get('/en', (req, res) => {
//   res.render('index', { t: en, baseUrl: BASE_URL, currentPath: '/en' })
// })


// app.use(express.static(path.join(__dirname, 'public')));




// Start server
// --
app.listen(3000, '0.0.0.0');