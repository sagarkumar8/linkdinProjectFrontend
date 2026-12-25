
import React, { useEffect, useState } from "react";
import defaultCover from "../constence/default-cover.png"
import profileImage from "../constence/images.jpeg"
import { useParams } from "react-router-dom";
import axios from "axios";

const baseUrl = process.env.REACT_APP_BASE_URL;

function SearchUser(props)
{      const [searchUser , setSearchUser] = useState([])

    //    const userId = useParams()
    //    const id=userId.id
      
       const {id}= useParams()
      

      async function getUserData(userId)
      {
         try { const response = await axios.get(`${baseUrl}/user/${userId}`)
                setSearchUser(response.data)
                console.log("search user aresponce",response.data)
               
            
          } catch (error) {
            console.log(error);
            
          }

      }

      useEffect(() => {
    if (id) {
      getUserData(id);
    }
  }, [id]);



    return <div className=" flex justify-center">
            <div className="mt-[80px] w-[60%] ">
                <div className="relative w-full border-2 rounded-md shadow-md bg-white">
                        <div className="h-[300px] border-2"> 
                            <div className="h-[12rem] w-full border-2">
                            <img src={searchUser?.conerPhotoUrl || defaultCover} alt="user profile" className="h-full w-full object-cover "></img>
                            </div>
                        </div>
                        <div className="  profile-image bg-gray-50">
                            <img src={searchUser?.profilePictureUrl || profileImage} alt="profile cover" className=" object-cover h-full w-full rounded-full p-1"></img>
                        </div>
                    
                         <div className="flex flex-col gap-[2px] p-5">

                            <h2 className=" text-2xl font-bold">{searchUser.name}</h2>
                            <h3 className="text-base">{searchUser.headline} </h3>
        
                            <div className=" text-sm flex gap-5">
                                <p className=" text-gray-500"><span>{searchUser?.address?.city}</span> <span>{searchUser?.address?.state}</span> </p>
                                <span className="font-bold text-blue-600">Contact info</span>
                            </div>
                        
                    </div>
                     </div>
      
             </div>
     </div>

}

export  default SearchUser