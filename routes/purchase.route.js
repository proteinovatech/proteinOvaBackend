import express from 'express'
import {addPurchase,getPurchase,updatePurchase,deletePurchase} from '../controllers/purchase.controller.js'

const router=express.Router()
router.post("/purchase",addPurchase)
router.get("/purchase",getPurchase)
router.put("/purchase/:id",updatePurchase)
router.delete("/purchase/:id",deletePurchase)

export default router;