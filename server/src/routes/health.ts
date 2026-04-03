import { Router } from 'express'
import fetch from 'node-fetch'

const router = Router()

router.get('/health', (req, res) => {
  return res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() })
})

router.get('/github/:username', async (req, res) => {
  try {
    const { username } = req.params
    const response = await fetch(`https://api.github.com/users/${username}`, {
      headers: { Accept: 'application/vnd.github.v3+json' },
    })
    if (!response.ok) {
      return res.status(response.status).json({ error: 'GitHub user not found.' })
    }
    const data = await response.json()
    const { public_repos, stargazers_count, followers, following } = data
    return res.json({ repos: public_repos, stargazers: stargazers_count, followers, following })
  } catch (err: any) {
    console.error('GitHub API error:', err.message)
    return res.status(500).json({ error: 'Failed to fetch GitHub stats.' })
  }
})

export default router
