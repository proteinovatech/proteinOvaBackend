import bcrypt from "bcrypt";   
import pool from "../db/db.js";
export const signup = async (req, res) => {
  const {  email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (email, password)
     VALUES ($1,$2)
     RETURNING id,email,role`,
    [ email, hashedPassword]
  );

  res.status(201).json({ user: result.rows[0] });
};

export const loginUsers = async (req, res) => {
  const { email, password } = req.body;
  // console.log(req.body);

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const user = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!validPassword) {
      return res.status(400).json({ error: "Invalid credentials" });
    }


    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user.rows[0].id,
        email: user.rows[0].email,
        role: user.rows[0].role,
      },
    });
  } catch (err) {
    console.error(" Login Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};



export const getUsersList=async(req,res)=>{
  try{
const result=await pool.query(
  `
  SELECT 
  u.id,
  u.email,
  u.role,
  u.created_at  
  FROM users u
  `
)
if(result.rows.length===0){
  return res.status(200).json({message:"No users added",data:[]})

}
 return res.status(200).json({message:"Users Fetched Successfully",
  data:result.rows})
  }
  catch(err){
console.error("Get users List error:",err)
res.status(500).json({error:"Failed to fetch users"})
  }

}