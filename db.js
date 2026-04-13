import {DatabaseSync} from "node:sqlite"

const db = new DatabaseSync(":memory:")

db.exec(`
  CREATE TABLE sales_record(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item TEXT,
  quantity NUMBER,
  price TEXT
  )
  `)

export default db