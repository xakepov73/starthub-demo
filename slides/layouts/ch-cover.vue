<template>
  <div class="ch-slide ch-cover">
    <div class="ch-cover__grid" aria-hidden="true" />
    <div class="ch-cover__glow ch-cover__glow--a" aria-hidden="true" />
    <div class="ch-cover__glow ch-cover__glow--b" aria-hidden="true" />

    <div class="ch-network" aria-hidden="true">
      <div class="ch-network__orbit ch-network__orbit--1" />
      <div class="ch-network__orbit ch-network__orbit--2" />
      <div class="ch-network__orbit ch-network__orbit--3" />

      <svg class="ch-network__lines" viewBox="0 0 340 380" fill="none">
        <defs>
          <linearGradient id="ch-network-line" x1="170" y1="190" x2="320" y2="320" gradientUnits="userSpaceOnUse">
            <stop stop-color="#20DDB8" stop-opacity=".35" />
            <stop offset="1" stop-color="#FFFFFF" stop-opacity=".08" />
          </linearGradient>
        </defs>
        <path d="M146 151C132 130 115 105 88 76" stroke="url(#ch-network-line)" stroke-width="1.2" />
        <path d="M204 159C225 143 246 123 275 109" stroke="url(#ch-network-line)" stroke-width="1.2" />
        <path d="M146 224C126 245 104 266 64 290" stroke="url(#ch-network-line)" stroke-width="1.2" />
        <path d="M199 226C232 250 264 298 294 334" stroke="url(#ch-network-line)" stroke-width="1.2" />
      </svg>

      <div class="ch-network__core">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2.7 19 5.7v6.1c0 4.4-2.8 7.6-7 9.2-4.2-1.6-7-4.8-7-9.2V5.7l7-3Z" />
          <path d="m8.8 11.8 2.2 2.2 4.2-4.6" />
        </svg>
        <span>Доверие</span>
      </div>

      <div class="ch-network__node ch-network__node--1"><i />Предприниматели</div>
      <div class="ch-network__node ch-network__node--2"><i />Инвесторы</div>
      <div class="ch-network__node ch-network__node--3"><i />Специалисты</div>
      <div class="ch-network__node ch-network__node--4"><i />Банк</div>
    </div>

    <slot />
  </div>
</template>
