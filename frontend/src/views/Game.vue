<template>
  <div class="dashboard-layout">
    <!-- Abstract Art Background -->
    <div class="art-piece dashboard-bg"></div>

    <Sidebar activePage="game" />

    <main class="main-content fade-in" style="z-index: 10; position: relative; background: transparent; display: flex; flex-direction: column;">
      
      <!-- Minimal Header (Profile Visibility) -->
      <header style="margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center; background: rgba(20, 20, 25, 0.6); backdrop-filter: blur(10px); padding: 1rem 2rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05);">
        <div>
          <h1 style="font-size: 1.5rem; margin: 0; font-weight: 800; letter-spacing: -1px;">
            Arcade Mode 🕹️
          </h1>
          <p style="font-size: 0.9rem; color: #a1a1aa; margin: 0;">
             Snake (Score: <span style="color: #6366f1; font-weight: bold;">{{ score }}</span> | Record: <span style="color: #f472b6; font-weight: bold;">{{ personalBest }}</span>)
          </p>
        </div>
        
        <!-- User Profile Snapshot -->
        <div style="display: flex; align-items: center; gap: 1rem;" v-if="user">
           <div style="text-align: right;">
             <div style="font-weight: 600; font-size: 0.9rem;">{{ user.name }}</div>
             <div style="font-size: 0.75rem; color: #a1a1aa;">{{ user.email }}</div>
           </div>
           
           <div v-if="profile?.picture" style="width: 40px; height: 40px; border-radius: 50%; overflow: hidden; border: 2px solid #6366f1;">
              <img :src="profile.picture" style="width: 100%; height: 100%; object-fit: cover;" referrerpolicy="no-referrer" />
           </div>
           <div v-else style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #ec4899); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white;">
              {{ user.name?.charAt(0) }}
           </div>
        </div>
      </header>

      <!-- Game + Leaderboard Container -->
      <div style="flex: 1; display: flex; gap: 2rem; align-items: flex-start;">
        
        <!-- Game Area -->
        <div style="position: relative; flex-shrink: 0;">
          <canvas 
            ref="gameCanvas" 
            width="600" 
            height="400" 
            style="background: rgba(0,0,0,0.8); border: 2px solid #6366f1; border-radius: 8px; box-shadow: 0 0 30px rgba(99, 102, 241, 0.2);"
          ></canvas>

          <div v-if="!isPlaying" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; background: rgba(0,0,0,0.85); padding: 2rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1);">
             <h2 style="font-size: 2rem; margin-bottom: 1rem; color: #fff;">{{ gameOver ? 'Game Over' : 'Ready?' }}</h2>
             <p v-if="gameOver" style="margin-bottom: 0.5rem; color: #a1a1aa;">Score Final: {{ score }}</p>
             <p v-if="gameOver && newRecord" style="margin-bottom: 1.5rem; color: #f472b6; font-weight: bold;">🎉 Nouveau Record !</p>
             <button @click="startGame" class="btn btn-primary" style="padding: 0.75rem 2rem; background: #6366f1; color: white; border: none; font-size: 1.2rem; cursor: pointer; border-radius: 8px;">
               {{ gameOver ? 'Rejouer' : 'Jouer' }}
             </button>
             <div style="margin-top: 1rem; font-size: 0.8rem; color: #71717a;">Utilisez les flèches pour bouger</div>
          </div>
        </div>

        <!-- Leaderboard Panel -->
        <div class="glass-panel" style="flex: 1; min-width: 250px; max-width: 350px;">
          <h3 style="margin: 0 0 1.5rem 0; display: flex; align-items: center; gap: 0.5rem;">
            🏆 Classement
          </h3>
          
          <div v-if="leaderboard.length === 0" style="color: #71717a; text-align: center; padding: 2rem 0;">
            Aucun score enregistré
          </div>
          
          <div v-else style="display: flex; flex-direction: column; gap: 0.75rem;">
            <div 
              v-for="(player, index) in leaderboard" 
              :key="player._id"
              :style="{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                padding: '0.75rem', 
                background: index < 3 ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.03)',
                borderRadius: '8px',
                border: index < 3 ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid rgba(255,255,255,0.05)'
              }"
            >
              <div :style="{ 
                width: '24px', 
                height: '24px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '0.75rem', 
                fontWeight: 'bold',
                background: index === 0 ? '#fbbf24' : index === 1 ? '#9ca3af' : index === 2 ? '#cd7f32' : 'rgba(255,255,255,0.1)',
                color: index < 3 ? '#000' : '#fff'
              }">
                {{ index + 1 }}
              </div>
              
              <div v-if="player.picture" style="width: 28px; height: 28px; border-radius: 50%; overflow: hidden;">
                <img :src="player.picture" style="width: 100%; height: 100%; object-fit: cover;" referrerpolicy="no-referrer" />
              </div>
              <div v-else style="width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #ec4899); display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; color: white;">
                {{ player.name?.charAt(0) }}
              </div>
              
              <div style="flex: 1; overflow: hidden;">
                <div style="font-size: 0.85rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ player.name }}</div>
              </div>
              
              <div style="font-weight: bold; color: #f472b6;">{{ player.highscore }}</div>
            </div>
          </div>
        </div>
        
      </div>
      
    </main>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue'
