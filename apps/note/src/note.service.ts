import { Injectable } from '@nestjs/common';

@Injectable()
export class NoteService {
  getNotes(): string {
    return 'All Notes';
  }
}
