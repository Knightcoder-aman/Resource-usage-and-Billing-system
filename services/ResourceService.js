const resources = require("../data/resources");
const calculateBill = require("../utils/billing");

class ResourceService {

    // returns all resources
    getAllResources() {
        return resources;
    }

    // find resource by id
    getResourceById(id) {
        return resources.find((resource) => resource.id === id);
    }

    // start usage for a user on a resource
    startUsage(resourceId, userId) {

        const resource = this.getResourceById(resourceId);

        if (!resource) {
            return { success: false, message: "Resource not found" };
        }

        // check if resource is full
        if (resource.activeUsages.length >= resource.capacity) {
            return {
                success: false,
                message: `Resource is full. Max capacity is ${resource.capacity}.`,
            };
        }

        // check if user already has an active session on this resource
        const alreadyUsing = resource.activeUsages.find(
            (usage) => usage.userId === userId
        );

        if (alreadyUsing) {
            return {
                success: false,
                message: `User ${userId} already has an active session here.`,
            };
        }

        // add user and record start time
        resource.activeUsages.push({
            userId,
            startTime: new Date(),
        });

        return {
            success: true,
            message: `Usage started for user ${userId} on "${resource.name}"`,
            data: {
                resourceId: resource.id,
                resourceName: resource.name,
                userId,
                startTime: new Date().toISOString(),
                availableSlots: resource.capacity - resource.activeUsages.length,
            },
        };
    }

    // stop usage, calculate bill, free the slot
    stopUsage(resourceId, userId) {

        const resource = this.getResourceById(resourceId);

        if (!resource) {
            return { success: false, message: "Resource not found" };
        }

        // find the user's active usage
        const usageIndex = resource.activeUsages.findIndex(
            (usage) => usage.userId === userId
        );

        if (usageIndex === -1) {
            return {
                success: false,
                message: `No active session found for user ${userId}.`,
            };
        }

        const usage = resource.activeUsages[usageIndex];
        const endTime = new Date();

        // calculate duration and round up to next full hour
        const durationMs = endTime - usage.startTime;
        const durationMinutes = durationMs / (1000 * 60);
        const totalHours = Math.ceil(durationMinutes / 60);

        // calculate bill
        const totalBill = calculateBill(
            totalHours,
            resource.firstHourPrice,
            resource.additionalHourPrice
        );

        // remove user from active usages
        resource.activeUsages.splice(usageIndex, 1);

        return {
            success: true,
            message: "Usage stopped. Bill generated.",
            billDetails: {
                userId,
                resourceId: resource.id,
                resourceName: resource.name,
                startTime: usage.startTime.toISOString(),
                endTime: endTime.toISOString(),
                durationMinutes: parseFloat(durationMinutes.toFixed(2)),
                roundedHours: totalHours,
                firstHourPrice: resource.firstHourPrice,
                additionalHourPrice: resource.additionalHourPrice,
                totalBill: `Rs ${totalBill}`,
            },
        };
    }
}

module.exports = new ResourceService();