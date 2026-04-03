import express from 'express'
import {
    addSupplier,getSupplier
} from '../controllers/supplier.controller.js'

const router=express.Router();
router.post("/addSupplier",addSupplier)
router.get("/getSupplier",getSupplier)

 export default router;