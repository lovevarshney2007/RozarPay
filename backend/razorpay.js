import Razorpay from "razorpay";
import dotenv from "dotenv";

// Make sure to load env vars here if not already loaded globally
dotenv.config({ path: "config/config.env" });

export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});