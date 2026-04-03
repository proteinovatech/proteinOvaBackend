import {
    signup,loginUsers,getUsersList
} from '../controllers/auth.controller.js'
import express from 'express'
const router = express.Router();

router.post("/signup", signup);
router.post("/login", loginUsers);
router.get("/getUsersList",getUsersList)






export default router;