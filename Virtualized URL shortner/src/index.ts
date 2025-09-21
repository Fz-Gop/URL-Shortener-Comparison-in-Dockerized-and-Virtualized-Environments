import { app } from "./config/express";
import { connectToMongo } from "./config/mongoose";
import { vars } from "./config/vars";

connectToMongo();

// Use the port from environment variables or default to 9090
const port = process.env.PORT || 9090;

app.listen(port, () => console.log(`Server running on ${vars.server.uri}`));

export {};
