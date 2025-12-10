import {Module} from '@nestjs/common';
import {ClientsService} from './clients.service';
import {ClientsController} from './clients.controller';
import {MongooseModule} from "@nestjs/mongoose";
import {Clients, ClientSchema} from "./clients.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Clients.name,
        schema: ClientSchema,
      }
    ])
  ],
  controllers: [ClientsController],
  providers: [ClientsService],
})
export class ClientsModule {
}
