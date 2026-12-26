import { spawn } from 'node:child_process'
const external = process.env.RENDER_EXTERNAL_URL
const port = process.env.PORT || '3000'
if (external) {
  const host = external.replace(/^https?:\/\//, '')
  process.env.PUBLIC_WS_URL ||= `wss://${host}/ws`
  process.env.PUBLIC_API_URL ||= `${external}/api`
  process.env.ASSETS_BASE_URL ||= `${external}/assets`
} else {
  process.env.PUBLIC_WS_URL ||= `ws://localhost:${port}/ws`
  process.env.PUBLIC_API_URL ||= `http://localhost:${port}/api`
  process.env.ASSETS_BASE_URL ||= `http://localhost:${port}/assets`
}
process.env.WORLD ||= 'world'
process.env.PORT = port
process.env.SAVE_INTERVAL ||= '60'
process.env.PUBLIC_MAX_UPLOAD_SIZE ||= '12'
process.env.PUBLIC_PLAYER_COLLISION ||= 'false'
process.env.ASSETS ||= 'local'
process.env.DB_URI ||= 'local'
process.env.CLEAN ||= 'true'
if (process.argv.includes('--dry-run')) {
  console.log(JSON.stringify({PORT:process.env.PORT,WORLD:process.env.WORLD,PUBLIC_WS_URL:process.env.PUBLIC_WS_URL,PUBLIC_API_URL:process.env.PUBLIC_API_URL,ASSETS_BASE_URL:process.env.ASSETS_BASE_URL,JWT_SECRET:process.env.JWT_SECRET?'(set)':'(missing)',ADMIN_CODE:process.env.ADMIN_CODE?'(set)':'(missing)'},null,2))
  process.exit(0)
}
const child = spawn('node',['build/index.js'],{stdio:'inherit',env:process.env})
child.on('exit',(code)=>process.exit(code??1))
