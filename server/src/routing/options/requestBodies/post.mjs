const requestBody = {
    type: 'object',
    properties: {
        title: {
            type: 'string',
            minLength: 4,
            maxLength: 48,
            pattern: '^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]+'
        },
        body: {
            type: 'string',
            minLength: 16,
            maxLength: 256,
            pattern: '^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]+'
        }
    },
    required: ['title', 'body'],
    additionalProperties: false
};

export default requestBody;
