import { Router } from "express";
import Users from "../models/Users";
import bcrypt from "bcrypt";
const router = Router();

/**
 *@desc Login
 */
router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    const user = await Users.findOne({
      email: req.body.email,
    });
    if (!user)
      return res.status(404).json({ message: "Invalid Email or Password" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(404).json({ message: "Invalid Email or Password" });
    return res.status(200).json({ token: "Future Implemented Token" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
});

export default router;
