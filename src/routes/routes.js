const { Router } = require('express');
const { validateBody, validateQuery } = require('../middleware/validation');
const router = Router();
const { NotesService } = require('../services/services');

const {
  GetNotesIdSchema,
  PutNotesIdSchema,
  DeleteNotesIdSchema,
  PostNotesSchema,
} = require('../schemas/schemas');
const notesService = new NotesService();


/**
 * @swagger
 * tags:
 *   name: Notes
 *   description: Notes APIs
 */





/**
 * @swagger
 * /notes/id/:
 *   get:
 *     summary: Get notes by unique parameter
 *     tags: [Notes]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: notes found
 *       404:
 *         description: notes not found
 */
router.get('/notes/id/', validateQuery(GetNotesIdSchema), async (req, res, next) => {
  try {
    res.json(await notesService.getNotesById(parseInt(req.query.id)));
  } catch (err) {
    next(err);
  }
});




/**
 * @swagger
 * /notes/id/:
 *   put:
 *     summary: Update notes
 *     tags: [Notes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PutNotesRequest'
 *     responses:
 *       200:
 *         description: notes updated
 */
router.put('/notes/id/', validateBody(PutNotesIdSchema), async (req, res, next) => {
  try {
    res.json(await notesService.updateNotes(req.body));
  } catch (err) {
    next(err);
  }
});



/**
 * @swagger
 * /notes/id/:
 *   delete:
 *     summary: Delete notes by ID
 *     tags: [Notes]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Notes deleted
 */
router.delete('/notes/id/', validateQuery(DeleteNotesIdSchema), async (req, res, next) => {
  try {
    res.json(await notesService.deleteNotes(parseInt(req.query.id)));
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /notes/:
 *   get:
 *     summary: Get all notes
 *     tags: [Notes]
 *     responses:
 *       200:
 *         description: List of all notes
 */
router.get('/notes/', async (req, res, next) => {
  try {
    res.json(await notesService.getNotes());
  } catch (err) {
    next(err);
  }
});




/**
 * @swagger
 * /notes/:
 *   post:
 *     summary: Create a new notes
 *     tags: [Notes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PostNotesRequest'
 *     responses:
 *       200:
 *         description: Notes created
 */
router.post('/notes/', validateBody(PostNotesSchema), async (req, res, next) => {
  try {
    res.json(await notesService.createNotes(req.body));
  } catch (err) {
    next(err);
  }
});


module.exports = router;