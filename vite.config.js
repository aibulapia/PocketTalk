import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// 빌드할 때 꼭 있어야 하는 값. 하나라도 비면 빌드를 멈춘다.
// (값이 없어도 빌드는 성공하지만, 그러면 서버에 연결되지 않는 앱이 배포된다)
const REQUIRED_ENV = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY', 'VITE_IMAGEKIT_PUBLIC_KEY']

export default defineConfig(({ command, mode }) => {
  if (command === 'build') {
    const env = loadEnv(mode, process.cwd(), 'VITE_')
    const missing = REQUIRED_ENV.filter((k) => !String(env[k] || '').trim())
    if (missing.length) {
      throw new Error(`빌드 중단: 환경값이 없습니다 → ${missing.join(', ')} (.env.local 또는 빌드 환경변수에 넣으세요)`)
    }
  }
  return {
    plugins: [react()],
  }
})
