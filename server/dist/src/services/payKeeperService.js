"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PayKeeperService = void 0;
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const PAYKEEPER_URL = process.env.PAYKEEPER_URL;
const PAYKEEPER_SECRET = process.env.PAYKEEPER_SECRET;
class PayKeeperService {
    static createPayment(enrollmentId, amount, userEmail) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield axios_1.default.post(`${PAYKEEPER_URL}/order/`, {
                    sum: amount,
                    clientid: userEmail,
                    orderid: enrollmentId,
                    service_name: "Course Enrollment Payment",
                    secret: PAYKEEPER_SECRET,
                });
                return response.data;
            }
            catch (error) {
                console.error("PayKeeper Payment Error:", error);
                throw new Error("Failed to create payment");
            }
        });
    }
    static checkPaymentStatus(enrollmentId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield axios_1.default.get(`${PAYKEEPER_URL}/payment/status/?orderid=${enrollmentId}`);
                return response.data;
            }
            catch (error) {
                console.error("PayKeeper Status Error:", error);
                throw new Error("Failed to check payment status");
            }
        });
    }
}
exports.PayKeeperService = PayKeeperService;
