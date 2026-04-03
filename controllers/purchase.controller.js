import pool from '../db/db.js'

export const addPurchase=async(req,res)=>{
     const{supplier_id,product_name,quantity,price,purchase_status,description }=req.body
try{
   if( !supplier_id||!product_name||!quantity||!price || !purchase_status ||!description){
    return res.status(400).json({message:"All fields required :"})
   }

   const purchase=await pool.query(
    `
    INSERT INTO  purchase(supplier_id,product_name,quantity,price,purchase_status,description)
    VALUES($1,$2,$3,$4,$5,$6)
    RETURNING *    
    ` ,
    [supplier_id,product_name,quantity,price,purchase_status,description ]   )

    res.status(201).json({
        message:"Purchase added successfully",
        data:purchase.rows[0]
    })

}
catch(err){
console.error("Add purchase:",err)
return res.status(500).json({error:"Failed to Add purchase"})
}
}




//get purchase

export const getPurchase=async(req,res)=>{
    try{
        const result= await pool.query(
            `
            SELECT 
           p.id,
           
           p.product_name,
           p.quantity,
           p.price,
           p.purchase_status,
           p.description,
           
           s.supplier_company_name,
           s.location
            FROM purchase  p
            JOIN suppliers s ON p.supplier_id=s.id
            ORDER BY p.id ASC
            `
        )

        if(result.rows.length===0){

            return res.status(200).json({message:"No purchase added",data:[]})
        }
       return res.status(200).json({

            message:"Purchase fetched successfully",
            data:result.rows
        })

    }
    catch(err){
console.error("Purchase fetch error:",err)
return res.status(500).json({error:"Failed to fetch purchase"})

    }

}




//update purhcase


export const updatePurchase=async(req,res)=>{
    const{id}=req.params;
 const{supplier_id,product_name,quantity,price,purchase_status,description }=req.body
    try{
const result=await pool.query(`

    UPDATE purchase
    SET
    
supplier_id=$1,
product_name=$2,
quantity=$3,
price=$4,
purchase_status=$5,
description=$6 
WHERE id=$7
RETURNING *
    `,
[supplier_id,product_name,quantity,price,purchase_status,description,id ]);

if(result.rows.length===0){
return res.status(400).json({message:" Purchase not found"})
}
res.json({
    message:"Purchase updated Successfully",
    purchase:result.rows[0]
})

    } 
    catch(err){
        console.error("Update purchase error:",err)
        res.status(500).json({error:"Failed to update purchase"})
    }
}

//purhcase delete


export const deletePurchase=async(req,res)=>{
    const {id}=req.params
    try{
const result=await pool.query(`
    
    DELETE FROM purchase WHERE id=$1
    RETURNING *
    
    `,[id])
    if(result.rows.length===0){
        return res.status(400).json({message:"Purchase not found"})
    }
    res.status(200).json({message:"Purchase deleted successfully"})


    }
    catch(err){
console.error("Delete purchase error",err)
res.status(500).json({error:"Failed to delete purchase"})

    }
}