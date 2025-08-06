<script>
import Flows from "./components/Flows.vue";
import RoundedBlock from "./components/RoundedBlock.vue";
import flows from "./components/Flows.vue";
import FlowSVG from "./components/FlowSVG.vue";

export default {
  components: {FlowSVG, Flows, RoundedBlock},
  data() {
    return {
      inputText: 'Это текст по умолчанию',
      containerSize: { width: 0, height: 0 },
      cost: [160000, 10000, 6600],
      flows: [160, 10, 6.6],
      heights: [160, 10, 6.6],
      shift: 12,
    }
  },
  computed: {
    displayText() {
      // Показываем введенный текст или сообщение по умолчанию
      return this.inputText.trim() || 'Введите текст выше для отображения здесь...';
    }
  },
  methods: {
    handleResize(sizeInfo, index) {
      console.log('Размер изменился:', sizeInfo);
      this.containerSize = sizeInfo.newSize;

      this.flows[index] = sizeInfo.newSize.height;
      this.heights[index] = sizeInfo.newSize.height;
      console.log(this.flows, this.heights);
    },
  }
}
</script>

<template>
  <div class="d-flex flex-row gap-2">
    <div class="d-flex flex-column" :style="{ gap: this.shift > 0 ? 2*this.shift + 'px' : '0px' }">
      <RoundedBlock
          v-for="(_, idx) in flows"
          :key="idx"
          side="left"
          class="bg-dark text-light d-flex flex-column justify-content-center align-self-center"
          style="padding: 4px;"
          :style="{ 'min-height': flows[idx] + 'px', 'min-width': '100px' }"
          @resize="(event) => handleResize(event, idx)"
      >
          <h6>{{ cost[idx] }}</h6>
<!--          <p>зарплата</p>-->
      </RoundedBlock>
    </div>
    <Flows :values="flows" :shift="shift"/>
    <div
        class="d-flex flex-column"
        :style="{
            gap: this.shift > 0 ? 2*this.shift + 'px' : '0px',
            'margin-top': this.shift > 0 ? 2*this.shift + 'px' : '0px'
          }"
    >
      <RoundedBlock
          class="bg-dark text-light d-flex flex-column justify-content-center align-self-center"
          style="padding: 4px;"
          side="right"
          :style="{ 'min-height': flows.reduce((a, b) => a+b, 0) + 'px', 'min-width': '100px' }"
      >
        <div style="padding: 2px;">
          <p>{{ cost.reduce((a, b) => a+b, 0) }}</p>
        </div>
      </RoundedBlock>
    </div>
  </div>
  <input
      id="textInput"
      v-model="inputText"
      type="text"
      placeholder="Напишите что-нибудь..."
      style="padding: 8px; border: 1px solid #ccc; border-radius: 4px; width: 300px;"
  />
</template>

<style scoped>
</style>
