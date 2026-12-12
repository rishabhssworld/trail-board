# Trail Board: Safer Trails, Stronger Community

## What it is

Trail Board is a web app for the Sudbury Trail Crew. Crew members can add jobs, assign categories, filter the task list, mark jobs as done, undo completion, and delete jobs. MySQL keeps the jobs available after the Express server restarts.

**Featured trail:** Northern Maple Leaf, a 4 km scenic trail surrounded by maple trees.

## Tech used

- **Frontend:** HTML, CSS, and JavaScript
- **Backend:** Node.js and Express
- **Database:** MySQL, accessed through `mysql2`
- **Development:** Nodemon and dotenv

## Setup

Install Node.js, npm, and MySQL. From the project folder, run:

```bash
npm install
cp .env.example .env
```

For a fresh database, open `database/schema.sql` in MySQL Workbench and run the script using a MySQL account with permission to create the database and tables. The script creates the `trailboard` database and adds the starting categories and trails.

Fill in your local `.env` using the settings below:

| Variable      | Value                                                 |
| ------------- | ----------------------------------------------------- |
| `DB_HOST`     | Your MySQL host, typically `localhost`                |
| `DB_PORT`     | Your MySQL port, typically `3306`                     |
| `DB_USER`     | Your Trail Board MySQL account                        |
| `DB_PASSWORD` | The password for that account                         |
| `DB_NAME`     | `trailboard`                                          |
| `DB_SOCKET`   | Your local MySQL socket path when using a Unix socket |

On macOS, run `SHOW VARIABLES LIKE 'socket';` in MySQL Workbench to find the socket path. See [Local MySQL setup](docs/database-setup.md) for details.

## How to run

```bash
npm run dev
```

Open [Trail Board](http://localhost:3000/) in your browser.

## API

| Method   | Endpoint      | What it does                                                    |
| -------- | ------------- | --------------------------------------------------------------- |
| `GET`    | `/categories` | Lists the available task categories.                            |
| `GET`    | `/tasks`      | Lists all tasks. Add `?done=true` to list completed tasks only. |
| `POST`   | `/tasks`      | Creates a task from a JSON body with `title` and `categoryId`.  |
| `PATCH`  | `/tasks/:id`  | Toggles a task’s completion status.                             |
| `DELETE` | `/tasks/:id`  | Deletes a task by ID.                                           |

## Author

Rishabh Bhutani · Northern Maple Leaf
