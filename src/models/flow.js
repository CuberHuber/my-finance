export class FlowKernel {
    constructor(
        id = '',
        width = 100,
        height = 10,
        shift = 0,
        start = { x: 0, y: 0 },
        deviation = { x: 0.3, y: 0.07 },
    ) {
        this.id = id;
        this.width = width;
        this.height = height;
        this.shift = shift;
        this.start = start || { x: 0, y: 0 };
        this.deviation = deviation || { x: 0.3, y: 0.07 };
    }
}
