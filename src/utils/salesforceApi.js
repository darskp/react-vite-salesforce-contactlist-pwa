import axios from "axios";

export const fetchContacts = async () => {
  try {
    const response = await axios.get("http://localhost:4000/api/contacts");
    return response.data;
  } catch (error) {
    console.error("❌ Fetch contacts error:", error.message);
    throw error;
  }
};


// import axios from "axios";

// const sfApi = axios.create({
//   baseURL: `${import.meta.env.VITE_SF_INSTANCE_URL}/services/data/v61.0/`,
//   headers: {
//     Authorization: `Bearer ${import.meta.env.VITE_SF_ACCESS_TOKEN}`,
//     "Content-Type": "application/json",
//   },
// });

// export const fetchContacts = async () => {
//   try {
//     const response = await sfApi.get(
//       "query/?q=SELECT+Id,Name,Email+FROM+Contact+LIMIT+10"
//     );
//     return response.data.records;
//   } catch (error) {
//     console.error("Salesforce API Error:", error.response?.data || error.message);
//     throw error;
//   }
// };
