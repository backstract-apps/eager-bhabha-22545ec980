const {
  AppDataSource
} = require('../database/database');
const {
  Notes
} = require('../models/models');




class NotesService {
  constructor() {
    this.notesRepository = AppDataSource.getRepository(Notes);
  }


  async getNotesById(id) {


    const notes_res = await this.notesRepository.findOne({
      where: {
        id: id
      }
    });

    const notes_one = notes_res.toDict();

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "notes_one": notes_one
      }
    }
    return res;


  }


  async updateNotes(notesData) {


    const {
      id,
      ...updateData
    } = notesData

    const notes_res = await this.notesRepository.findOne({
      where: {
        id: id
      }
    });

    if (!notes_res) {
      return {
        status: 404,
        message: 'Required Notes not found',
        data: {},
      };
    }

    if (updateData.id !== undefined) notes_res.id = updateData.id;
    if (updateData.title !== undefined) notes_res.title = updateData.title;
    if (updateData.content !== undefined) notes_res.content = updateData.content;
    if (updateData.created_at !== undefined) notes_res.created_at = updateData.created_at;
    if (updateData.is_archived !== undefined) notes_res.is_archived = updateData.is_archived;

    const updatednotes = await this.notesRepository.save(notes_res);
    const notes_edited_record = updatednotes.toDict();

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "notes_edited_record": notes_edited_record
      }
    }
    return res;


  }


  async deleteNotes(id) {


    const notes_res = await this.notesRepository.findOne({
      where: {
        id: id
      }
    });

    if (!notes_res) {
      return {
        status: 404,
        message: 'Notes not found',
        data: {},
      };
    }

    const notes_deleted = notes_res.toDict();
    await this.notesRepository.remove(notes_res);

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "notes_deleted": notes_deleted
      }
    }
    return res;


  }
  async getNotes() {


    const notes_res = await this.notesRepository.find();
    const notes_all = notes_res.map(notes_res => notes_res.toDict());

    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "notes_all": notes_all
      }
    }
    return res;


  }


  async createNotes(notesData) {


    const recordToBeAdded = this.notesRepository.create({
      title: notesData.title || '',
      content: notesData.content || '',
      created_at: notesData.created_at || '',
      is_archived: notesData.is_archived || ''
    });

    const newNotes = await this.notesRepository.save(recordToBeAdded);
    const notes_inserted_record = newNotes.toDict();


    const res = {
      "status": 200,
      "message": "This is the default message.",
      "data": {
        "notes_inserted_record": notes_inserted_record
      }
    }
    return res;


  }


}
module.exports = {
  NotesService
};