import config from './config'

const Redis = require('ioredis')

export const redis = new Redis({
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  password: config.REDIS_PASSWORD,
  //tls: {}
})
