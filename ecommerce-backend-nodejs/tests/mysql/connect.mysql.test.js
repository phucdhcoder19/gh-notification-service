import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "tipjs",
  database: "test_db",
  port: 8811,
  waitForConnections: true,
  connectionLimit: 10,
});

const batchSize = 100_000;
const totalSize = 1_000_000;

let currentId = 1;

async function insertBatch() {
  const values = [];

  for (let i = 0; i < batchSize && currentId <= totalSize; i++) {
    values.push([
      currentId,
      `name-${currentId}`,
      currentId,
      `address-${currentId}`,
    ]);
    currentId++;
  }

  if (values.length === 0) {
    console.log("✅ DONE INSERT ALL DATA");
    await pool.end();
    return;
  }

  const sql = `
    INSERT INTO test_table (id, name, age, address)
    VALUES ?
  `;

  try {
    await pool.query(sql, [values]);
    console.log(`🚀 Inserted up to ID: ${currentId - 1}`);
    await insertBatch();
  } catch (err) {
    console.error("❌ INSERT ERROR:", err);
    await pool.end();
  }
}

insertBatch();
