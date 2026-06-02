import type { EnvConfig } from '../types/index.js';

export function baherEnvConfig<const T extends EnvConfig>(config: T): T {
    return config;
}