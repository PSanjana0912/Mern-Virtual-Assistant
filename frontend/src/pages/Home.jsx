// import React, { useContext, useEffect, useRef, useState } from 'react'
// import { userDataContext } from '../context/UserContext'
// import { useNavigate } from 'react-router-dom'
// import axios from 'axios'
// import aiImg from "../assets/ai.gif"
// import { CgMenuRight } from "react-icons/cg";
// import { RxCross1 } from "react-icons/rx";
// import userImg from "../assets/user.gif"
// function Home() {
//   const {userData,serverUrl,setUserData,getGeminiResponse}=useContext(userDataContext)
//   const navigate=useNavigate()
//   const [listening,setListening]=useState(false)
//   const [userText,setUserText]=useState("")
//   const [aiText,setAiText]=useState("")
//   const isSpeakingRef=useRef(false)
//   const recognitionRef=useRef(null)
//   const [ham,setHam]=useState(false)
//   const isRecognizingRef=useRef(false)
//   const synth=window.speechSynthesis

//   const handleLogOut=async ()=>{
//     try {
//       const result=await axios.get(`${serverUrl}/api/auth/logout`,{withCredentials:true})
//       setUserData(null)
//       navigate("/signin")
//     } catch (error) {
//       setUserData(null)
//       console.log(error)
//     }
//   }

//   const startRecognition = () => {
    
//    if (!isSpeakingRef.current && !isRecognizingRef.current) {
//     try {
//       recognitionRef.current?.start();
//       console.log("Recognition requested to start");
//     } catch (error) {
//       if (error.name !== "InvalidStateError") {
//         console.error("Start error:", error);
//       }
//     }
//   }
    
//   }

// const speak = (text) => {
//   if (!text) return;

//   const synth = window.speechSynthesis;
//   const utterance = new SpeechSynthesisUtterance(text);
//   utterance.lang = 'hi-IN';

//   const speakWithVoice = () => {
//     const voices = synth.getVoices();
//     // Try Hindi voice, fallback to any English voice
//     const voice = voices.find(v => v.lang === 'hi-IN') || voices.find(v => v.lang.startsWith('en'));
//     if (voice) utterance.voice = voice;

//     isSpeakingRef.current = true;
//     utterance.onend = () => {
//       setAiText("");
//       isSpeakingRef.current = false;
//       setTimeout(() => startRecognition(), 800); // resume recognition
//     };

//     try {
//       synth.cancel(); // stop any ongoing speech
//       synth.speak(utterance);
//       console.log("🗣️ Speaking:", text);
//     } catch (err) {
//       console.error("Speech error:", err);
//     }
//   };

//   // If voices not loaded yet, wait for them
//   if (synth.getVoices().length === 0) {
//     synth.onvoiceschanged = speakWithVoice;
//   } else {
//     speakWithVoice();
//   }
// };

// const handleCommand = (data) => {
//   const { type, userInput, response } = data;

//   speak(response); // speak the AI response

//   // handle different user intents
//   if (type === 'google-search') {
//     const query = encodeURIComponent(userInput);
//     window.open(`https://www.google.com/search?q=${query}`, '_blank');
//   }
//   if (type === 'calculator-open') {
//     window.open(`https://www.google.com/search?q=calculator`, '_blank');
//   }
//   if (type === 'instagram-open') {
//     window.open(`https://www.instagram.com/`, '_blank');
//   }
//   if (type === 'facebook-open') {
//     window.open(`https://www.facebook.com/`, '_blank');
//   }
//   if (type === 'weather-show') {
//     window.open(`https://www.google.com/search?q=weather`, '_blank');
//   }
//   if (type === 'youtube-search' || type === 'youtube-play') {
//     const query = encodeURIComponent(userInput);
//     window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
//   }
// };


// useEffect(() => {
//   const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//   if (!SpeechRecognition) {
//     console.error("SpeechRecognition not supported in this browser.");
//     return;
//   }

//   const recognition = new SpeechRecognition();
//   recognition.continuous = true;
//   recognition.interimResults = false;
//   recognition.lang = navigator.language || 'en-US';
//   recognitionRef.current = recognition;

//   let isMounted = true;

//   const startRecognitionSafe = () => {
//     if (isMounted && !isSpeakingRef.current && !isRecognizingRef.current) {
//       try {
//         recognition.start();
//         console.log("🎤 Recognition started");
//       } catch (err) {
//         if (err.name === "InvalidStateError") {
//           console.warn("⚠️ Already listening or not ready.");
//         } else {
//           console.error("Start error:", err);
//         }
//       }
//     }
//   };

