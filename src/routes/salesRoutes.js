import express from "express"
import { addNewSales, deleteRecord, editSalesRecord, getSalesRecord } from "../controllers/salesController.js";

const router = express.Router()

//add new sales route
router.post("/add", addNewSales)

//get sales record
router.get("/", getSalesRecord)
export default router;

//edit record
router.put("/edit/:id", editSalesRecord)

// delete sales record
router.delete("/:id", deleteRecord)