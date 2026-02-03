const express = require('express');


const app = express();

app.use(express.urlencoded({extended:true}));


app.get("/",(req,res,next)=>{
res.send(`<h1>HEY😑</h1>
  <h1><a href="/contact-us">Click to fill the form</a></h1>
  `);
});


app.get("/contact-us",(req,res,next)=>{
  res.send(`<h1><form action="/contact-us" method="POST">
    <input name="name" placeholder="Name" required>
    <input name="email" type="email" placeholder="Email" required>
    <button>Submit</button>
  </form></h1>`);
});

app.post("/contact-us",(req,res,next)=>{
  console.log("Form Data:",req.body);
  res.send(`<h1>Thanks ${req.body.name} for filling out the form!`);
});

const PORT = 3000;
app.listen(PORT,()=>{
  console.log(`Server is running at http://localhost:${PORT}`);

})