//   // Initial start with delay (Edge-safe)
//   const startTimeout = setTimeout(() => startRecognitionSafe(), 1500);

//   recognition.onstart = () => {
//     console.log("✅ Listening...");
//     isRecognizingRef.current = true;
//     setListening(true);
//   };

//   recognition.onend = () => {
//     console.log("🛑 Recognition ended");
//     isRecognizingRef.current = false;
//     setListening(false);

//     // Edge-safe restart after delay
//     if (isMounted && !isSpeakingRef.current) {
//       setTimeout(() => {
//         console.log("🔁 Trying to restart listening...");
//         startRecognitionSafe();
//       }, 2500);
//     }
//   };

//   recognition.onerror = (event) => {
//     console.warn("⚠️ Recognition error:", event.error);
//     isRecognizingRef.current = false;
//     setListening(false);

//     // Avoid infinite loop for Edge errors
//     if (
//       event.error !== "aborted" &&
//       event.error !== "no-speech" &&
//       event.error !== "audio-capture" &&
//       isMounted &&
//       !isSpeakingRef.current
//     ) {
//       setTimeout(() => {
//         console.log("🔁 Restarting after recoverable error...");
//         startRecognitionSafe();
//       }, 3000);
//     } else if (event.error === "no-speech" || event.error === "audio-capture") {
//       console.warn("🎧 No mic input detected — check microphone settings.");
//     }
//   };

//   recognition.onresult = async (e) => {
//     const transcript = e.results[e.results.length - 1][0].transcript.trim();
//     console.log("🗣️ Heard:", transcript);

//     if (userData && transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
//       recognition.stop();
//       isRecognizingRef.current = false;
//       setListening(false);
//       setUserText(transcript);

//       try {
//         const data = await getGeminiResponse(transcript);
//         handleCommand(data);
//         setAiText(data.response);
//         setUserText("");
//       } catch (error) {
//         console.error("Gemini response error:", error);
//       }
//     }
//   };

//   return () => {
//     isMounted = false;
//     clearTimeout(startTimeout);
//     try {
//       recognition.stop();
//     } catch {}
//     setListening(false);
//     isRecognizingRef.current = false;
//   };
// }, []);




//   return (
//     <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#02023d] flex justify-center items-center flex-col gap-[15px] overflow-hidden'>
//       <CgMenuRight className='lg:hidden text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]' onClick={()=>setHam(true)}/>
//       <div className={`absolute lg:hidden top-0 w-full h-full bg-[#00000053] backdrop-blur-lg p-[20px] flex flex-col gap-[20px] items-start ${ham?"translate-x-0":"translate-x-full"} transition-transform`}>
//  <RxCross1 className=' text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]' onClick={()=>setHam(false)}/>
//  <button className='min-w-[150px] h-[60px]  text-black font-semibold   bg-white rounded-full cursor-pointer text-[19px] ' onClick={handleLogOut}>Log Out</button>
//       <button className='min-w-[150px] h-[60px]  text-black font-semibold  bg-white  rounded-full cursor-pointer text-[19px] px-[20px] py-[10px] ' onClick={()=>navigate("/customize")}>Customize your Assistant</button>

// <div className='w-full h-[2px] bg-gray-400'></div>
// <h1 className='text-white font-semibold text-[19px]'>History</h1>

// <div className='w-full h-[400px] gap-[20px] overflow-y-auto flex flex-col truncate'>
//   {userData.history?.map((his) => (
//   <div key={his} className='text-gray-200 text-[18px] w-full h-[30px]'>
//     {his}
//   </div>
// ))}

// </div>

//       </div>
//       <button className='min-w-[150px] h-[60px] mt-[30px] text-black font-semibold absolute hidden lg:block top-[20px] right-[20px]  bg-white rounded-full cursor-pointer text-[19px] ' onClick={handleLogOut}>Log Out</button>
//       <button className='min-w-[150px] h-[60px] mt-[30px] text-black font-semibold  bg-white absolute top-[100px] right-[20px] rounded-full cursor-pointer text-[19px] px-[20px] py-[10px] hidden lg:block ' onClick={()=>navigate("/customize")}>Customize your Assistant</button>
//       <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg'>
// <img src={userData?.assistantImage} alt="" className='h-full object-cover'/>
//       </div>
//       <h1 className='text-white text-[18px] font-semibold'>I'm {userData?.assistantName}</h1>
//       {!aiText && <img src={userImg} alt="" className='w-[200px]'/>}
//       {aiText && <img src={aiImg} alt="" className='w-[200px]'/>}
    
