<template>
  <aside class="sidebar glass-sidebar">
    <h2 style="margin-bottom: 2rem; background: linear-gradient(to right, #fff, #a1a1aa); -webkit-background-clip: text; color: transparent; padding-left: 1rem;">
      OAuth Demo
    </h2>
    
    <div v-if="user" style="margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid rgba(255,255,255,0.05);">
       <div v-if="profile?.picture" style="width: 36px; height: 36px; border-radius: 50%; overflow: hidden; border: 1px solid #6366f1;">
          <img :src="profile.picture" style="width: 100%; height: 100%; object-fit: cover;" referrerpolicy="no-referrer" />
       </div>
       <div v-else style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #ec4899); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.9rem; color: white;">
          {{ user.name?.charAt(0) }}
       </div>
       <div style="flex: 1; overflow: hidden;">
         <div style="font-weight: 600; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ user.name }}</div>
         <div style="font-size: 0.75rem; color: #a1a1aa; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">En ligne</div>
       </div>
    </div>
    
    <nav style="display: flex; flex-direction: column; gap: 0.5rem;">
      <div 
        class="nav-item" 
        :class="{ active: activePage === 'home' }"
        @click="$router.push('/home')"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        Home
      </div>
      
      <div 
        class="nav-item" 
        :class="{ active: activePage === 'game' }"
        @click="$router.push('/game')"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="6" width="20" height="12" rx="2"></rect>
            <path d="M6 12h4m-2-2v4m10-2h.01"></path>
        </svg>
        Arcade
      </div>
    </nav>

    <div style="margin-top: auto;">
      <button @click="handleLogout" class="btn btn-block" style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #f87171;">
        Déconnexion
      </button>
      <div style="margin-top: 1rem; font-size: 0.75rem; color: #a1a1aa; text-align: center;">
        © 2026 Mathias Dumain
      </div>
    </div>
  </aside>
</template>

<script>
import { authService } from '../services/api'

export default {
  name: 'Sidebar',
  props: {
    activePage: {
      type: String,
      default: 'home'
    }
  },
  data() {
    return {
      user: null,
      profile: null
    }
  },
  async mounted() {
    this.user = authService.getCurrentUser()
    try {
      const res = await authService.getProfile()
      this.profile = res.user
      // Fallback: If user is missing from LS, use the fetched profile
      if (!this.user) {
        this.user = res.user
      }
    } catch(e) {}
  },
  methods: {
    handleLogout() {
      authService.logout()
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.glass-sidebar {
  background: rgba(9, 9, 11, 0.85); /* Slightly less transparent for readability */
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 20;
  width: 280px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
}

/* Duplicated Nav Item Styles from Global to ensure Scoped consistency if needed */
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1.25rem;
  border-radius: 8px;
  color: #a1a1aa;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border: 1px solid transparent;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.03);
  color: white;
  transform: translateX(4px);
}

.nav-item.active {
  background: linear-gradient(90deg, rgba(99, 102, 241, 0.15) 0%, rgba(99, 102, 241, 0.05) 100%);
  border: 1px solid rgba(99, 102, 241, 0.2);
  color: #818cf8;
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.1);
}
</style>
