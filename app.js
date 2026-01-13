const express = require("express");

const userRoutes = require("./routes/users");
const productRoutes = require("./routes/product");

const app = express();

// Manual CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); // Or specify your Angular app URL
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

app.use(express.json());

app.use("/validate-users", userRoutes);
app.use("/product", productRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Node microservice running on port ${PORT}`);
});


// Now i have everything done thatnk you very much, just one last thing



// i have a java spring boot backend connected to mysql (localhost:3306 or whatever),

// angular project running on localhost:4002,

// node microservices running on localhost : 3001, 



// can you tell me how to containerise the whole project 