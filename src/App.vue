<template>
  <header>
    <img src="/android-chrome-512x512.png" alt="Niugnep 的烘培雞" class="avatar" />
    <div id="hi"> <!-- 我想不到了 -->
      <h1>Niugnep 的烘培雞</h1>
      <p>這玩意放在子網域好像怪怪的，隨便啦</p>
      <a href="#/about">我是誰？</a>
    </div>
  </header>

  <!-- 網址切換時，對應的 HomeView 或 AboutView 就會自動出現在這裡 -->
  <RouterView />

  <footer>
    <p>© 2026 ~ forever Niugnep Hsueh.</p>
  </footer>
</template>