var express = require('express');
var cors = require('cors');
require('dotenv').config();
const multer = require('multer');
var fs = require('fs');
var path = require('path');
const { error } = require('console');
var app = express();
app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});
const uploadFileLocation = multer.diskStorage({destination: (req, file, cb)=>{
  cb(null, path.join(__dirname,'uploads'))},
 filename: (req, file, cb)=>{
  cb(null, file.originalname)
 }});

const upload = multer({storage: uploadFileLocation, limits: {fileSize: 5*1024*1024}}); 

app.post('/api/fileanalyse', upload.single('upfile'), (req, res)=>{
  if(!req.file){
    res.json({error: 'No file uploaded'});
  } else{
    res.json({
      name: req.file.originalname,
      type: req.file.mimetype,
      size: req.file.size
    })
  }
})




const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port)
});
