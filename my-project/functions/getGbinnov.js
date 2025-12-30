'use strict';

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand, ScanCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: 'us-east-1' });
const ddb = DynamoDBDocumentClient.from(client);

module.exports.handler = async (event) => {
    const type = event.pathParameters ? event.pathParameters.type : null;

    if (type === 'all') {
        const params = {
            TableName: 'gbinnov-customerTable-dev'
        };
        try {
            const data = await ddb.send(new ScanCommand(params));
            return {
                statusCode: 200,
                body: JSON.stringify(data.Items)
            };
        } catch (err) {
            return {
                statusCode: 500,
                body: JSON.stringify({ message: err.message })
            };
        }
    } else if (type) {
        const params = {
            TableName: "gbinnov-customerTable-dev",
            Key: {
                "primary_key": type // Changed from UserId
            },
        };
        try {
            const data = await ddb.send(new GetCommand(params));
            if (data.Item) {
                return {
                    statusCode: 200,
                    body: JSON.stringify(data.Item),
                };
            } else {
                return {
                    statusCode: 404,
                    body: JSON.stringify({ message: 'Item not found' }),
                };
            }
        } catch (err) {
            return {
                statusCode: 500,
                body: JSON.stringify({ message: err.message }),
            };
        }
    } else {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: 'Invalid request' }),
        };
    }
};