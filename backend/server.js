const express = require("express");
const cors = require('cors');
const mongoose = require("mongoose");
const routes = require("./routes");

// بنقرأ البورت من الـ Environment Variables أو بنستخدم 3001 كـ Default
const port = process.env.PORT || 3001;

// بنقرأ عنوان الداتابيز من المتغير اللي حددناه في الـ Docker Compose
const mongoUri = process.env.MONGO_URL || "mongodb://localhost:27017/todos";

main().catch((err) => console.log("Mongoose Connection Error: ", err));

async function main() {
  // الاتصال بالداتابيز باستخدام المتغير المرن
  await mongoose.connect(mongoUri, {
    useUnifiedTopology: true,
    useNewUrlParser: true,
  });

  console.log("Connected to MongoDB successfully! 🚀");

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use("/api", routes);

  app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
  });
}