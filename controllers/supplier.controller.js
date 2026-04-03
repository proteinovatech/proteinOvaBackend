import { json } from 'express';
import pool from '../db/db.js'

export const  addSupplier=async(req,res)=>{
const{supplier_company_name,supplier_name,email,phone_number,location}=req.body;

if(!supplier_company_name || !supplier_name || !email || !phone_number || !location){
   return  res.status(400).json({error:"All fields required"})
}

try{
const result= await pool.query(
    `
        INSERT INTO suppliers (
        supplier_company_name,supplier_name,email,phone_number,location )
        VALUES($1,$2,$3,$4,$5)
        RETURNING *   
    `,
    [supplier_company_name,supplier_name,email,phone_number,location]
)
res.status(201).json({
    message:"Supplier Added",
    supplier:result.rows[0],
});
}
catch(err){
    if (err.code === '23505') {
  return res.status(400).json({ error: "Email already exists" });
}
    console.error("Add supplier:",err)
    res.status(500).json({error:"Failed to add supplier"})
}




}

export const getSupplier=async(req,res)=>{

    try{

  const result= await pool.query(
        ` 
        SELECT * FROM suppliers
        `
    )
    if(result.rows.length===0){
        return res.status(200).json({message:"No suppliers added",data:[]})
    }
    return res.status(200).json({
        message:"Suppliers Fetched successfully",
        data:result.rows})
    }
    catch(err){
        console.error("Get Suppliers errors:",err)
        return res.status(500).json({
            error:"Failed to fetch suppliers"
        })
    }
  

}