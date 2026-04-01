import mysql2, { createPool } from "mysql2"
 const dbConnection= mysql2.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"CWSMS"
 });

 dbConnection.connect((err)=>{
    if(err) console.log(err);
    else console.log("DB Connected")
 });

 export default dbConnection;