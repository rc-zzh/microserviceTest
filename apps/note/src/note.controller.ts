import { Controller, Get } from '@nestjs/common';
import { NoteService } from './note.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('note')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}

  @Get('notes')
  getNotes(): string {
    return this.noteService.getNotes();
  }

  @MessagePattern('note-retrieve')
  handleOrderCreated(@Payload() payload: any) {
    console.log(payload);
    return this.noteService.getNotes();
  }
}
