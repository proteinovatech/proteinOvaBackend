import pool from './db.js'

export const initTables= async()=>{
try{

  //users table 
await pool.query(`
 CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(100) NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'Admin',        
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `)

    //supplier table
    await pool.query(`
      
      CREATE TABLE IF NOT EXISTS suppliers(
      
      id SERIAL PRIMARY KEY,
      supplier_company_name VARCHAR(100) NOT NULL,
      supplier_name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      phone_number  VARCHAR(15) NOT NULL,
      location VARCHAR(100) NOT NULL,      
      status VARCHAR DEFAULT 'ACTIVE',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  
      );     
      `)

      //purchase table

      await pool.query(`
          CREATE TABLE IF NOT EXISTS purchase(
      
      id SERIAL PRIMARY KEY,
      supplier_id INTEGER REFERENCES  suppliers(id) ON DELETE SET NULL,
      product_name VARCHAR(100) NOT NULL,
      quantity INTEGER NOT NULL,
      price NUMERIC(10,2) NOT NULL,
      description TEXT,   
      purchase_status TEXT,
      
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  
      ); 
        
        `)
    console.log("All tables are created")
   
}
catch(error){
    console.log("Error in creating Table",error.message)
process.exit(1)
}
}