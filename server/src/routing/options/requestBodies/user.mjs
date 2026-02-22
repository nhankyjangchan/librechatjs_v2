const requestBody = {
    type: 'object',
    properties: {
        username: {
            type: 'string',
            minLength: 4,
            maxLength: 16,
            pattern: '^[a-zA-Z0-9._-]+$'
        },
        password: {
            type: 'string',
            minLength: 8,
            maxLength: 16,
            pattern: '^[a-zA-Z0-9_!@#$%&?*+=.,:()-]+$'
        }
    },
    required: ['username', 'password'],
    additionalProperties: false
};

export default requestBody;
