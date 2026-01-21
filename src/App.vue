<template>
  <div class="h-full bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex flex-col">
    <!-- Header -->
    <div class="bg-white shadow-lg p-3 flex-shrink-0">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-lg">
            <i class="fab fa-instagram text-xl text-white"></i>
          </div>
          <div>
            <h1 class="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Instagram Profile Finder
            </h1>
            <p class="text-xs text-gray-500">{{ profiles.length }} profiles captured</p>
          </div>
        </div>
        
        <div class="flex gap-2">
          <button
            @click="toggleAutoCapture"
            class="px-3 py-1.5 rounded-lg transition-all text-xs flex items-center gap-1.5 shadow font-semibold"
            :class="autoCapture ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-300 text-gray-700 hover:bg-gray-400'"
            :title="autoCapture ? 'Auto-capture ON' : 'Auto-capture OFF'"
          >
            <i :class="autoCapture ? 'fas fa-toggle-on' : 'fas fa-toggle-off'"></i>
            Auto
          </button>
          <button
            @click="captureCurrentPage"
            class="px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all text-xs flex items-center gap-1.5 shadow font-semibold"
          >
            <i class="fas fa-camera"></i>
            Capture
          </button>
          <button
            @click="loadProfiles"
            class="px-3 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all text-xs flex items-center gap-1.5 shadow font-semibold"
          >
            <i class="fas fa-sync-alt"></i>
            Refresh
          </button>
          <button
            @click="exportToCSV"
            v-if="profiles.length > 0"
            class="px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all text-xs flex items-center gap-1.5 shadow font-semibold"
          >
            <i class="fas fa-download"></i>
            Export
          </button>
          <button
            @click="clearProfiles"
            v-if="profiles.length > 0"
            class="px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all text-xs flex items-center gap-1.5 shadow font-semibold"
          >
            <i class="fas fa-trash"></i>
            Clear
          </button>
        </div>
      </div>

      <!-- Stats Bar -->
      <div v-if="profiles.length > 0" class="grid grid-cols-4 gap-2 mt-3">
        <div class="bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg p-2 text-center">
          <i class="fas fa-users text-purple-600 text-sm"></i>
          <div class="text-lg font-bold text-purple-700">{{ profiles.length }}</div>
          <div class="text-xs text-purple-600">Total</div>
        </div>
        <div class="bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg p-2 text-center">
          <i class="fas fa-check-circle text-blue-600 text-sm"></i>
          <div class="text-lg font-bold text-blue-700">{{ verifiedCount }}</div>
          <div class="text-xs text-blue-600">Verified</div>
        </div>
        <div class="bg-gradient-to-br from-green-100 to-green-50 rounded-lg p-2 text-center">
          <i class="fas fa-envelope text-green-600 text-sm"></i>
          <div class="text-lg font-bold text-green-700">{{ emailCount }}</div>
          <div class="text-xs text-green-600">Emails</div>
        </div>
        <div class="bg-gradient-to-br from-pink-100 to-pink-50 rounded-lg p-2 text-center">
          <i class="fas fa-link text-pink-600 text-sm"></i>
          <div class="text-lg font-bold text-pink-700">{{ websiteCount }}</div>
          <div class="text-xs text-pink-600">Websites</div>
        </div>
      </div>

      <!-- Message Alert -->
      <transition name="fade">
        <div v-if="message" class="mt-3 p-2 rounded-lg text-xs font-semibold" :class="messageType === 'success' ? 'bg-green-100 border border-green-500 text-green-800' : 'bg-red-100 border border-red-500 text-red-800'">
          <div class="flex items-center gap-2">
            <i :class="messageType === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-triangle'"></i>
            <span>{{ message }}</span>
          </div>
        </div>
      </transition>
    </div>

    <!-- Table Container -->
    <div class="flex-1 overflow-hidden p-3">
      <div v-if="profiles.length > 0" class="bg-white rounded-lg shadow-lg h-full overflow-hidden flex flex-col">
        <div class="overflow-auto flex-1">
          <table class="min-w-full text-xs">
            <thead class="bg-gradient-to-r from-purple-600 to-pink-600 text-white sticky top-0 z-10">
              <tr>
                <th class="px-2 py-2 text-left font-semibold">#</th>
                <th class="px-2 py-2 text-left font-semibold">Profile</th>
                <th class="px-2 py-2 text-left font-semibold">Name</th>
                <th class="px-2 py-2 text-center font-semibold">Verified</th>
                <th class="px-2 py-2 text-center font-semibold">Posts</th>
                <th class="px-2 py-2 text-center font-semibold">Followers</th>
                <th class="px-2 py-2 text-center font-semibold">Following</th>
                <th class="px-2 py-2 text-left font-semibold">Email</th>
                <th class="px-2 py-2 text-left font-semibold">Phone</th>
                <th class="px-2 py-2 text-left font-semibold">Website</th>
                <th class="px-2 py-2 text-left font-semibold">Description</th>
                <th class="px-2 py-2 text-center font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(profile, index) in profiles"
                :key="index"
                class="border-b border-gray-200 hover:bg-purple-50 transition-colors"
              >
                <td class="px-2 py-2 font-bold text-purple-600">{{ index + 1 }}</td>
                
                <td class="px-2 py-2">
                  <div class="font-semibold text-gray-800">{{ profile.profileName }}</div>
                </td>
                
                <td class="px-2 py-2">
                  <div class="text-gray-600">{{ profile.originalName }}</div>
                </td>
                
                <td class="px-2 py-2 text-center">
                  <i v-if="profile.verified" class="fas fa-check-circle text-blue-500" title="Verified"></i>
                  <i v-else class="fas fa-times-circle text-gray-300" title="Not Verified"></i>
                </td>
                
                <td class="px-2 py-2 text-center font-semibold text-gray-700">
                  {{ profile.totalPosts }}
                </td>
                
                <td class="px-2 py-2 text-center font-semibold text-gray-700">
                  {{ profile.followers }}
                </td>
                
                <td class="px-2 py-2 text-center font-semibold text-gray-700">
                  {{ profile.following }}
                </td>
                
                <td class="px-2 py-2">
                  <a v-if="profile.email" :href="'mailto:' + profile.email" class="text-blue-600 hover:underline flex items-center gap-1" :title="profile.email">
                    <i class="fas fa-envelope text-green-500"></i>
                    <span class="truncate max-w-[120px]">{{ profile.email }}</span>
                  </a>
                  <span v-else class="text-gray-400">-</span>
                </td>
                
                <td class="px-2 py-2">
                  <div v-if="profile.phone" class="flex items-center gap-1" :title="profile.phone">
                    <i class="fas fa-phone text-purple-500"></i>
                    <span class="truncate max-w-[100px]">{{ profile.phone }}</span>
                  </div>
                  <span v-else class="text-gray-400">-</span>
                </td>
                
                <td class="px-2 py-2">
                  <a v-if="profile.website" :href="profile.website" target="_blank" class="text-blue-600 hover:underline flex items-center gap-1" :title="profile.website">
                    <i class="fas fa-globe text-pink-500"></i>
                    <span class="truncate max-w-[100px]">Link</span>
                  </a>
                  <span v-else class="text-gray-400">-</span>
                </td>
                
                <td class="px-2 py-2 max-w-xs">
                  <div class="truncate text-gray-600" :title="profile.description">
                    {{ profile.description || '-' }}
                  </div>
                </td>
                
                <td class="px-2 py-2">
                  <div class="flex items-center justify-center gap-1">
                    <a
                      :href="profile.profileLink"
                      target="_blank"
                      class="p-1.5 bg-blue-500 text-white rounded hover:bg-blue-600 transition-all"
                      title="Visit Profile"
                    >
                      <i class="fas fa-external-link-alt"></i>
                    </a>
                    <button
                      @click="removeProfile(index)"
                      class="p-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-all"
                      title="Remove"
                    >
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="bg-white rounded-lg shadow-lg h-full flex items-center justify-center">
        <div class="text-center p-8">
          <div class="w-20 h-20 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fas fa-search text-3xl text-purple-600"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-2">No Profiles Captured</h3>
          <p class="text-sm text-gray-500 mb-4">Visit Instagram profiles to start capturing data</p>
          <button
            @click="captureCurrentPage"
            class="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all text-sm font-semibold"
          >
            <i class="fas fa-camera mr-2"></i>Capture Profile
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import type { InstagramProfile } from './types'

