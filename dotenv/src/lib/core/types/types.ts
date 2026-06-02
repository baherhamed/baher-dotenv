import { ENV_TYPE } from "../constants/index.js";

export type EnvType = typeof ENV_TYPE[keyof typeof ENV_TYPE];

export type EnvVariable =
  | {
    type: typeof ENV_TYPE.String;
    value: string;
  }
  | {
    type: typeof ENV_TYPE.Number;
    value: number;
  }
  | {
    type: typeof ENV_TYPE.Boolean;
    value: boolean;
  };

export type EnvConfig = Record<string, EnvVariable>;