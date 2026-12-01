<script setup>
const badges = {
  web: [
    { name: 'HTML5', src: 'https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white' },
    { name: 'CSS3', src: 'https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white' },
    { name: 'JavaScript', src: 'https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black' },
    { name: 'Vue.js', src: 'https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white' },
    { name: 'jQuery', src: 'https://img.shields.io/badge/jQuery-0769AD?style=flat-square&logo=jquery&logoColor=white' }
  ],
  env: [
    { name: 'Git', src: 'https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white' },
    { name: 'GitHub', src: 'https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white' },
    { name: 'Bash', src: 'https://img.shields.io/badge/Bash-4EAA25?style=flat-square&logo=gnubash&logoColor=white' },
    { name: 'Arch Linux', src: 'https://img.shields.io/badge/Arch_Linux-1793D1?style=flat-square&logo=archlinux&logoColor=white' },
    { name: 'Debian', src: 'https://img.shields.io/badge/Debian-A81D33?style=flat-square&logo=debian&logoColor=white' }
  ],
  other: [
    { name: 'C', src: 'https://img.shields.io/badge/C-A8B9CC?style=flat-square&logo=c&logoColor=white' },
    { name: 'C#', src: 'https://img.shields.io/badge/C%23-239120?style=flat-square&logo=csharp&logoColor=white' },
    { name: '.NET', src: 'https://img.shields.io/badge/.NET-512BD4?style=flat-square&logo=dotnet&logoColor=white' },
    { name: 'Python', src: 'https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white' }
  ]
}

const achievements = [
  '🥉 第 56 屆技能競賽青少年組商務軟體設計決賽銅牌',
  '🥉 第 56 屆技能競賽青少年組商務軟體設計北區分區賽銅牌',
  '📜 通過 Certiport ITS 認證：Python（838/1000）',
  '📜 通過 Certiport ITS 認證：JavaScript（920/1000）'
]

const sites = [
  { name: '📋 Niugnep 的部落格', url: 'https://niugnep.idv.tw/', desc: '本人開設的中文部落格' },
  { name: '✨ Where is my Qiqi?', url: 'https://qiqi.niugnep.idv.tw/', desc: '關於在 Arch Linux 上遊玩原神的迷因風網站' }
]
</script>

<template>
  <main class="about-container">
    <blockquote>
        <p>這鬼東西複製自我的 GitHub Profile Readme，之後會改掉</p>
    </blockquote>
    <h1>"Ciallo～ (∠・ω < )⌒★ <br>這裡是 Niugnep 👋"</h1>
    <p>
      一個台灣的 14 歲學生。我還是個 Arch Linux 使用者（btw）、一位開源愛好者，以及一個史山製造機。<strong>很高興認識你</strong>。
    </p>

    <section>
      <h2>📚 技術棧</h2>
      <h3>🌐 網頁開發</h3>
      <div class="badge-row">
        <img v-for="b in badges.web" :key="b.name" :src="b.src" :alt="b.name" />
      </div>

      <h3>⚒️ 開發環境</h3>
      <div class="badge-row">
        <img v-for="b in badges.env" :key="b.name" :src="b.src" :alt="b.name" />
      </div>

      <h3>💻 其他</h3>
      <div class="badge-row">
        <img v-for="b in badges.other" :key="b.name" :src="b.src" :alt="b.name" />
      </div>
    </section>

    <section>
      <h2>🏆 成就</h2>
      <ul>
        <li v-for="item in achievements" :key="item">{{ item }}</li>
      </ul>
    </section>

    <section>
      <h2>🌐 網站</h2>
      <ul>
        <li v-for="site in sites" :key="site.url">
          <strong><a :href="site.url" target="_blank">{{ site.name }}</a></strong>：{{ site.desc }}
        </li>
      </ul>
    </section>

    <section>
      <h2>🔭 感興趣的東西</h2>
      <p><del>我希望我不要成為無聊的大人，所以沒有如此無聊的條目</del><br>好啦，我還是想列一些感興趣的東西：</p>
      <ul>
        <li>Avalonia UI</li>
        <li>Kotlin &amp; Android</li>
        <li>Python FastAPI</li>
      </ul>
    </section>

    <section>
      <h2>☎️ 聯絡</h2>
      <ul>
        <li>✉️ Email - penguin at niugnep dot idv dot tw</li>
        <li>🔢 Matrix - @niugnep65535:matrix.org</li>
        <li>⛰️ Codeberg - <a href="https://codeberg.org/niugnep87" target="_blank">@niugnep87</a></li>
        <li>🔑 GnuPG (OpenPGP) - <a href="https://keys.openpgp.org/search?q=338AE72F23DE1D38C89CF1DF608702642EC61B5C" target="_blank">338A E72F 23DE 1D38 C89C F1DF 6087 0264 2EC6 1B5C</a></li>
      </ul>
    </section>

    <hr />

    <details>
      <summary>🥚</summary>
      <p>你說我用 Niri 或 Hyprland 會變男娘嗎？</p>
    </details>
  </main>
</template>

<style scoped>
.badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.caution-box {
  border-left: 4px solid #f38ba8;
  padding: 0.75rem 1rem;
  background: rgba(243, 139, 168, 0.1);
  border-radius: 6px;
}
</style>