const mineflayer = require('mineflayer')
const http = require('http')

const HOST = 'eplay.mcsh.gg'
const NAME = 'AFKBot'

http.createServer((req, res) => res.end('bot calisiyor'))
  .listen(process.env.PORT || 3000)

function start() {
  const bot = mineflayer.createBot({ host: HOST, username: NAME })
  bot.on('spawn', () => {
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 300)
    }, 30000)
  })
  bot.on('end', () => setTimeout(start, 10000))
  bot.on('error', () => {})
}
start()
