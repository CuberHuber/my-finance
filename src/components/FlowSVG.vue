<script>
export default {
  name: 'FlowSVG',
  props: {
    kernel: {
      type: Object,
      required: true,
    }
  },
  computed: {
    curvePath() {
      console.log(this.kernel);
      return this.curve(this.kernel.width, this.kernel.height, this.kernel.shift, this.kernel.start.x, this.kernel.start.y, this.kernel.deviation.x, this.kernel.deviation.y)
    }
  },
  methods: {
    curve(width, height, shift, startX = 0, startY = 0, deviationX = .3, deviationY= 0.07) {
      return `
        M ${startX}, ${startY}
        C ${ deviationX * width + startX}, ${deviationY * shift + startY} ${(1-deviationX) * width + startX}, ${(1-deviationY) * shift + startY} ${width + startX} ${shift + startY}
        L ${width + startX} ${height + shift + startY}
        C ${(1-deviationX) * (width + startX)}, ${(1-deviationY) * shift + height + startY} ${ deviationX * width + startX}, ${deviationY * shift + height + startY} ${startX}, ${height + startY}
      `;
    },
  }
}
</script>

<template>
  <path
      :d="curvePath"
  />
</template>

<style scoped>

</style>
