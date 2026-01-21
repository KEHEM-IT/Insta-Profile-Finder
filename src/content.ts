chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'scrapeGoogle') {
    try {
      const instagramUrls: string[] = []
      
      const links = document.querySelectorAll('a')
      
      links.forEach((link) => {
        try {
          const href = link.href
          if (href && href.includes('instagram.com/')) {
            const match = href.match(/instagram\.com\/([^\/\?\#]+)/)
            if (match && match[1]) {
              const username = match[1]
              if (
                username !== 'accounts' && 
                username !== 'explore' && 
                username !== 'stories' &&
                username !== 'p' &&
                username !== 'tv' &&
                username !== 'reel' &&
                username !== 'direct'
              ) {
                const cleanUrl = `https://www.instagram.com/${username}/`
                if (!instagramUrls.includes(cleanUrl)) {
                  instagramUrls.push(cleanUrl)
                }
              }
            }
          }
        } catch (err) {
          console.error('Error processing link:', err)
        }
      })
      
      console.log('Found Instagram URLs:', instagramUrls)
      sendResponse({ urls: instagramUrls.slice(0, 50) })
    } catch (error) {
      console.error('Error scraping Google:', error)
      sendResponse({ urls: [] })
    }
    return true
  }
  
  if (request.action === 'scrapeProfile') {
    console.log('Scraping profile...')
    setTimeout(() => {
      try {
        const profileData = scrapeInstagramProfile()
        console.log('Scraped profile data:', profileData)
        sendResponse({ profile: profileData })
      } catch (error) {
        console.error('Error scraping profile:', error)
        sendResponse({ profile: null, error: error.message })
      }
    }, 2000)
    return true
  }
})

function extractEmail(text: string): string | undefined {
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi
  const matches = text.match(emailRegex)
  return matches ? matches[0] : undefined
}

function extractPhone(text: string): string | undefined {
  // Matches various phone formats
  const phoneRegex = /(\+?\d{1,4}[\s.-]?)?\(?\d{1,4}\)?[\s.-]?\d{1,4}[\s.-]?\d{1,9}/g
  const matches = text.match(phoneRegex)
  if (matches) {
    // Filter out short numbers (less than 7 digits)
    const validPhone = matches.find(m => m.replace(/\D/g, '').length >= 7)
    return validPhone
  }
  return undefined
}

function extractWebsite(text: string): string | undefined {
  // Match URLs
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9-]+\.(com|net|org|io|co|me|info|biz)[^\s]*)/gi
  const matches = text.match(urlRegex)
  if (matches) {
    let url = matches[0]
    // Add https if not present
    if (!url.startsWith('http')) {
      url = 'https://' + url
    }
    return url
  }
  return undefined
}

