const requestHeaders = {
    type: 'object',
    properties: {
        authorization: {
            type: 'string',
            minLength: 1
        }
    },
    required: ['authorization']
};

export default requestHeaders;
