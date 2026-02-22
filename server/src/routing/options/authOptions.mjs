import requestBody from '#routing/options/requestBodies/user.mjs';

const postRequestOptions = {
    schema: {
        body: requestBody,
        response: {
            200: {
                type: 'object',
                properties: {
                    jwt: {
                        type: 'string'
                    },
                    user: {
                        type: 'object',
                        properties: {
                            userId: {
                                type: 'string',
                                format: 'uuid'
                            },
                            username: {
                                type: 'string',
                                minLength: 4,
                                maxLength: 16,
                                pattern: '^[a-zA-Z0-9._-]+$'
                            },
                            isAdmin: {
                                type: 'boolean'
                            }
                        },
                        required: ['userId', 'username', 'isAdmin'],
                        additionalProperties: false
                    }
                },
                required: ['jwt', 'user'],
                additionalProperties: false
            }
        }
    }
};

export { postRequestOptions };
