import { pool } from "./db";

async function testConection(){
    const result = await pool.query("SELECT 1");
    console.log(result.rows);
}

testConection()
    .then(() => {
        console.log("Conection OK");
        process.exit(0);
    })
    .catch((err) => {
        console.error("Conection error", err);
        process.exit(1);
    })