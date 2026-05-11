const Resource = require("../models/Resource");

// in-memory list of all resources
const resources = [
    new Resource(1, "Meeting Room A", 2, 30, 10),
    new Resource(2, "Gym Machine", 1, 50, 20),
];

module.exports = resources;