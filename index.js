import express from "express"
import ollama from "ollama"

const app = express()
const port = 3000
const model = "llama3.2:1b"

app.use(async (req, res) => {
  const { url } = req
  const { response } = await ollama.generate({
    model,
    prompt: `Create a complete HTML page for the route "${url}". Make sure to style the page inline. Do not wrap the response in code blocks. Start immediately with <!DOCTYPE html>.`,
  })

  console.log(response)
  res.send(response)
})

app.listen(port, () => console.log(`http://localhost:${port}`))
