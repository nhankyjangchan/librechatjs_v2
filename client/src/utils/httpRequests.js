import config from '@/config.json' with { type: 'json' };
import utils from '@/utils/utilityHandlers';

async function sendPostRequest(url, body, requestHeaders = {}) {
    return await fetch(`${config.url + url}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json;charset=utf-8',
            ...(utils.doOptionsExist(requestHeaders) && requestHeaders)
        },
        body: JSON.stringify(body)
    });
}

async function sendGetRequest(url, options = {}) {
    return await fetch(`${config.url + url}`, {
        method: 'GET',
        ...(utils.doOptionsExist(options) && options)
    });
}

async function sendDeleteRequest(url, options = {}) {
    return await fetch(`${config.url + url}`, {
        method: 'DELETE',
        ...(utils.doOptionsExist(options) && options)
    });
}

export default { sendGetRequest, sendPostRequest, sendDeleteRequest };
