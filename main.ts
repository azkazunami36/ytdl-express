import "dotenv";
import express from "express";
import mongodb from "mongodb";

const databaseName = process.env.MONGO_DB_NAME || "";
const username = encodeURIComponent(process.env.MONGODB_USERNAME || "");
const password = encodeURIComponent(process.env.MONGODB_PASS || "");
const clusterUrl = process.env.MOGODB_URI;
const authMechanism = "DEFAULT";
const uri = "mongodb://" + username + ":" + password + "@" + clusterUrl + "/?authMechanism=" + authMechanism;

const app = express();

app.listen(process.env.PORT, () => { console.log("ポート" + process.env.PORT + "で起動しました。") });
