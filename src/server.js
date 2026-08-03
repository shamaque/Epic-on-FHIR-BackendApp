import router from "./app.js";
import express from 'express';
const app = express();
const port = 3000;

app.use("/patient", router);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 