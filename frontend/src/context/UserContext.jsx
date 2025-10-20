// import axios from 'axios'
// import React, { createContext, useEffect, useState } from 'react'
// export const userDataContext=createContext()

// function UserContext({children}) {
//   axios.defaults.withCredentials = true;
//    const serverUrl = import.meta.env.VITE_SERVER_URL || "http://localhost:8000";



//     const [userData,setUserData]=useState(null)
//     const [frontendImage,setFrontendImage]=useState(null)
//      const [backendImage,setBackendImage]=useState(null)
//      const [selectedImage,setSelectedImage]=useState(null)
//     const handleCurrentUser=async ()=>{
//         try {
//             const result=await axios.get(`${serverUrl}/api/user/current`,{withCredentials:true})
//             setUserData(result.data)
//             console.log(result.data)
//         } catch (error) {
//             console.log(error)
//         }
//     }

//     const getGeminiResponse=async (command)=>{
// try {
//   const result=await axios.post(`${serverUrl}/api/user/asktoassistant`,{command},{withCredentials:true})
//   return result.data
// } catch (error) {
//   console.log(error)
// }
//     }

//     useEffect(()=>{
// handleCurrentUser()
//     },[])
//     const value={
// serverUrl,userData,setUserData,backendImage,setBackendImage,frontendImage,setFrontendImage,selectedImage,setSelectedImage,getGeminiResponse
//     }
//   return (
//     <div>
//     <userDataContext.Provider value={value}>
//       {children}
//       </userDataContext.Provider>
//     </div>
//   )
// }

// export default UserContext





import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react';

export const userDataContext = createContext();

function UserContext({ children }) {
  // ✅ Ensure cookies are sent with all requests
  axios.defaults.withCredentials = true;

  // ✅ Use environment variable for production
  const serverUrl = import.meta.env.VITE_SERVER_URL || "http://localhost:8000";

  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // ----------------- Get current logged-in user -----------------
  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/current`);
      setUserData(result.data);
      console.log("Current user:", result.data);
    } catch (error) {
      console.error("Failed to fetch current user:", error.response?.data || error.message);
      setUserData(null); // reset user if not logged in
    }
  };

  // ----------------- Ask Gemini AI -----------------
  const getGeminiResponse = async (command) => {
    if (!command) return null;
    try {
      const result = await axios.post(`${serverUrl}/api/user/asktoassistant`, { command });
      return result.data || null;
    } catch (error) {
      console.error("Failed to get Gemini response:", error.response?.data || error.message);
      return null;
    }
  };

  // ----------------- Load current user on mount -----------------
  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
    serverUrl,
    userData,
    setUserData,
    backendImage,
    setBackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage,
    getGeminiResponse,
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
