export const isConfigured=(...keys:string[])=>keys.every(k=>Boolean(process.env[k]));
