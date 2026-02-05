<template>
  <div class="split-screen">
    <!-- Left Panel: Visual/Brand -->
    <div class="left-panel">
      <div class="art-piece"></div>
      <div class="left-content">
        <h1 style="font-size: 3.5rem; line-height: 1.1; margin-bottom: 1.5rem;">
          Rejoignez<br>la démo.
        </h1>
        <p style="font-size: 1.25rem; color: #a1a1aa; max-width: 400px;">
          Créez un compte pour tester le flux d'authentification complet.
        </p>
      </div>
      <div style="z-index: 10; font-size: 0.875rem; color: #52525b; position: absolute; bottom: 4rem; left: 4rem;">
        © 2026 Mathias Dumain. Tous droits réservés.
      </div>
    </div>

    <!-- Right Panel: Form -->
    <div class="right-panel">
      <div class="fade-in">
        <div style="margin-bottom: 3rem;">
          <h2>Create Account</h2>
          <p class="text-muted">Enter your details to register.</p>
        </div>

        <div v-if="error" class="error">{{ error }}</div>
        <div v-if="success" class="success">{{ success }}</div>

        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input
              type="text"
              id="name"
              v-model="form.name"
              placeholder="John Doe"
              required
            />
          </div>

          <div class="form-group">
            <label for="email">Email address</label>
            <input
              type="email"
              id="email"
              v-model="form.email"
              placeholder="name@company.com"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              v-model="form.password"
              placeholder="Min 6 chars"
              required
              minlength="6"
            />
          </div>

          <button type="submit" :disabled="loading" class="btn btn-primary btn-block">
            {{ loading ? 'Creating account...' : 'Create account' }}
          </button>
        </form>

        <p class="text-center mt-4 text-muted" style="font-size: 0.9rem;">
          Already have an account? <router-link to="/login" class="link">Sign in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
// Script logic unchanged regarding imports and data/methods
import { authService } from '../services/api'
export default {
  name: 'Register',
  data() {
    return {
      form: { name: '', email: '', password: '' },
      error: null, success: null, loading: false
    }
  },
  methods: {
    async handleRegister() {
      this.error = null; this.success = null; this.loading = true
      try {
        const response = await authService.register(this.form)
        this.success = 'Registration successful'
        setTimeout(() => this.$router.push('/home'), 1000)
      } catch (err) {
        this.error = err.response?.data?.message || 'Registration failed'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>
