import express from 'express';
import GastoController from '../controllers/gasto.controller.js';

const controller = new GastoController();

const router = express.Router();

router.get('/',        controller.getAll  );
router.get('/:gid',    controller.getById );
router.post('/',       controller.create  );
router.put('/:gid',    controller.update  );
router.delete('/:gid', controller.delete  );


export default router;