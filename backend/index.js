const cors = require('cors')
const dotenv = require('dotenv')
const express = require('express')

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000

app.use(cors())
app.use(express.json())

const camp = {
  name: 'Winter Winning Camp',
  season: "Winter '26",
  hero: {
    eyebrow: "A winter camp for what's next",
    title: 'Make this winter count.',
    description:
      'A week away from the ordinary. Build bold ideas, find your people, and come back ready to make things happen.',
  },
  experience: {
    title: 'Big mountains. Bigger possibilities.',
    description:
      'Trade the scroll for the slope. At Winter Winning Camp, you’ll chase fresh air, fresh ideas, and the kind of friendships that stick around long after the snow melts.',
  },
  program: [
    {
      id: 'outside',
      number: '01',
      label: 'Outside',
      title: 'Room to roam.',
      description: 'Mountain mornings, snow-dusted trails, and space to breathe.',
    },
    {
      id: 'ideas',
      number: '02',
      label: 'Ideas',
      title: 'Make some noise.',
      description: "Hands-on challenges that turn what-ifs into let's-go.",
    },
    {
      id: 'people',
      number: '03',
      label: 'People',
      title: 'Your kind of people.',
      description: 'Meet the crew who’ll cheer you on, and challenge you too.',
    },
  ],
  application: {
    title: "There's a place for you here.",
    description:
      'Bring your curiosity. We’ll take care of the rest. Applications for Winter ’26 are open now.',
    email: 'hello@winterwinning.camp',
  },
}

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.get('/api/camp', (_request, response) => {
  response.json(camp)
})

app.use((_request, response) => {
  response.status(404).json({ error: 'Route not found' })
})

app.use((error, _request, response, _next) => {
  console.error(error)
  response.status(500).json({ error: 'Internal server error' })
})

if (require.main === module) {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Winter Winning Camp backend listening on port ${port}`)
  })
}

module.exports = app
