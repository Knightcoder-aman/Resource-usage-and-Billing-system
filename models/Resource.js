// Resource model class
class Resource {
    constructor(id, name, capacity, firstHourPrice, additionalHourPrice) {
        this.id = id;
        this.name = name;
        this.capacity = capacity;
        this.firstHourPrice = firstHourPrice;
        this.additionalHourPrice = additionalHourPrice;
        // stores active user sessions
        this.activeUsages = [];
    }
}

module.exports = Resource;