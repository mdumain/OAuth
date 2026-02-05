<template>
  <div class="dashboard-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <h2 style="margin-bottom: 2rem; background: linear-gradient(to right, #fff, #a1a1aa); -webkit-background-clip: text; color: transparent;">
        OAuth Dashboard
      </h2>
      
      <nav style="display: flex; flex-direction: column; gap: 0.5rem;">
        <div style="padding: 0.75rem; background: #18181b; border-radius: 6px; color: white; font-weight: 500; border: 1px solid #27272a;">
          🏠 Home
        </div>
        <div style="padding: 0.75rem; color: #a1a1aa; cursor: pointer; transition: color 0.2s;" class="nav-item">
          📊 Analytics
        </div>
        <div style="padding: 0.75rem; color: #a1a1aa; cursor: pointer; transition: color 0.2s;" class="nav-item">
          ⚙️ Settings
        </div>
      </nav>

      <div style="margin-top: auto;">
        <button @click="handleLogout" class="btn btn-block" style="background: transparent; border: 1px solid #27272a; color: #f87171;">
          Sign out
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main-content fade-in">
      <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem;">
        <div>
          <h1 style="font-size: 2rem; margin-bottom: 0.5rem;">Hello, {{ user?.name }} 👋</h1>
          <p class="text-muted">Here's what's happening with your account today.</p>
        </div>
        <div style="display: flex; gap: 1rem; align-items: center;">
          <span style="height: 10px; width: 10px; background: #10b981; border-radius: 50%; display: inline-block;"></span>
          <span style="font-size: 0.875rem; font-weight: 500; color: #10b981;">Connected Securely</span>
        </div>
      </header>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
        
        <!-- Profile Section -->
        <section style="background: #000; border: 1px solid #27272a; padding: 2rem; border-radius: 8px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 1.5rem;">
            <h3>User Profile</h3>
            <button class="btn" style="padding: 0.25rem 0.5rem; font-size: 0.75rem; background: #18181b; color: #a1a1aa;" @click="fetchProfile">Refresh</button>
          </div>
          
          <div v-if="profile">
            <div class="info-row mb-4">
              <label>Full Name</label>
              <div style="font-size: 1.125rem;">{{ profile.name }}</div>
            </div>
            <div class="info-row mb-4">
              <label>Email Address</label>
              <div style="font-size: 1.125rem;">{{ profile.email }}</div>
            </div>
            <div class="info-row">
              <label>Member Since</label>
              <div style="color: #a1a1aa;">{{ formatDate(profile.createdAt) }}</div>
            </div>
          </div>
        </section>

        <!-- Security Section -->
        <section style="background: #000; border: 1px solid #27272a; padding: 2rem; border-radius: 8px;">
          <h3 style="margin-bottom: 1.5rem;">Security Status</h3>
          
          <div style="margin-bottom: 2rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
              <div style="background: rgba(99, 102, 241, 0.1); padding: 0.5rem; border-radius: 50%; color: #6366f1;">🛡️</div>
              <div>
                <div style="font-weight: 500;">OAuth 2.0</div>
                <div style="font-size: 0.875rem; color: #a1a1aa;">Standard Protocol</div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <div style="background: rgba(16, 185, 129, 0.1); padding: 0.5rem; border-radius: 50%; color: #10b981;">🔒</div>
              <div>
                <div style="font-weight: 500;">Stateless JWT</div>
                <div style="font-size: 0.875rem; color: #a1a1aa;">No server session storage</div>
              </div>
            </div>
          </div>

          <label>Active Session Token</label>
          <div style="background: #09090b; padding: 1rem; border-radius: 4px; border: 1px solid #27272a; margin-top: 0.5rem;">
             <code style="word-break: break-all; color: #ec4899; font-family: monospace; font-size: 0.85rem;">{{ truncatedToken }}</code>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import { authService } from '../services/api'

export default {
  name: 'Home',
  data() {
    return {
      user: null,
      profile: null,
      error: null,
      tokenExpiry: '1 hour'
    }
  },
  computed: {
    truncatedToken() {
      const token = localStorage.getItem('accessToken')
      if (!token) return 'No active token'
      return token.substring(0, 40) + '....................' + token.substring(token.length - 10)
    }
  },
  mounted() {
    this.user = authService.getCurrentUser()
    this.fetchProfile()
  },
  methods: {
    async fetchProfile() {
      this.error = null
      try {
        const response = await authService.getProfile()
        this.profile = response.user
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to load profile'
      }
    },
    handleLogout() {
      authService.logout()
      this.$router.push('/login')
    },
    formatDate(dateString) {
       if(!dateString) return 'Just now'
       const options = { year: 'numeric', month: 'long', day: 'numeric' };
       return new Date(dateString).toLocaleDateString('en-US', options);
    }
  }
}
</script>
