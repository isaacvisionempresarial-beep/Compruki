export function restoreEnv(name: string, value: string | undefined) {   if (value === undefined) delete process.env[name];   else process.env[name] = value; }
