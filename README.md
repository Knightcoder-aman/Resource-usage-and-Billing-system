Resource Usage and Billing System

1. Data Structures Used

Resource Object
The main data structure is the Resource class.
Each resource stores: id, name, capacity, prices for hours, and active user list.

Active Usage Structure
When a user starts using a resource, it is saved in an array called activeUsages.
It stores the user id and start time.

Arrays
Used for storing resources and active users.
Arrays are used because they are simple to manage and easy to loop through.

2. Overview of Logic

Step 1: Resource Creation
Resources like meeting rooms or gym equipment are created using the Resource model with fixed capacity and pricing rules.

Step 2: Start Usage
When a user wants to start:
- Check if the resource id is valid.
- Check if there is enough capacity.
- Check if the user is already using it.
- If everything is okay, save the start time.

Step 3: Stop Usage
When a user stops:
- Find the user in the active list.
- Calculate how long they used it.
- Round the time to the next full hour.
- Calculate the total bill.
- Remove the user to free up space.

Step 4: Billing Rules
- First hour has a fixed cost.
- Additional hours have a different cost.
- Even if a user uses it for 10 minutes extra, it counts as a full hour.
Example: 1 hour 20 minutes counts as 2 hours.

3. How to Run and Test

Open the terminal in the project folder.
Run this command: node server.js

Testing the API:
Use Postman to test these routes:

List resources:
GET http://localhost:3000/resources

Start usage:
POST http://localhost:3000/start
(Send resourceId and userId in JSON)

Stop usage:
POST http://localhost:3000/stop
(Send resourceId and userId in JSON)

4. Technical Details

- Built with Node.js.
- Only uses built-in modules, no external libraries.
- Data is stored in memory using arrays.
- No database is required for this version.
