import express from 'express'
import cors from 'cors'
import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 7666
const DEEPSEEK_KEY = process.env.DEEPSEEK_API_KEY

app.post('/api/chat', async (req, res) => {
  const { question } = req.body

  if (!question) {
    return res.status(400).json({ error: 'missing question' })
  }

  try {
    const resp = await axios.post(
      'https://chat.rundaocloud.com:6443/v1/chat/completions',
      {
        model: 'public/qwen3.6-35b-a3b',
        messages: [
          { role: 'system', content: '你是一个友好的助理，用中文回答' },
          { role: 'user', content: question }
        ],
        max_tokens: 800
      },
      {
        headers: {
          'Authorization': `Bearer ${DEEPSEEK_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    )

    const reply = resp.data.choices?.[0]?.message?.content || ''
    res.json({ reply })

  } catch (err) {
    console.log(err?.response?.data || err.message)
    res.status(500).json({ reply: '后端调用失败' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`)
})