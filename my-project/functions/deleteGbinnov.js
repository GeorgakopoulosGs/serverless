'use strict';

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, DeleteCommand } = require("@aws-sdk/lib-dynamodb"); 

const client = new DynamoDBClient({ region: 'us-east-1' });
const ddb = DynamoDBDocumentClient.from(client);

module.exports.handler = async (event) => {
    const body = JSON.parse(event.body);

    const params = {
        TableName: "gbinnov-customerTable-dev",
        Key: {
            "primary_key": body.primary_key
        },
    };

    try {
        await ddb.send(new DeleteCommand(params));
        
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({})
        };
    } catch (err) {
        console.error("DynamoDB Delete Error:", err);
        return {
            statusCode: 500,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: "Failed to delete item", error: err.message })
        };
    }
};