const profiles = ref<InstagramProfile[]>([])
const message = ref('')
const messageType = ref<'success' | 'error'>('success')
const autoCapture = ref(true)

const verifiedCount = computed(() => profiles.value.filter(p => p.verified).length)
const emailCount = computed(() => profiles.value.filter(p => p.email).length)
const websiteCount = computed(() => profiles.value.filter(p => p.website).length)

onMounted(() => {
  loadProfiles()
  loadAutoCapture()
  
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.profiles) {
      const newProfiles = changes.profiles.newValue
      if (Array.isArray(newProfiles)) {
        profiles.value = newProfiles
      } else {
        profiles.value = []
      }
    }
    if (changes.autoCapture) {
      autoCapture.value = changes.autoCapture.newValue !== false
    }
  })
})

const loadProfiles = () => {
  chrome.storage.local.get(['profiles'], (result) => {
    if (result.profiles && Array.isArray(result.profiles)) {
      profiles.value = result.profiles
      console.log('Loaded profiles:', profiles.value.length)
    } else {
      profiles.value = []
      chrome.storage.local.set({ profiles: [] })
    }
  })
}

const loadAutoCapture = () => {
  chrome.storage.local.get(['autoCapture'], (result) => {
    autoCapture.value = result.autoCapture !== false
  })
}

