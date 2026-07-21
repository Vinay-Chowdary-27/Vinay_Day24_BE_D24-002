const pool = require("../config/db");

async function benchmark() {
  try {
    const start = Date.now();

    const result = await pool.query(
      "SELECT * FROM employees"
    );

    const end = Date.now();

    console.log("Rows:", result.rows.length);
    console.log("Execution Time:", end - start, "ms");
  } catch (err) {
    console.error(err.message);
  } finally {
    process.exit();
  }
}

benchmark();