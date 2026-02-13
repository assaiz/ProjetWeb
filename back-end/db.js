const {Pool} =require("pg");

const pool = new Pool({
    host:"localhost",
    user:"postgres",
    port:5432,
    password:"010203",
    database:"dbweb"

})
module.exports=pool;