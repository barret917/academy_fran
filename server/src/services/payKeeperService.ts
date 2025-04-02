import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const PAYKEEPER_URL = process.env.PAYKEEPER_URL;
const PAYKEEPER_SECRET = process.env.PAYKEEPER_SECRET;

class PayKeeperService {
  static async createPayment(
    enrollmentId: number,
    amount: number,
    userEmail: string
  ) {
    try {
      const response = await axios.post(`${PAYKEEPER_URL}/order/`, {
        sum: amount,
        clientid: userEmail,
        orderid: enrollmentId,
        service_name: "Course Enrollment Payment",
        secret: PAYKEEPER_SECRET,
      });
      return response.data;
    } catch (error) {
      console.error("PayKeeper Payment Error:", error);
      throw new Error("Failed to create payment");
    }
  }

  static async checkPaymentStatus(enrollmentId: number) {
    try {
      const response = await axios.get(
        `${PAYKEEPER_URL}/payment/status/?orderid=${enrollmentId}`
      );
      return response.data;
    } catch (error) {
      console.error("PayKeeper Status Error:", error);
      throw new Error("Failed to check payment status");
    }
  }
}

export { PayKeeperService };
