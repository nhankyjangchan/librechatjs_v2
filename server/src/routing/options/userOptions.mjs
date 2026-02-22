import requireAuth from '#routing/options/preValidators/requireAuth.mjs';
import requestBody from '#routing/options/requestBodies/user.mjs';
import requestHeaders from '#routing/options/requestHeaders/auth.mjs';

const postRequestOptions = {
    schema: {
        body: requestBody,
        response: {
            201: {
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        pattern: '^[a-zA-Z\\s_!@#$%&?*+=.-]+$'
                    }
                },
                required: ['message'],
                additionalProperties: false
            }
        }
    }
};

const deleteRequestOptions = {
    schema: {
        headers: requestHeaders,
        params: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    format: 'uuid',
                    pattern:
                        '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
                }
            },
            required: ['id'],
            additionalProperties: false
        },
        response: {
            204: {
                type: 'null'
            }
        }
    },
    preValidation: requireAuth
};

export { postRequestOptions, deleteRequestOptions };
