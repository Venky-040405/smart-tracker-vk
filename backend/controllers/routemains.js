import ModelDb from "../models/ModelDB.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const Createfunc = async (req, res) => {
  const { username, password } = req.body;


  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log(username, hashedPassword);
  try {
    await ModelDb.create({ name: username, password: hashedPassword })
      .then(() => {
        console.log("user registered")
        return res.status(200).json({ message: "User registered successfully" });

      })
      .catch((err) => {
        return res.status(500).json({ message: "Error occurred while registering" });
      });
  } catch (error) {
    console.error(error.message)
    return res.status(500).json({ message: "Error occurred while registering" });
  }
}

export const Alreadyfunc = async (req, res) => {
  const { username, password } = req.body;
  const find = await ModelDb.findOne({ name: username });
  if (find) {
    const match = await bcrypt.compare(password, find.password);
    if (match) {
      const token = jwt.sign({ id: find._id, name: find.name }, "secretkey", { expiresIn: "1h" });
      res.status(200).json({ message: "Login successful", token });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } else {
    res.status(404).json({ message: "User not found" });
  }
}

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }
  jwt.verify(token, "secretkey", (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }
    req.user = decoded;
    res.status(200).json({ message: "Protected route accessed", user: decoded });
    next();
  });
}



