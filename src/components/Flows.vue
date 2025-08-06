<template>
  <svg
      :width="width"
      :height="svgHeight"
      :viewBox="`0 0 ${width} ${svgHeight}`"
      id="flows"
  >
    <defs>
      <linearGradient id="money" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#61dafb"/>
        <stop offset="100%" stop-color="#4caf50"/>
      </linearGradient>
    </defs>
    <g>
      <Flow
          v-for="(flow, idx) in flows"
          :key="idx"
          fill="url(#money)"
          :kernel="flow"
      />
    </g>
  </svg>
</template>

<script>
import FlowSVG from "./FlowSVG.vue";
import {FlowKernel} from "../models/flow.js";

export default {
  name: 'Flows',
  components: {Flow: FlowSVG},
  props: {
    values: {
      type: Array,
      default: () => [140, 80, 30, 30]
    },
    width: {
      type: Number,
      default: 400
    },
    height: {
      type: Number,
      default: 40
    },
    shift: {
      type: Number,
      default: 12
    }
  },
  computed: {
    flows() {
      return this.values.map((value, index) => new FlowKernel(
          `flow-${index+1}`, this.width, value, this.shifts[index], { x: 0, y: this.heights[index] }
      ))
    },
    svgHeight() {
      // Задаем высоту SVG из расчета количества потоков
      const sumOfAbsShifts = Math.abs(this.shifts[0]) + Math.abs(this.shifts[this.shifts.length - 1])
      let height = this.values.reduce((a, b) => a + b, 0) + sumOfAbsShifts
      console.log(height)
      console.log(sumOfAbsShifts)
      return height
    },
    shifts() {
      let array = this.generateSymmetricArray(0, 2, this.values.length, 'right', -2)
      console.log(array)
      return array.map(multiplier => multiplier * this.shift);
    },
    heights() {
      let h0 = 0;
      return this.values.map((item, _) => {
        const currentH0 = h0;
        h0 = h0 + item + 2 * this.shift;
        return currentH0;
      })
    }
  },
  methods: {
    // Симметричное распределение сдвигов
    generateSymmetricArray(center = 0, step = 2, length = 6, dropSide = 'right', shift = 0) {
      if (length < 1) throw new Error("Длина должна быть положительной");
      let len = length % 2 === 0 ? length : length + 1; // Используем нечетную длину для симметрии
      const half = Math.floor(len / 2);
      const pos = Array.from({length: half}, (_, i) => step * (i + 1));
      const neg = Array.from({length: half}, (_, i) => -step * (i + 1));
      let arr = [...pos.reverse(), center, ...neg];
      if (length % 2 === 0) {
        if (dropSide === 'right') {
          arr.pop();
        } else if (dropSide === 'left') {
          arr.shift();
        } else {
          throw new Error("dropSide должен быть 'left' или 'right'");
        }
      }
      return arr.map(x => x + shift);
    },
  }
}
</script>

<style scoped>
svg {
  display: block;
  margin: 0 auto;
}
</style>