//     <h1 className='text-white text-[18px] font-semibold text-wrap'>{userText?userText:aiText?aiText:null}</h1>
      
//     </div>
//   )
// }

// export default Home





import React, { useContext, useEffect, useRef, useState } from 'react'
import { userDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import aiImg from "../assets/ai.gif"
import { CgMenuRight } from "react-icons/cg";
import { RxCross1 } from "react-icons/rx";
import userImg from "../assets/user.gif"

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext)
  const navigate = useNavigate()
  const [listening, setListening] = useState(false)
  const [userText, setUserText] = useState("")
  const [aiText, setAiText] = useState("")
  const isSpeakingRef = useRef(false)
  const recognitionRef = useRef(null)
  const [ham, setHam] = useState(false)
  const isRecognizingRef = useRef(false)
  const synth = window.speechSynthesis

  // ----------------- LOGOUT -----------------
  const handleLogOut = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true })
      setUserData(null)
      navigate("/signin")
    } catch (error) {
      setUserData(null)
      console.log(error)
    }
  }

  // ----------------- SPEECH FUNCTIONS -----------------
  const startRecognition = () => {
    if (!isSpeakingRef.current && !isRecognizingRef.current) {
      try {
        recognitionRef.current?.start();
        console.log("Recognition requested to start");
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          console.error("Start error:", error);
        }
      }
    }
  }

  const speak = (text) => {
    if (!text) return;

    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';

    const speakWithVoice = () => {
      const voices = synth.getVoices();
      const voice = voices.find(v => v.lang === 'hi-IN') || voices.find(v => v.lang.startsWith('en'));
      if (voice) utterance.voice = voice;

      isSpeakingRef.current = true;
      utterance.onend = () => {
        setAiText("");
        isSpeakingRef.current = false;
        setTimeout(() => startRecognition(), 800);
      };

      try {
        synth.cancel();
        synth.speak(utterance);
        console.log("🗣️ Speaking:", text);
      } catch (err) {
        console.error("Speech error:", err);
      }
    };

    if (synth.getVoices().length === 0) {
      synth.onvoiceschanged = speakWithVoice;
    } else {
      speakWithVoice();
    }
  };

  // ----------------- COMMAND HANDLER (SAFE VERSION) -----------------
  const handleCommand = (data = {}) => {
    const { type, userInput, response } = data;

    if (!response) {
      console.warn("⚠️ No response text to speak:", data);
      return;
    }

    speak(response);

    switch (type) {
      case 'google-search':
        window.open(`https://www.google.com/search?q=${encodeURIComponent(userInput)}`, '_blank');
        break;
      case 'calculator-open':
        window.open(`https://www.google.com/search?q=calculator`, '_blank');
        break;
      case 'instagram-open':
        window.open(`https://www.instagram.com/`, '_blank');
        break;
      case 'facebook-open':
        window.open(`https://www.facebook.com/`, '_blank');
        break;
      case 'weather-show':
        window.open(`https://www.google.com/search?q=weather`, '_blank');
        break;
      case 'youtube-search':
      case 'youtube-play':
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(userInput)}`, '_blank');
        break;
      default:
        console.log("ℹ️ No special action for type:", type);
    }
  };

  // ----------------- SPEECH RECOGNITION -----------------
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("SpeechRecognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = navigator.language || 'en-US';
    recognitionRef.current = recognition;

    let isMounted = true;

    const startRecognitionSafe = () => {
      if (isMounted && !isSpeakingRef.current && !isRecognizingRef.current) {
        try {
          recognition.start();
          console.log("🎤 Recognition started");
        } catch (err) {
          if (err.name === "InvalidStateError") {
            console.warn("⚠️ Already listening or not ready.");
          } else {
            console.error("Start error:", err);
          }
        }
      }
    };

    const startTimeout = setTimeout(() => startRecognitionSafe(), 1500);

    recognition.onstart = () => {
      console.log("✅ Listening...");
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      console.log("🛑 Recognition ended");
      isRecognizingRef.current = false;
      setListening(false);

      if (isMounted && !isSpeakingRef.current) {
        setTimeout(() => {
          console.log("🔁 Trying to restart listening...");
          startRecognitionSafe();
        }, 2500);
      }
    };

    recognition.onerror = (event) => {
      console.warn("⚠️ Recognition error:", event.error);
      isRecognizingRef.current = false;
      setListening(false);

      if (
        event.error !== "aborted" &&
        event.error !== "no-speech" &&
        event.error !== "audio-capture" &&
        isMounted &&
        !isSpeakingRef.current
      ) {
        setTimeout(() => {
          console.log("🔁 Restarting after recoverable error...");
          startRecognitionSafe();
        }, 3000);
      } else if (event.error === "no-speech" || event.error === "audio-capture") {
        console.warn("🎧 No mic input detected — check microphone settings.");
      }
    };

    // ----------------- FIXED: SAFE AI RESPONSE HANDLING -----------------
    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      console.log("🗣️ Heard:", transcript);

      if (userData && transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
        recognition.stop();
        isRecognizingRef.current = false;
        setListening(false);
        setUserText(transcript);

        try {
          const data = await getGeminiResponse(transcript);

          if (!data) {
            console.warn("⚠️ No response data from Gemini backend.");
            setAiText("I'm having trouble understanding right now. Please try again.");
            return;
          }

          if (!data.response) {
            console.warn("⚠️ Gemini response missing expected fields:", data);
            setAiText("Something went wrong. Please try again.");
            return;
          }

          handleCommand(data);
          setAiText(data.response);
          setUserText("");
        } catch (error) {
          console.error("Gemini response error:", error);
          setAiText("I'm having trouble responding right now. Please try again.");
        }
      }
    };

    return () => {
      isMounted = false;
      clearTimeout(startTimeout);
      try {
        recognition.stop();
      } catch {}
      setListening(false);
      isRecognizingRef.current = false;
    };
  }, []);

  // ----------------- JSX UI -----------------
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#02023d] flex justify-center items-center flex-col gap-[15px] overflow-hidden'>
      <CgMenuRight className='lg:hidden text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]' onClick={() => setHam(true)} />
      <div className={`absolute lg:hidden top-0 w-full h-full bg-[#00000053] backdrop-blur-lg p-[20px] flex flex-col gap-[20px] items-start ${ham ? "translate-x-0" : "translate-x-full"} transition-transform`}>
        <RxCross1 className=' text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]' onClick={() => setHam(false)} />
        <button className='min-w-[150px] h-[60px]  text-black font-semibold bg-white rounded-full cursor-pointer text-[19px]' onClick={handleLogOut}>Log Out</button>
        <button className='min-w-[150px] h-[60px]  text-black font-semibold bg-white rounded-full cursor-pointer text-[19px] px-[20px] py-[10px]' onClick={() => navigate("/customize")}>Customize your Assistant</button>

        <div className='w-full h-[2px] bg-gray-400'></div>
        <h1 className='text-white font-semibold text-[19px]'>History</h1>

        <div className='w-full h-[400px] gap-[20px] overflow-y-auto flex flex-col truncate'>
          {userData?.history?.map((his) => (
            <div key={his} className='text-gray-200 text-[18px] w-full h-[30px]'>
              {his}
            </div>
          ))}
        </div>
      </div>

      <button className='min-w-[150px] h-[60px] mt-[30px] text-black font-semibold absolute hidden lg:block top-[20px] right-[20px] bg-white rounded-full cursor-pointer text-[19px]' onClick={handleLogOut}>Log Out</button>
      <button className='min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white absolute top-[100px] right-[20px] rounded-full cursor-pointer text-[19px] px-[20px] py-[10px] hidden lg:block' onClick={() => navigate("/customize")}>Customize your Assistant</button>

      <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg'>
        <img src={userData?.assistantImage} alt="" className='h-full object-cover' />
      </div>

      <h1 className='text-white text-[18px] font-semibold'>I'm {userData?.assistantName}</h1>
      {!aiText && <img src={userImg} alt="" className='w-[200px]' />}
      {aiText && <img src={aiImg} alt="" className='w-[200px]' />}

      <h1 className='text-white text-[18px] font-semibold text-wrap'>
        {userText ? userText : aiText ? aiText : null}
      </h1>
    </div>
  )
}

export default Home
