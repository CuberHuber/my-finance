<script>
import Flows from "./components/Flows.vue";
import RoundedBlock from "./components/RoundedBlock.vue";

export default {
  components: {Flows, RoundedBlock},
  data() {
    return {
      inputText: 'Это текст по умолчанию',
      containerSize: { width: 0, height: 0 }
    }
  },
  computed: {
    displayText() {
      // Показываем введенный текст или сообщение по умолчанию
      return this.inputText.trim() || 'Введите текст выше для отображения здесь...';
    }
  },
  methods: {
    handleResize(sizeInfo) {
      console.log('Размер изменился:', sizeInfo);
      this.containerSize = sizeInfo.newSize;

      // Можно добавить дополнительную логику при изменении размера
      if (sizeInfo.delta.height > 0) {
        console.log('Блок стал выше на', sizeInfo.delta.height, 'пикселей');
      }
    }
  }
}
</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
<!--  <HelloWorld msg="Vite + Vue" />-->
  <Flows />

  <input
      id="textInput"
      v-model="inputText"
      type="text"
      placeholder="Напишите что-нибудь..."
      style="padding: 8px; border: 1px solid #ccc; border-radius: 4px; width: 300px;"
  />
  <RoundedBlock
      side="right"
      class="bg-warning border border-dark text-dark"
      @resize="handleResize"
  >
    <div style="padding: 20px;">
      <h4>H4</h4>
      <p>Cn</p>
      <p>{{ displayText }}</p>
      <small style="color: #666;">
        Символов: {{ inputText.length }}
      </small>
    </div>
  </RoundedBlock>
  <div style="margin-top: 20px; padding: 10px; background: #f8f9fa; border-radius: 4px;">
    <strong>Размер блока:</strong>
    {{ containerSize.width }}px × {{ containerSize.height }}px
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
