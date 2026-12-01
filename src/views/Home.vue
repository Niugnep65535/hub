<script setup>
import { ref } from 'vue'

const showBioHint = ref(false)

const socialLinks = [
  { name: '部落格', handle: 'niugnep.idv.tw', url: 'https://niugnep.idv.tw', icon: '󰖟 ' },
  { name: 'Email', handle: 'penguin@niugnep.idv.tw', url: 'mailto:penguin@niugnep.idv.tw', icon: ' ' },
  { name: 'YouTube', handle: '@StupidestJack', url: 'https://youtube.com/@StupidestJack', icon: ' ' },
  { name: 'Bluesky', handle: '@niugnep.idv.tw', url: 'https://bsky.app/profile/niugnep.idv.tw', icon: ' ' },
  { name: 'GitHub', handle: '@Niugnep65535', url: 'https://github.com/Niugnep65535', icon: ' ' },
  { name: 'Codeberg', handle: '@niugnep87', url: 'https://codeberg.org/niugnep87', icon: ' ' }
]

const projects = [
  {
    name: 'mirai-cursors',
    desc: '米拉的滑鼠游標 for Linux',
    tags: [{ text: 'Python' }, { text: 'Xcursor' }],
    licenses: [
      { text: 'ARR', title: '所有權利保留', url: 'https://github.com/Niugnep65535/mirai-cursors/blob/main/LICENSE.md' },
      { text: 'MIT', url: 'https://opensource.org/license/mit' }
    ],
    repo: 'https://github.com/Niugnep65535/mirai-cursors'
  },
  {
    name: 'apk3027',
    desc: '嘲諷 Google 在 2027 的 APK',
    tags: [{ text: 'Python' }],
    licenses: [
      { text: 'AGPL-3.0', title: 'GNU Affero General Public License v3.0', url: 'https://opensource.org/license/agpl-3.0' }
    ],
    repo: 'https://github.com/Niugnep65535/apk3027'
  },
  {
    name: 'PWA Maker',
    desc: '製造 PWA 捷徑的工具',
    tags: [
      { text: 'Kotlin' },
      { text: 'AI slop', class: 'slop-warning', title: '你知道的太多了' }
    ],
    licenses: [
      { text: 'GPL-3.0', title: 'GNU General Public License v3.0', url: 'https://opensource.org/license/gpl-3.0' }
    ],
    repo: 'https://github.com/Niugnep65535/PWAMaker'
  },
  {
    name: 'NightlyTree',
    desc: '適用於 Windows 2000+ 的抗藍光小程式（已停更）',
    tags: [{ text: 'C#' }, { text: '.NET Framework 2.0' }],
    licenses: [
      { text: 'GPL-3.0', title: 'GNU General Public License v3.0', url: 'https://opensource.org/license/gpl-3.0' }
    ],
    repo: 'https://github.com/Niugnep65535/NightlyTree'
  }
]
</script>

<template>
  <main>
    <section>
      <h2>社群平台</h2>
      <ul class="social-links">
        <li v-for="item in socialLinks" :key="item.name">
          <a :href="item.url">
            <i class="logo">{{ item.icon }}</i>
            <span class="platform">{{ item.name }}</span>
            <span class="username">{{ item.handle }}</span>
          </a>
        </li>
      </ul>
    </section>

    <section class="projects">
      <h2>專案</h2>
      <div class="project-grid">
        <article v-for="proj in projects" :key="proj.name" class="project-card">
          <h3>{{ proj.name }}</h3>
          <p>{{ proj.desc }}</p>

          <div class="project-tags">
            <span
              v-for="tag in proj.tags"
              :key="tag.text"
              :class="tag.class"
              :title="tag.title"
            >
              {{ tag.text }}
            </span>
          </div>

          <span class="license">
            <template v-for="(lic, index) in proj.licenses" :key="lic.text">
              <span v-if="index > 0"> / </span>
              <a :title="lic.title" :href="lic.url">{{ lic.text }}</a>
            </template>
          </span>

          <a :href="proj.repo" target="_blank">查看專案 ↗</a>
        </article>
      </div>
    </section>
  </main>
</template>