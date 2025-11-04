const { BaseEntity, Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } = require('typeorm');

class Notes extends BaseEntity {
  toDict(){
    return {
      id: this.id, 
      title: this.title, 
      content: this.content, 
      is_archived: this.is_archived, 
      created_at: this.created_at
      };
  }
}
Entity('notes')(Notes);
PrimaryGeneratedColumn({ type: 'integer', name: 'id' })(Notes.prototype, 'id');
  
Column({ type: 'text', name: 'title', nullable: true })(Notes.prototype, 'title');
Column({ type: 'text', name: 'content', nullable: true })(Notes.prototype, 'content');
Column({ type: 'integer', name: 'is_archived', nullable: true })(Notes.prototype, 'is_archived');
Column({ type: 'datetime', name: 'created_at', nullable: true })(Notes.prototype, 'created_at');




module.exports = { Notes };