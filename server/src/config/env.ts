import 'dotenv/config';
export const env = {
  PORT: Number(process.env.PORT || 8080), JWT_SECRET: process.env.JWT_SECRET || 'dev', MONGO_URI: process.env.MONGO_URI || '', CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || '*'
};