const toggleAutoCapture = () => {
  autoCapture.value = !autoCapture.value
  chrome.storage.local.set({ autoCapture: autoCapture.value })
  showMessage(autoCapture.value ? 'Auto-capture enabled' : 'Auto-capture disabled', 'success')
}

const captureCurrentPage = async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    
    if (!tab.url?.includes('instagram.com')) {
      showMessage('Please open an Instagram profile page first', 'error')
      return
    }
    
    if (!tab.id) {
      showMessage('Could not access tab', 'error')
      return
    }
    
    showMessage('Capturing profile...', 'success')
    
    chrome.tabs.sendMessage(tab.id, { action: 'scrapeProfile' }, (response) => {
      if (chrome.runtime.lastError) {
        console.error('Message error:', chrome.runtime.lastError)
        showMessage('Failed to capture. Try refreshing the Instagram page.', 'error')
        return
      }
      
      console.log('Response:', response)
      
      if (response && response.profile) {
        if (!Array.isArray(profiles.value)) {
          profiles.value = []
        }
        
        const existingIndex = profiles.value.findIndex(
          p => p.profileName === response.profile.profileName
        )
        
        if (existingIndex >= 0) {
          profiles.value[existingIndex] = response.profile
          showMessage('Profile updated successfully!', 'success')
        } else {
          profiles.value.push(response.profile)
          showMessage('Profile captured successfully!', 'success')
        }
        
        chrome.storage.local.set({ profiles: profiles.value })
      } else {
        showMessage('Failed to capture profile data', 'error')
      }
    })
  } catch (err) {
    console.error('Capture error:', err)
    showMessage('An error occurred', 'error')
  }
}

const showMessage = (msg: string, type: 'success' | 'error') => {
  message.value = msg
  messageType.value = type
  setTimeout(() => {
    message.value = ''
  }, 3000)
}

const removeProfile = (index: number) => {
  if (confirm('Remove this profile?')) {
    profiles.value.splice(index, 1)
    chrome.storage.local.set({ profiles: profiles.value })
    showMessage('Profile removed', 'success')
  }
}

const clearProfiles = () => {
  if (confirm('Are you sure you want to clear all profiles?')) {
    profiles.value = []
    chrome.storage.local.set({ profiles: [] })
    showMessage('All profiles cleared', 'success')
  }
}

const exportToCSV = () => {
  const headers = ['#', 'Profile Name', 'Original Name', 'Verified', 'Posts', 'Followers', 'Following', 'Email', 'Phone', 'Website', 'Description', 'Profile Link', 'Captured At']
  const rows = profiles.value.map((p, i) => [
    i + 1,
    p.profileName,
    p.originalName,
    p.verified ? 'Yes' : 'No',
    p.totalPosts,
    p.followers,
    p.following,
    p.email || '',
    p.phone || '',
    p.website || '',
    p.description.replace(/\n/g, ' ').replace(/"/g, '""'),
    p.profileLink,
    p.capturedAt
  ])
  
  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n')
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `instagram_profiles_${new Date().toISOString().split('T')[0]}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  
  showMessage('CSV exported successfully!', 'success')
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
