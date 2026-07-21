const { exec } = require("child_process");

const command =
'"C:\\Program Files\\PostgreSQL\\18\\bin\\pg_dump.exe" ' +
'-U postgres -F p day24 ' +
'-f backups/backup.sql';

exec(command, (err) => {
  if (err) {
    console.log("Backup Failed");
    console.log(err.message);
    return;
  }

  console.log("Backup Successful");
});