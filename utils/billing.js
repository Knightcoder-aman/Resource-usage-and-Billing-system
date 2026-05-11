// calculates total bill based on hours used
function calculateBill(totalHours, firstHourPrice, additionalHourPrice) {
    let totalBill = 0;

    if (totalHours <= 1) {
        // only first hour used
        totalBill = firstHourPrice;
    } else {
        // first hour + extra hours
        totalBill = firstHourPrice + (totalHours - 1) * additionalHourPrice;
    }

    return totalBill;
}

module.exports = calculateBill;