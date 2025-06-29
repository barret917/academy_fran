import { Sequelize } from "sequelize";

const getRequiredEnvVar = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Environment variable ${name} is required but not set`);
  }
  return value;
};

console.log(getRequiredEnvVar("DB_NAME"));
console.log(getRequiredEnvVar("DB_USER"));
console.log(getRequiredEnvVar("DB_PASSWORD"));
console.log(getRequiredEnvVar("DB_HOST"));

const sequelize = new Sequelize({
  database: getRequiredEnvVar("DB_NAME"),
  username: getRequiredEnvVar("DB_USER"),
  password: getRequiredEnvVar("DB_PASSWORD"),
  host: getRequiredEnvVar("DB_HOST"),
  dialect: "postgres"
});

export { sequelize };
