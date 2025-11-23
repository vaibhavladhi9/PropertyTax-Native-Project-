import axios from "axios";

const BASE_URL = "http://192.168.43.12:5220/api"; // ⚠️ CHANGE TO YOUR PC IP

export const getPropertyNos = async (node, sector) => {
    const response = await axios.get(
        `${BASE_URL}/Properties/propertynos`,
        { params: { node, sector } }
    );
    return response.data;
};

export const getPropertyDetails = async (upicId) => {
    const response = await axios.get(
        `${BASE_URL}/Properties/details?upicId=${upicId}`,
        // { params: { upicId } }
    );
    return response.data;
};
export const getTaxes = async (upicId) => {
    const response = await axios.get(`${BASE_URL}/Properties/taxes?upicId=${upicId}`);
    return response.data;
};
// export const payTax = async (upicId, amount) => {
//     const response = await axios.post(
//         `${BASE_URL}/Properties/pay`,
//         { upicId, amount }
//     );
//     return response.data;
// };
export const payTax = async (upicId, amount) => {
  const response = await axios.post(`${BASE_URL}/Properties/pay`, {
    upicID: upicId,
    paidAmount: Number(amount),
    paymentMode: "Cash",         // or UPI, Card etc
    reference: "MobileApp"       // or transaction ID
  });

  return response.data;
};