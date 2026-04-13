import db from "../../db.js";

// Add New Sales Records
export const addNewSales = async(req,res)=>{
  const {item, quantity, price} = req.body;
try {
    const addItem = db.prepare(`INSERT INTO sales_record(item, quantity,price) VALUES (?,?,?)`)
  const result = addItem.run(item, quantity, price)
  if(!result){
    return res.status(400).json({message:"error occured while trying to add new sales"})
  }
  res.status(201).json({message:"Record created successfully", result})
} catch (error) {
  console.log(error.message)
}
}

//get all sales record
export const getSalesRecord = async(req,res)=>{
  try {
      const getSales = db.prepare(`SELECT * FROM sales_record`)
  const result = getSales.all()
  res.status(200).json({message:"data fecthed successfully",data: result})
  } catch (error) {
    console.log(error.message)
    res.status(500).json({ message: "Error fetching data", error: error.message });
  }
}

//edit one record
export const editSalesRecord = async(req,res)=>{
  try {
  const {item, quantity, price} = req.body
  const {id} = req.params
  const edit = db.prepare(`UPDATE sales_record SET item=?, quantity=?, price=? WHERE id=?`)
  const result = edit.run(item, quantity, price, id)

  res.status(200).json({message:"sales updatedd", updatedDetails:result})
  } catch (error) {
    console.log(error.message)
    res.status(500).json({message:"Error editing records", error:error.message})
  }

}

// Delete Sales record
export const deleteRecord = (req,res)=>{
  const {id} = req.params
  try {
    const deleteSale = db.prepare("DELETE FROM sales_record WHERE id=?")
    const result = deleteSale.run(id)
    res.status(200).json({message:"sales record deleted successfully"})
  } catch (error) {
    console.log(error.message)
    res.status(500).json({message:"error while trying to delet details"})
  }
}