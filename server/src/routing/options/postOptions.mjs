import requireAuth from '#routing/options/preValidators/requireAuth.mjs';
import requestBody from '#routing/options/requestBodies/post.mjs';
import requestHeaders from '#routing/options/requestHeaders/auth.mjs';

const getRequestOptions = {
    schema: {
        params: {
            type: 'object',
            properties: {
                offset: {
                    type: 'string',
                    minLength: 1,
                    maxLength: 4,
                    pattern: '^\\d+$'
                }
            },
            required: ['offset'],
            additionalProperties: false
        },
        response: {
            200: {
                type: 'object',
                properties: {
                    posts: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                id: {
                                    type: 'string',
                                    format: 'uuid'
                                },
                                title: {
                                    type: 'string',
                                    minLength: 4,
                                    maxLength: 48,
                                    pattern:
                                        '^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]+'
                                },
                                body: {
                                    type: 'string',
                                    minLength: 16,
                                    maxLength: 256,
                                    pattern:
                                        '^[a-zA-Z\\s\\t\\r\\n_!@#$%&?*+=/~.,:()-]+'
                                },
                                owner: {
                                    type: 'string',
                                    minLength: 4,
                                    maxLength: 16,
                                    pattern: '^[a-zA-Z0-9._-]+$'
                                },
                                ownerId: {
                                    type: 'string',
                                    format: 'uuid',
                                    pattern:
                                        '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
                                },
                                createdAt: {
                                    type: 'string',
                                    format: 'date-time'
                                }
                            },
                            required: [
                                'id',
                                'title',
                                'body',
                                'owner',
                                'ownerId',
                                'createdAt'
                            ],
                            additionalProperties: false
                        },
                        maxItems: 16,
                        additionalItems: false
                    }
                },
                required: ['posts'],
                additionalProperties: false
            }
        }
    }
};

const postRequestOptions = {
    schema: {
        headers: requestHeaders,
        body: requestBody,
        response: {
            201: {
                type: 'object',
                properties: {
                    id: {
                        type: 'string',
                        format: 'uuid',
                        pattern:
                            '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
                    },
                    message: {
                        type: 'string',
                        pattern: '^[a-zA-Z\\s_!@#$%&?*+=.-]+$'
                    }
                },
                required: ['id', 'message'],
                additionalProperties: false
            }
        }
    },
    preValidation: requireAuth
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

export { getRequestOptions, postRequestOptions, deleteRequestOptions };
