const pool = require("../config/db");

async function validate() {
  try {
    const result = await pool.query(`
      SELECT l.employee_id
      FROM leaves l
      LEFT JOIN employees e
      ON l.employee_id = e.id
      WHERE e.id IS NULL
    `);

    if (result.rows.length === 0) {
      console.log("✅ Data Integrity Valid");
    } else {
      console.log("❌ Invalid Records Found");
      console.table(result.rows);
    }
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    process.exit();
  }
}

validate();