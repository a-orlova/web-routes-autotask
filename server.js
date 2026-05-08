const express = require("express")
const app = express()

const LOGIN = "alenaorlova"
const PORT = process.env.PORT || 3000

app.get("/:date", (req, res, next) => {
  const now = new Date()

  const dd = String(now.getDate()).padStart(2, "0")
  const mm = String(now.getMonth() + 1).padStart(2, "0")
  const yy = String(now.getFullYear()).slice(-2)

  const currentDate = dd + mm + yy

  if (req.params.date === currentDate) {
    res.type("text/plain")
    return res.send(LOGIN)
  }

  next()
})

app.get("/add/:x1/:x2", (req, res) => {
  const x1 = Number(req.params.x1)
  const x2 = Number(req.params.x2)

  res.type("text/plain")
  res.send(String(x1 + x2))
})

app.get("/mpy/:y1/:y2", (req, res) => {
  const y1 = Number(req.params.y1)
  const y2 = Number(req.params.y2)

  res.type("text/plain")
  res.send(String(y1 * y2))
})

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})