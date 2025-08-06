<template>
  <div
      ref="containerRef"
      class="d-inline-block position-relative overflow-hidden"
      :class="containerClasses"
  >
    <div ref="contentRef">
      <slot />
    </div>
  </div>
</template>


<script>
export default {
  name: 'RoundedBlock',
  props: {
    // Закругленная сторона — right или left
    side: {
      type: String,
      default: 'left',
      validator: v => ['left', 'right'].includes(v)
    },
  },
  data() {
    return {
      containerSize: {
        width: 0,
        height: 0
      },
      resizeObserver: null
    }
  },
  computed: {
    containerClasses() {
      // Сборка необходимых Bootstrap классов для визуального оформления
      const basic = [];
      // Только одну сторону скругляем (Bootstrap 5)
      if (this.side === 'left') {
        basic.push('rounded-start-4'); // закруглить только слева
      } else if (this.side === 'right') {
        basic.push('rounded-end-4'); // закруглить только справа
      }
      return basic;
    }
  },
  mounted() {
    this.initResizeObserver();
    this.updateSize();
  },
  beforeUnmount() {
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this.pollInterval) clearInterval(this.pollInterval);
  },
  methods: {
    initResizeObserver() {
      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => {
          this.updateSize();
        });
        // <<< ВАЖНО: наблюдать contentRef (слот), а не только контейнер
        if (this.$refs.contentRef) {
          this.resizeObserver.observe(this.$refs.contentRef);
        } else if (this.$refs.containerRef) {
          this.resizeObserver.observe(this.$refs.containerRef);
        }
      } else {
        this.startPolling();
      }
    },
    startPolling() {
      this.pollInterval = setInterval(this.updateSize, 100);
    },
    updateSize() {
      if (this.$refs.containerRef) {
        const rect = this.$refs.containerRef.getBoundingClientRect();
        const newSize = {
          width: Math.round(rect.width),
          height: Math.round(rect.height)
        };
        if (
            newSize.width !== this.containerSize.width ||
            newSize.height !== this.containerSize.height
        ) {
          const oldSize = { ...this.containerSize };
          this.containerSize = newSize;
          this.$emit('resize', {
            newSize,
            oldSize,
            delta: {
              width: newSize.width - oldSize.width,
              height: newSize.height - oldSize.height
            }
          });
        }
      }
    },
    getSize() {
      return { ...this.containerSize };
    }
  }
}
</script>
