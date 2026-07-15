export const configuration = () => ({
  port: parseInt(process.env.PORT || '4000', 10),
  database: {
    url: process.env.DATABASE_URL,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  },
  throttle: {
    limit: parseInt(process.env.THROTTLE_LIMIT || '100', 10),
    ttl: parseInt(process.env.THROTTLE_TTL || '60', 10),
  },
  redis: {
    url: process.env.REDIS_URL,
  },
});
