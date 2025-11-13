import express from 'express'
import { modelZodType  } from 'common/types'
const app = express()
app.use(express.json())


app.get("/",(req,res)=>{
    res.json({
        "msg":"hello world"
    })
})
app.listen(3000)