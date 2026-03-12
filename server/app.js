import Koa from 'koa';
import { connect } from "./config/db.js";

const app = new Koa();

connect().then(() => {
    app.listen(3001, () => {
        console.log("Server is running on port https://localhost:3001");
    });
}).catch((error) => {
    console.log('Failed to start : ',error.message);
    process.exit(1);
});