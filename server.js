import express  from "express"
import salesRouter from "./src/routes/salesRoutes.js"

const app = express()
app.use(express.json())
const PORT = process.env.PORT || 9999

app.use("/api/sales", salesRouter)
app.listen(PORT, ()=>console.log(`server started at port: ${PORT}`))