const mineflayer = require('mineflayer')
const http = require('http')

const HOST = process.env.MC_HOST || 'SUNUCU_ADRESI'
const PORT = parseInt(process.env.MC_PORT || '25565')
const NAME = process.env.MC_NAME || 'AFKBot'

http.createServer((req, res) => res.end('bot calisiyor'))
  .listen(process.env.PORT || 3000)

function start() {
  const bot = mineflayer.createBot({ host: HOST, port: PORT, username: NAME })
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
