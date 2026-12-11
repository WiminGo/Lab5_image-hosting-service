import { createApp } from './app.js'

const port = 3000

createApp({ dbFile: 'data/db.json', uploadDir: 'uploads' }).listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
