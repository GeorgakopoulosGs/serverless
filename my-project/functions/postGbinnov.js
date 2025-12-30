'use strict';

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: 'us-east-1' });
const ddb = DynamoDBDocumentClient.from(client);

module.exports.handler = async (event) => {
    try {
        const params = {
            TableName: "gbinnov-customerTable-dev",
            Item: {
                "primary_key": event.userId,
                "age": event.age,
                "height": event.height,
                "income": event.income
            },
        };

        await ddb.send(new PutCommand(params));

        return { message: 'Success' };
    } catch (err) {
        console.error("DynamoDB Put Error:", err);
        throw new Error("Failed to create item: " + err.message);
    }
};