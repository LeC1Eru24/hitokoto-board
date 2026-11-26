'use strict';
const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

const posts = [];
app.get('/', (req, res) => {
  res.render('index', { posts });
});
app.post('/posts', (req, res) => {
  const content = String(req.body.content || '').trim();
  if (content && content.length <= 200) {
    posts.unshift({ content, createdAt: new Date().toLocaleString('ja-JP') });
  }
  res.redirect('/');
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
