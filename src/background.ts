chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url?.includes('instagram.com/')) {
    const username = tab.url.split('instagram.com/')[1]?.split('/')[0]
    
    if (username && 
        username !== 'accounts' && 
        username !== 'explore' && 
        username !== 'stories' &&
        username !== 'p' &&
        username !== 'tv' &&
        username !== 'reel' &&
        username !== 'direct') {
      
      setTimeout(() => {
        chrome.tabs.sendMessage(tabId, { action: 'scrapeProfile' }, (response) => {
          if (chrome.runtime.lastError) {
            console.log('Could not scrape profile:', chrome.runtime.lastError.message)
            return
          }
          
          if (response && response.profile) {
            chrome.storage.local.get(['profiles', 'autoCapture'], (result) => {
              if (result.autoCapture !== false) {
                let profiles = result.profiles || []
                
                // Ensure profiles is an array
                if (!Array.isArray(profiles)) {
                  console.log('Profiles was not an array, resetting to empty array')
                  profiles = []
                }
                
                // Find existing profile
                const existingIndex = profiles.findIndex(
                  (p) => p.profileName === response.profile.profileName
                )
                
                if (existingIndex >= 0) {
                  // Update existing profile
                  profiles[existingIndex] = response.profile
                  console.log('Updated existing profile:', response.profile.profileName)
                } else {
                  // Add new profile
                  profiles.push(response.profile)
                  console.log('Added new profile:', response.profile.profileName)
                }
                
                chrome.storage.local.set({ profiles }, () => {
                  console.log('Saved profiles to storage. Total:', profiles.length)
                })
              }
            })
          }
        })
      }, 3000)
    }
  }
})

console.log('Background script loaded')
