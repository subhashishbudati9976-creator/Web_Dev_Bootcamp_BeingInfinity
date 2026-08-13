const express = require('express');
const app = express();
const port = process.env.PORT || 8070;
app.use(express.static("frontend"));
app.listen(port, function(){
    console.log("Server running on http://localhost:"+port);
});