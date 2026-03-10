import { IConfigService } from './config.interface'
import dotenv from 'dotenv'

export class ConfigService implements IConfigService {
  constructor() {
    const result = dotenv.config()

    if (result.error) {
      throw new Error('.env file not found')
    }
  }
  get(key: string, defaultValue?: string): string {
    const value = process.env[key]
    if (!value && defaultValue === undefined) {
      throw new Error(`Config key ${key} not found`)
    }
    return value ?? defaultValue!
  }
}
