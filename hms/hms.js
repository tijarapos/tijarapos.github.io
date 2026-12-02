// Tijara HMS page: latest-release download links, the theme switch and the mobile menu.
// The page reads fine with none of it.
const REPO = 'AhsanRao/tijara-hms-releases'

document.getElementById('year').textContent = String(new Date().getFullYear())

/* --- Downloads: newest published release, this visitor's OS first ------------------------- */

function visitorAsset() {
  const ua = navigator.userAgent
  if (/Windows/i.test(ua)) return ['win-x64.exe', 'Windows']
  if (/Mac OS X|Macintosh/i.test(ua)) return ['mac-arm64.dmg', 'Mac']
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return ['linux-amd64.deb', 'Linux']
  return [null, null]
}

async function linkLatestRelease() {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
  if (!res.ok) return
  const release = await res.json()
  const version = release.tag_name.replace(/^hms-v/, '')
  const [mine, osName] = visitorAsset()
  for (const card of document.querySelectorAll('.os[data-asset]')) {
    const asset = release.assets.find((a) => a.name.endsWith(card.dataset.asset))
    if (!asset) continue
    card.href = asset.browser_download_url
    const ver = document.createElement('span')
    ver.className = 'ver'
    ver.textContent = `v${version} · ${Math.round(asset.size / 1e6)} MB`
    card.append(ver)
    if (card.dataset.asset === mine) {
      card.classList.add('mine')
      document.getElementById('hero-download').href = asset.browser_download_url
      document.getElementById('hero-download-label').textContent = `Download for ${osName}`
    }
  }
  document.getElementById('release-line').textContent =
    `Version ${version}. Every feature free for 14 days, no card needed. A one-time licence keeps it running after.`
}
linkLatestRelease().catch(() => {})

/* --- Theme toggle: OS setting by default, visitor's pick remembered ------------------------ */

const root = document.documentElement
const themeBtn = document.querySelector('.theme')
const osDark = matchMedia('(prefers-color-scheme: dark)')
const currentTheme = () => root.dataset.theme || (osDark.matches ? 'dark' : 'light')

function labelThemeBtn() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  themeBtn.setAttribute('aria-label', `Switch to ${next} theme`)
}

themeBtn.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {}
  labelThemeBtn()
})
osDark.addEventListener('change', labelThemeBtn)
labelThemeBtn()

/* --- Mobile menu ---------------------------------------------------------------------------- */

const menu = document.querySelector('.menu')
const nav = document.getElementById('nav')
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true'
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
})
nav.addEventListener('click', (e) => {
  if (e.target instanceof HTMLAnchorElement) {
    menu.setAttribute('aria-expanded', 'false')
    nav.classList.remove('open')
  }
})
