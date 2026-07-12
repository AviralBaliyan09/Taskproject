const express = require('express');
const app = express();
const ejs = require('ejs');
const path = require('path');
const fs = require('fs');

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/",function(req,res){
  fs.readdir(`./files`, (err, files) => {
    if (err) {
      console.error(err);
    }
    res.render("index", { files: files });
  });
});

app.get("/files/:filename", function (req, res) {
  const filename = req.params.filename;
  fs.readFile(`./files/${filename}`, 'utf8', (err, filedata) => {
    if (err) {
      console.error(err);
      res.status(404).send('File not found');
      return;
    }
    res.render("show", { filename: filename, filedata: filedata });
  });
});

app.get("/edit/:filename", function (req, res) {
  res.render('edit', { filename: req.params.filename });
});

app.post("/edit", function (req, res) {
  fs.rename(`./files/${req.body.oldname}`, `./files/${req.body.newname}`, function(err) {
    if (err) {
      console.error(err);
      res.status(500).send('Error renaming file');
      return;
    }
    res.redirect("/");
  });
});

app.post("/create", function(req, res){
  const { filename, content } = req.body;
  fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(err) {
    res.redirect("/");
  });
});

const port = 3000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});