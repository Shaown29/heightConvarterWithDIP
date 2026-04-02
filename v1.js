// Bad: everything in one class
class HeightConverter {
    convertToCm(meter) {
        return meter * 100;
    }

    convertToInch(meter) {
        return meter * 39.37;
    }
}

// High-level directly depends on this class
class App {
    constructor() {
        this.converter = new HeightConverter(); // ❌ tightly coupled
    }

    run() {
        let meter = 2;
        console.log("CM:", this.converter.convertToCm(meter));
        console.log("Inch:", this.converter.convertToInch(meter));
    }
}

new App().run();