function scrapeInstagramProfile() {
  console.log('Starting profile scrape...')
  
  const url = window.location.href
  const profileName = url.split('instagram.com/')[1]?.split('/')[0]?.split('?')[0] || ''
  const profileLink = `https://www.instagram.com/${profileName}/`
  
  console.log('Profile name:', profileName)
  
  // Check for verified badge
  let verified = false
  const verifiedSelectors = [
    '[aria-label*="Verified"]',
    'svg[aria-label="Verified"]',
    '[title*="Verified"]',
    'svg[aria-label*="Verified"]'
  ]
  for (const selector of verifiedSelectors) {
    if (document.querySelector(selector)) {
      verified = true
      console.log('Found verified badge with selector:', selector)
      break
    }
  }
  
  // Get original name
  let originalName = profileName
  const nameSelectors = [
    'header section h2',
    'header h2',
    'header h1',
    'main header section h2',
    'main header h1'
  ]
  for (const selector of nameSelectors) {
    const element = document.querySelector(selector)
    if (element && element.textContent && element.textContent.trim()) {
      originalName = element.textContent.trim()
      console.log('Found name with selector:', selector, '→', originalName)
      break
    }
  }
  
  // Get stats (posts, followers, following)
  let totalPosts = '0'
  let followers = '0'
  let following = '0'
  
  // Try to get from list items
  const statsList = document.querySelectorAll('header section ul li')
  console.log('Found stat elements:', statsList.length)
  
  statsList.forEach((stat, index) => {
    const text = stat.textContent?.trim() || ''
    console.log(`Stat ${index}:`, text)
    const lowerText = text.toLowerCase()
    
    // Extract numbers (handles formats like "1,234", "1.2M", "1.2K")
    const numberMatch = text.match(/([\d,\.]+[KMB]?)/i)
    
    if (lowerText.includes('post')) {
      if (numberMatch) totalPosts = numberMatch[1]
    } else if (lowerText.includes('follower')) {
      if (numberMatch) followers = numberMatch[1]
    } else if (lowerText.includes('following')) {
      if (numberMatch) following = numberMatch[1]
    }
  })
  
  // Alternative: Try getting from meta tags
  if (totalPosts === '0' || followers === '0' || following === '0') {
    console.log('Trying meta tags...')
    const metaTags = document.querySelectorAll('meta[property="og:description"], meta[name="description"]')
    metaTags.forEach((meta) => {
      const content = meta.getAttribute('content') || ''
      console.log('Meta content:', content)
      
      if (totalPosts === '0') {
        const postsMatch = content.match(/([\d,\.]+[KMB]?)\s*Posts/i)
        if (postsMatch) totalPosts = postsMatch[1]
      }
      
      if (followers === '0') {
        const followersMatch = content.match(/([\d,\.]+[KMB]?)\s*Followers/i)
        if (followersMatch) followers = followersMatch[1]
      }
      
      if (following === '0') {
        const followingMatch = content.match(/([\d,\.]+[KMB]?)\s*Following/i)
        if (followingMatch) following = followingMatch[1]
      }
    })
  }
  
  // Try getting from links (new Instagram layout)
  if (totalPosts === '0' || followers === '0' || following === '0') {
    console.log('Trying link elements...')
    const links = document.querySelectorAll('header a, header section a')
    links.forEach((link, index) => {
      const text = link.textContent?.trim() || ''
      const href = link.getAttribute('href') || ''
      console.log(`Link ${index}:`, text, '→', href)
      
      const lowerText = text.toLowerCase()
      const numberMatch = text.match(/([\d,\.]+[KMB]?)/i)
      
      if (href.includes('/followers') && followers === '0' && numberMatch) {
        followers = numberMatch[1]
      } else if (href.includes('/following') && following === '0' && numberMatch) {
        following = numberMatch[1]
      } else if (lowerText.includes('post') && totalPosts === '0' && numberMatch) {
        totalPosts = numberMatch[1]
      }
    })
  }
  
  console.log('Stats found:', { totalPosts, followers, following })
  
  // Get description/bio
  let description = ''
  
  // Try multiple selectors for bio
  const bioSelectors = [
    'header section h1 ~ div',
    'header section h1 ~ span',
    'header section div._aa_c',
    'header section > div > div',
    'main header section > div:last-child',
    'header div[style*="webkit-box"]'
  ]
  
  for (const selector of bioSelectors) {
    const elements = document.querySelectorAll(selector)
    elements.forEach(element => {
      const text = element.textContent?.trim() || ''
      // Look for bio text (usually has more than just numbers)
      if (text && text.length > 10 && !text.match(/^\d+[KM]?\s*(Posts|Followers|Following)/i)) {
        if (text.length > description.length) {
          description = text
        }
      }
    })
    if (description) break
  }
  
  // Try meta description as fallback
  if (!description) {
    console.log('Trying meta description...')
    const metaDesc = document.querySelector('meta[property="og:description"]')
    if (metaDesc) {
      const content = metaDesc.getAttribute('content') || ''
      // Remove stats from description
      description = content.replace(/[\d,\.]+[KMB]?\s*(Posts|Followers|Following)/gi, '').trim()
      // Clean up dashes
      description = description.replace(/^\s*-\s*/, '').replace(/\s*-\s*$/, '').trim()
    }
  }
  
  console.log('Description found:', description)
  
  // Extract contact info from description and page
  const pageText = document.body.textContent || ''
  const bioText = description + ' ' + pageText
  
  const email = extractEmail(bioText)
  const phone = extractPhone(description) // Only check bio for phone to avoid false positives
  
  // Extract website from bio links
  let website: string | undefined = undefined
  const bioLinks = document.querySelectorAll('header a[href^="http"], header a[rel="me nofollow"]')
  bioLinks.forEach(link => {
    const href = link.getAttribute('href')
    if (href && !href.includes('instagram.com') && !website) {
      website = href
    }
  })
  
  // Fallback: extract from description text
  if (!website) {
    website = extractWebsite(description)
  }
  
  console.log('Contact info:', { email, phone, website })
  
  const result = {
    profileName,
    verified,
    originalName,
    totalPosts,
    followers,
    following,
    description,
    profileLink,
    email,
    phone,
    website,
    capturedAt: new Date().toISOString()
  }
  
  console.log('Final result:', result)
  return result
}

// Log when script loads
console.log('Instagram Profile Finder content script loaded on:', window.location.href)
