import { ConfigService, IConfigService } from './config'
import express, { Express, Request, Response } from 'express'
import { createServer, Server } from 'http'
import { WebSocketServer } from 'ws'

class WSServer {
  app: Express
  server: Server
  ws: WebSocketServer
  PORT: number
  constructor(private readonly configService: IConfigService) {
    this.app = express()
    this.server = createServer(this.app)
    this.ws = new WebSocketServer({ server: this.server })
    this.PORT = Number(this.configService.get('PORT'))
  }
  init(): void {
    this.ws.on('connection', (ws: WebSocket): void => {
      console.log('Client connected!', ws.url)
      this.ws.on('message', (message) => {
        console.log(`Received: ${message}`)
        // init message methods here
      })

      this.ws.on('close', () => {
        console.log('Client disconnected')
      })
    })

    this.app.get('/', (_req: Request, res: Response): void => {
      res.send('WebSocket server is running 🚀')
    })

    this.server.listen(this.PORT, (): void => {
      console.log(`Server is running on http://localhost:${this.PORT}`)
    })
  }
}
new WSServer(new ConfigService()).init()
