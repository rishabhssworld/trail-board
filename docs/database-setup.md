# Local MySQL setup

1. Start MySQL and connect in MySQL Workbench with an account that can create databases and tables.
2. For a fresh setup, open and run `database/schema.sql`. It creates the `trailboard` database, the tables, and the starting categories and trails. If the database is already set up, skip this step.
3. Use a local MySQL account with `SELECT`, `INSERT`, `UPDATE`, and `DELETE` permissions on `trailboard` for the app.
4. From the project folder, run `cp .env.example .env` if you don't already have a `.env` file. Fill in your MySQL username and password, and set `DB_NAME=trailboard`.
5. If Node and MySQL are running on the same Mac, run this query in Workbench:

   ```sql
   SHOW VARIABLES LIKE 'socket';
   ```

   Copy the `Value` into `DB_SOCKET` in `.env`. For example, if Workbench returns `/tmp/mysql.sock`, set `DB_SOCKET=/tmp/mysql.sock`.

6. Run `npm run dev`, then open `http://localhost:3000/`. Add a test job and refresh the page to confirm it loads from MySQL.

Keep `.env` private. Use `.env.example` to show which settings are required.
