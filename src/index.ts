import config from './config/config'
import app from './config/server'

const PORT = config.PORT

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

