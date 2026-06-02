import type { EnvConfig } from '../types/index.js';

export interface LoadEnvOptions {
    override?: boolean;
}

export function baherLoadEnv(
    config: EnvConfig,
    options: LoadEnvOptions = {}
): void {
    const { override = false } = options;

    for (const [key, variable] of Object.entries(config)) {
        if (!override && process.env[key] !== undefined) {
            continue;
        }

        process.env[key] = String(variable.value);
    }
}