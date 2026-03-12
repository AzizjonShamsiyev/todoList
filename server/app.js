import Koa from 'koa';
import cors from '@koa/cors';
import { connect } from "./config/db.js";

import {initRouter} from "./router/index.js";
import bodyParser from "koa-bodyparser";

const app = new Koa();

app.use(cors());
app.use(bodyParser());    
app.use(initRouter());

connect()
    .then(() => {
     app.listen(3001, () => {
        console.log("Server is running on port http://localhost:3001");
    });
}).catch((error) => {
    console.log('Failed to start : ',error.message);
    process.exit(1);
});