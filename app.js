const express = require('express');
const app = express();
const path = __dirname + '/states/';
const port = 3001;

app.get('/', (req, res) => {
	
	res.sendFile(path + '/index1.html');
	
	});
	

app.listen(port, () => {
	console.log(`Sam Wong, Do as I tell you. Open your browser and input localhost: ${port}`);
	console.log("This 'app.js' is saved in the directory E: download\\cmder\\nodepro\\");
	console.log("about to upload to github")
});
	