import { authService, gameService } from '../services/api'

export default {
  name: 'Game',
  components: { Sidebar },
  data() {
    return {
      user: null,
      profile: null,
      score: 0,
      personalBest: 0,
      isPlaying: false,
      gameOver: false,
      newRecord: false,
      leaderboard: [],
      ctx: null,
      snake: [],
      food: { x: 0, y: 0 },
      direction: 'right',
      gridSize: 20,
      gameLoop: null
    }
  },
  async mounted() {
    this.user = authService.getCurrentUser()
    try {
       const res = await authService.getProfile()
       this.profile = res.user
       this.personalBest = res.user.highscore || 0
    } catch(e) {}
    
    this.fetchLeaderboard()
    window.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    clearInterval(this.gameLoop)
    window.removeEventListener('keydown', this.handleKeydown)
  },
  methods: {
    async fetchLeaderboard() {
      try {
        const res = await gameService.getLeaderboard()
        this.leaderboard = res.leaderboard || []
      } catch(e) {}
    },
    startGame() {
      this.isPlaying = true
      this.gameOver = false
      this.newRecord = false
      this.score = 0
      this.snake = [{ x: 10, y: 10 }]
      this.direction = 'right'
      this.spawnFood()
      
      const canvas = this.$refs.gameCanvas
      this.ctx = canvas.getContext('2d')
      
      if (this.gameLoop) clearInterval(this.gameLoop)
      this.gameLoop = setInterval(this.update, 100)
    },
    update() {
      // Move Snake
      const head = { ...this.snake[0] }
      switch(this.direction) {
        case 'right': head.x++; break;
        case 'left': head.x--; break;
        case 'up': head.y--; break;
        case 'down': head.y++; break;
      }

      // Check Collisions
      if (head.x < 0 || head.x >= 30 || head.y < 0 || head.y >= 20 || this.checkSelfCollision(head)) {
        this.endGame()
        return
      }

      this.snake.unshift(head)

      // Eat Food
      if (head.x === this.food.x && head.y === this.food.y) {
        this.score += 10
        this.spawnFood()
      } else {
        this.snake.pop()
      }

      this.draw()
    },
    draw() {
      // Clear
      this.ctx.fillStyle = 'rgba(0,0,0,0.8)'
      this.ctx.fillRect(0, 0, 600, 400)

      // Draw Snake
      this.snake.forEach((segment, index) => {
        this.ctx.fillStyle = index === 0 ? '#818cf8' : '#6366f1' // Head lighter
        this.ctx.shadowBlur = 10
        this.ctx.shadowColor = '#6366f1'
        this.ctx.fillRect(segment.x * this.gridSize, segment.y * this.gridSize, this.gridSize - 2, this.gridSize - 2)
        this.ctx.shadowBlur = 0
      })

      // Draw Food
      this.ctx.fillStyle = '#f472b6' // Pink food
      this.ctx.shadowBlur = 15
      this.ctx.shadowColor = '#f472b6'
      this.ctx.beginPath()
      this.ctx.arc(
        this.food.x * this.gridSize + this.gridSize/2, 
        this.food.y * this.gridSize + this.gridSize/2, 
        this.gridSize/3, 0, Math.PI * 2
      )
      this.ctx.fill()
      this.ctx.shadowBlur = 0
    },
    spawnFood() {
      this.food = {
        x: Math.floor(Math.random() * 30),
        y: Math.floor(Math.random() * 20)
      }
      // Recursively ensure food doesn't spawn on snake
      if (this.checkSelfCollision(this.food)) this.spawnFood()
    },
    checkSelfCollision(pos) {
      return this.snake.some(segment => segment.x === pos.x && segment.y === pos.y)
    },
    async endGame() {
      this.isPlaying = false
      this.gameOver = true
      clearInterval(this.gameLoop)
      
      // Submit score
      if (this.score > 0) {
        try {
          const res = await gameService.submitScore(this.score)
          if (res.newHighscore) {
            this.newRecord = true
            this.personalBest = res.highscore
            this.fetchLeaderboard() // Refresh leaderboard
          }
        } catch(e) {}
      }
    },
    handleKeydown(e) {
      switch(e.key) {
        case 'ArrowUp': if (this.direction !== 'down') this.direction = 'up'; break;
        case 'ArrowDown': if (this.direction !== 'up') this.direction = 'down'; break;
        case 'ArrowLeft': if (this.direction !== 'right') this.direction = 'left'; break;
        case 'ArrowRight': if (this.direction !== 'left') this.direction = 'right'; break;
      }
    }
  }
}
</script>

<style scoped>
.dashboard-bg {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  z-index: 0;
  opacity: 0.6;
}

.glass-panel {
  background: rgba(20, 20, 25, 0.6);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}
</style>
