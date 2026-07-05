import { getAuth, onAuthStateChanged, updateProfile } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import ami from "../firebase/firebase.config";

const AuthContext = createContext();

export const useAuth = ()=> useContext(AuthContext)

const auth = getAuth(ami)

export const AuthProvider = ({children}) =>{

    const [currentUser, setCurrentUser] = useState(null);
    const [loding, setLogind] = useState(true);


    useEffect(()=>{
      const unsubscribe =  onAuthStateChanged(auth, (myuser) => {
        setLogind(false)
      if (myuser) {
        
        setCurrentUser(myuser)
       // console.log("Auth provider user", myuser?.displayName);
      
      }else{
        setCurrentUser(null)
      }
    });
     return () => unsubscribe()
    }, [auth])



    // update profile functionality
  const updateUserProfile = async (newProfile)=>{
        if(currentUser){
           try {
            await updateProfile(currentUser, newProfile)
            setCurrentUser((prevUser) => ({
              ...prevUser,
              ...newProfile
            }))
           } catch (error) {
             console.error("Error updating profile",error.message);
             throw error;
           }
        }
        else{
          throw new Error("No user is currently Signed in.")
        }
     }
    const value = {currentUser, loding, updateUserProfile}
   return (
    <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
   )
}