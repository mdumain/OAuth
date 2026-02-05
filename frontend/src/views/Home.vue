<template>
  <div class="dashboard-layout">
    <!-- Abstract Art Background -->
    <div class="art-piece dashboard-bg"></div>

    <!-- Sidebar Component -->
    <Sidebar activePage="home" />

    <!-- Main Content -->
    <main class="main-content fade-in" style="z-index: 10; position: relative; background: transparent;">
      
      <!-- Minimal Header -->
      <header style="margin-bottom: 3rem; padding-left: 0.5rem;">
        <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem; font-weight: 800; letter-spacing: -1px; text-shadow: 0 4px 12px rgba(0,0,0,0.5);">
          Bonjour, {{ user?.name?.split(' ')[0] }} <span style="font-size: 2rem;">👋</span>
        </h1>
        <p style="font-size: 1.1rem; color: #d4d4d8; max-width: 600px; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">
          Votre espace sécurisé est actif.
        </p>
      </header>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem;">
        
        <!-- Profile Section -->
        <section class="glass-panel" style="display: flex; flex-direction: column;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="position: relative; cursor: pointer;" @click="handleEditProfileConfirm">
                <div v-if="profile?.picture" style="width: 50px; height: 50px; border-radius: 50%; overflow: hidden; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);">
                  <img :src="profile.picture" alt="Profile" style="width: 100%; height: 100%; object-fit: cover;" referrerpolicy="no-referrer" />
                </div>
                <div v-else style="width: 50px; height: 50px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #ec4899); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.5rem; color: white; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);">
                  {{ user?.name?.charAt(0) }}
                </div>
                <!-- Edit Overlay -->
                 <div style="position: absolute; bottom: 0; right: -5px; background: #27272a; border: 2px solid #000; border-radius: 50%; padding: 4px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: white;"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                 </div>
              </div>
              <div>
                <h3 style="margin: 0; font-size: 1.25rem;">Mon Profil</h3>
                <p class="text-muted" style="margin: 0; font-size: 0.85rem;">Cliquez sur l'avatar pour modifier</p>
              </div>
            </div>
            <button class="btn" style="padding: 0.5rem; background: rgba(255,255,255,0.1); border-radius: 8px; color: white;" @click="fetchProfile">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6"></path><path d="M1 20v-6h6"></path><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
            </button>
          </div>
          
          <div v-if="profile" style="flex: 1; display: flex; flex-direction: column; gap: 1.5rem;">
            <div class="data-field">
              <label>Nom Complet</label>
              <div class="value">{{ profile.name }}</div>
            </div>
            
            <div class="data-field">
              <label>Adresse E-mail</label>
              <div class="value">{{ profile.email }}</div>
            </div>

            <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.1); display: flex; gap: 0.5rem; align-items: center; color: #d4d4d8; font-size: 0.9rem;">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              Membre depuis le {{ formatDate(profile.createdAt) }}
            </div>
          </div>
        </section>

        <!-- Security Section -->
        <section class="glass-panel">
          <div style="display: flex; justify-content: space-between; margin-bottom: 2rem; align-items: center;">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(99, 102, 241, 0.2); display: flex; align-items: center; justify-content: center; color: #818cf8; border: 1px solid rgba(99, 102, 241, 0.3);">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <div>
                <h3 style="margin: 0; font-size: 1.25rem;">Sécurité</h3>
                <p class="text-muted" style="margin: 0; font-size: 0.85rem;">État du système</p>
              </div>
            </div>
          </div>
          
          <div style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem;">
            <div class="security-item">
              <div class="dot" style="background: #6366f1; box-shadow: 0 0 8px #6366f1;"></div>
              <div>
                <div style="font-weight: 600; font-size: 1rem;">Standard OAuth 2.0</div>
                <div style="font-size: 0.8rem; color: #d4d4d8;">Protocole sécurisé actif</div>
              </div>
            </div>
            
            <div class="security-item">
              <div class="dot" style="background: #10b981; box-shadow: 0 0 8px #10b981;"></div>
              <div>
                <div style="font-weight: 600; font-size: 1rem;">JWT Stateless</div>
                <div style="font-size: 0.8rem; color: #d4d4d8;">Signature cryptographique valide</div>
              </div>
            </div>
          </div>

          <label style="display: block; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: #a1a1aa; margin-bottom: 0.75rem;">Session Token</label>
          <div style="background: rgba(0, 0, 0, 0.6); padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); position: relative; overflow: hidden; backdrop-filter: blur(4px);">
             <code style="word-break: break-all; color: #f472b6; font-family: 'JetBrains Mono', 'Courier New', monospace; font-size: 0.85rem; line-height: 1.6;">{{ truncatedToken }}</code>
             <div style="position: absolute; top: 0; right: 0; padding: 4px 10px; background: rgba(255,255,255,0.1); border-bottom-left-radius: 8px; font-size: 0.7rem; font-weight: bold; color: #d4d4d8; letter-spacing: 0.5px;">SHA-256</div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue'
import { authService } from '../services/api'

export default {
  name: 'Home',
  components: { Sidebar },
  data() {
    return {
      user: null,
      profile: null,
      error: null,
      tokenExpiry: '1 heure'
    }
  },
  computed: {
    truncatedToken() {
      const token = localStorage.getItem('accessToken')
      if (!token) return 'Aucun token'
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
        this.error = err.response?.data?.message || 'Erreur lors du chargement du profil'
      }
    },
    handleLogout() {
      authService.logout()
      this.$router.push('/login')
    },
    async handleEditProfileConfirm() {
      const url = prompt("Entrez l'URL de votre nouvelle photo de profil :", this.profile?.picture || "");
      if (url !== null) {
         try {
           const updated = await authService.updateProfile({ picture: url });
           this.profile = updated.user;
           // Update local user reference if needed
           this.user = authService.getCurrentUser();
         } catch(err) {
           alert("Erreur lors de la mise à jour : " + (err.response?.data?.message || err.message));
         }
      }
    },
    formatDate(dateString) {
       if(!dateString) return 'Récemment'
       const options = { year: 'numeric', month: 'long', day: 'numeric' };
       return new Date(dateString).toLocaleDateString('fr-FR', options);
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
  opacity: 0.6; /* Slight dim for readability */
}

.glass-sidebar {
  background: rgba(9, 9, 11, 0.7);
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 20;
}

.glass-panel {
  background: rgba(20, 20, 25, 0.4);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, background 0.3s ease;
}

.glass-panel:hover {
  background: rgba(30, 30, 40, 0.5);
  transform: translateY(-4px);
  border-color: rgba(99, 102, 241, 0.3);
}

.data-field {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.data-field label {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #a1a1aa;
  margin-bottom: 0.5rem;
}

.data-field .value {
  font-size: 1.1rem;
  font-weight: 500;
  color: white;
}

.security-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.security-item .dot {
  height: 8px;
  width: 8px;
  border-radius: 50%;
}
</style>
