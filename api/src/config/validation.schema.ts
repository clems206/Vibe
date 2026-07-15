import * as Joi from 'joi';

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(4000),
  DATABASE_URL: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().default('1d'),
  THROTTLE_LIMIT: Joi.number().default(100),
  THROTTLE_TTL: Joi.number().default(60),
  REDIS_URL: Joi.string().optional(),
});
