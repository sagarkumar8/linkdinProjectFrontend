import React, { useRef, useState } from "react"
import { useEffect } from "react";

import defaultCover from "../constence/default-cover.png"
import profileImage from "../constence/images.jpeg"
import { MdEdit } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";


function Profile(props){


    const [editProfileData,setEditProfileData]=useState(
        {  name: "",
            headline: "",
            about: "",
            profileEmail: "",
            phoneNumber: "",
            gender: "",
            dateOfBirth: "",
            address: {
                street: "",
                city: "",
                state: "",
                country: "",
                pincode: ""
        }
        
        
        }
    )
    const[isEditing,setIsEditing]=useState(false);
    const [contactInfo,setContectInFo]=useState(false)

    const editRef=useRef(null)
    const contactRef = useRef(null)


    useEffect(()=>{
        const handleClickOutside = (event) => {
                if (editRef.current && !editRef.current.contains(event.target)) {
                    setIsEditing(false); }
                 }
                 if (isEditing) {
                   document.addEventListener("mousedown", handleClickOutside);
                  }
                  return () => {
                document.removeEventListener("mousedown", handleClickOutside);
                 };

    },[isEditing])

     useEffect(()=>{
        const handleClickOutside = (event) => {
                if (contactRef.current && !contactRef.current.contains(event.target)) {
                    setContectInFo(false); }
                 }
                 if (contactInfo) {
                   document.addEventListener("mousedown", handleClickOutside);
                  }
                  return () => {
                document.removeEventListener("mousedown", handleClickOutside);
                 };

    },[contactInfo])

    useEffect(() => {
    if (contactInfo) {
        // Scroll lock karo
        document.body.style.overflow = "hidden";
    } else {
        // Scroll wapas chalu karo
        document.body.style.overflow = "unset";
    }

    // Cleanup: Agar component beech me hi band ho jaye toh scroll lock na reh jaye
    return () => {
        document.body.style.overflow = "unset";
    };
    }, [contactInfo]);





  async function submitHandler(event)
    {    
         
           event.preventDefault(); 
           console.log(editProfileData);
           await props.updateData(editProfileData);
           setIsEditing(false)
    }


    useEffect(() => {
        if (props.user) {
            setEditProfileData({
                name: props.user.name || "",
                headline: props.user.headline || "",
                about: props.user.about || "",
                profileEmail: props.user.profileEmail || props.user.email || "",
                phoneNumber: props.user.phoneNumber || "",
                gender: props.user.gender || "",
                dateOfBirth: props.user.dateOfBirth || "",
                address: {
                    street: props.user.address?.street || "",
                    city: props.user.address?.city || "",
                    state: props.user.address?.state || "",
                    country: props.user.address?.country || "",
                    pincode: props.user.address?.pincode || ""
                }
            });
        }
    }, [props.user]);
      
    function changeHandler(event) {
    const { name, value } = event.target;

    // Check agar input address field ka hai (ex: address.city)
    if (name.startsWith("address.")) {
      const addressField = name.split(".")[1]; // gets 'city', 'state' etc.
      setEditProfileData((prevData) => ({
        ...prevData,
        address: {
          ...prevData.address,
          [addressField]: value
        }
      }));
    } else {
      // Regular fields ke liye
      setEditProfileData((prevData) => ({
        ...prevData,
        [name]: value
      }));
    }
  }
   
  

    if (!props.user) {
        return <div><span class="loader"></span></div>;
    }
   
return (
    <div>
        <div className="relative w-full  rounded-md shadow-md bg-white">
            <div className="h-[12rem] w-full border-2">
               <img src={props.user.conerPhotoUrl || defaultCover} alt="profile cover" className="h-full w-full object-cover "></img>
            </div>
            <div className="profile-image w-[170px] absolute bottom-[160px] left-5  rounded-full bg-gray-50">
                <img src={props.user.profilePictureUrl || profileImage} alt="user profile" className="object-cover h-full w-full rounded-full p-1"></img>

            </div>
            <div className="h-[6rem]  flex justify-end items-center ">

                <button className=" edit-profile text-3xl mr-5 p-2 rounded-full hover:bg-gray-200" onClick={()=>{setIsEditing(true)}}><MdEdit /></button>
                 
             { isEditing ? 

             ( <div className=" flex justify-center items-center fixed inset-0 bg-black/40 backdrop-blur-sm">
                 <div className=" h-[70%] w-[60%] overflow-auto absolute bg-white rounded-lg scroll- " ref={editRef} >
                 <div className=" flex  flex-col gap-3 w-full ">  
                    
                        <div className="flex justify-between   w-full sticky top-0 px-4 py-3 shadow-md bg-white ">
                        <h1 className=" text-xl font-bold  ">Edit Intro</h1>
                        <button type="button" className="text-2xl font-bold " onClick={()=>setIsEditing(false)}><RxCross2 /></button>

                    

                    </div>
                    
                    
                <form className=" flex flex-col gap-2 px-4" onSubmit={submitHandler}>

                    <h3 className="text-xl font-bold text-gray-700">Basic info</h3>
                    <label htmlFor="username" >Name</label>
                    <input 
                       type="text"  
                        className="form-input"
                        name="name" 
                        id="username" 
                         onChange={changeHandler} 
                         value={editProfileData.name}
                         
                     ></input>

                     <label htmlFor="headlineid" >Headline</label>
                     <textarea
                     className=" border-2 block w-full"
                     id="headlineid"
                     name="headline"
                     placeholder="headline...."
                     value={editProfileData.headline}
                     onChange={changeHandler}
   
                     ></textarea>

                     <label htmlFor="aboutid" className="form-label">about</label>
                     <textarea
                     className="block border-2 w-full"
                     id="aboutid"
                     name="about"
                     placeholder="about...."
                     value={editProfileData.about}
                      onChange={changeHandler}

                     ></textarea>

                   

                    <p className="form-label">Gender</p>
                    <div className="flex gap-5 text-sm font-bold text-gray-600">
                    
                    <label htmlFor="maleid" className="form-label">Male</label>
                    <input type="radio"
                            name="gender"
                            value="male"
                            id="maleid"
                            onChange={changeHandler}
                            
                    ></input>

                    <label htmlFor="femaleid" className="form-label" >Female</label>
                    <input type="radio"  
                        name="gender"
                        value="female"
                        id="femaleid"
                        onChange={changeHandler}
                    ></input>

                    <label htmlFor="otherid" className="form-label">Other</label>
                    <input type="radio"  
                        name="gender"
                        value="other"
                        id="otherid"
                        onChange={changeHandler}
                    ></input>

                   </div>
                     
                     <div className="flex justify-start items-center gap-5">
                        <label htmlFor="dob" className="form-label">Date of Birth</label>
                        <input type="date"
                        className=" border-2 text-sm"
                        name="dateOfBirth"
                        id="dob"
                        onChange={changeHandler}
                        value={editProfileData.dateOfBirth}
                        
                        ></input>

                     </div>

                    

                    <h3 className="text-xl font-bold text-gray-600">Contact info</h3>

                     <label htmlFor="useremail" className="form-label">Email</label>
                    <input 
                        type="text"  
                        className="form-input"
                        name="profileEmail" 
                        inputMode="email"       
                        autoComplete="email"
                        id="useremail"  
                        onChange={changeHandler} 
                        value={editProfileData.profileEmail}
                        
                    ></input>

                    <label htmlFor="number" className="form-label">Contact Number</label>
                    <input type="text"
                      inputMode="nummeric"
                      className="form-input"
                       name="phoneNumber"
                       placeholder="Number"
                       id="number"
                       onChange={changeHandler}
                       value={editProfileData.phoneNumber}
                       
                    ></input>

                    <h3 className="text-xl font-bold text-gray-600">Address</h3>

                     <label htmlFor="streetid" className="form-label">street</label>
                     <input type="text" 
                       className="form-input"
                       name="address.street"
                       placeholder="street"
                       id="streetid"
                       onChange={changeHandler}
                       value={editProfileData.address.street}
                       
                     ></input>

                    <label htmlFor="cityid" className="form-label">City</label>
                      <input type="text" 
                       className="form-input"
                       name="address.city"
                       placeholder="city"
                       id="cityid"
                       onChange={changeHandler}
                       value={editProfileData.address.city}
                    

                      ></input>

                        <label htmlFor="stateid" className="form-label">State</label>
                      <input type="text" 
                       className="form-input"
                       name="address.state"
                       placeholder="state"
                       id="stateid"
                       onChange={changeHandler}
                       value={editProfileData.address.state}
                        ></input>

                        <label htmlFor="countryid" className="form-label">Country</label>
                        <input type="text"
                            className="form-input"
                            name="address.country"
                            placeholder="country"
                            id="countryid"
                            onChange={changeHandler}
                            value={editProfileData.address.country}
                            
                        ></input>

                        <label htmlFor="pincodeid" className="form-label">Pincode</label>
                        <input type="text" 
                            className="form-input"
                            name="address.pincode"
                            placeholder="pincode"
                            id="pincode"
                            onChange={changeHandler}
                            value={editProfileData.address.pincode}
                            
                        ></input>

                        <div className=" flex justify-end p-4 ">
                             <button type="submit"
                             className="blue-btn"
                        
                           >Save</button>
                         </div>

                       

                </form>
               </div> 
            </div>
            </div>
               ) :(
                <div> </div>
               )
             
             }
                
                
             

            </div>
            <div className=" flex  flex-col gap-1 p-5">

                    <h2 className="text-2xl font-bold">{props.user.name}</h2>
                    <div className=" flex flex-col gap-0"> 
                        <h3 className="">{props.user.headline} </h3>
                        <h2 className="about">{props.user.about} this is abput </h2>
                    </div>
                  
                    <div className="flex gap-5">
                        <p className=" text-gray-500">{props.user?.address?.city} {props.user.address?.state}</p>
                        <button type="button" onClick={()=>{setContectInFo(true)}} className="text-sm font-bold text-blue-600">Contact info </button>
                        {
                            contactInfo && (
                                <div className="fixed inset-0 flex justify-center items-center bg-black/40 backdrop-blur-sm z-40">
                                <div ref={contactRef} className=" flex flex-col gap-4 bg-white top-0 z-40 rounded-lg shadow-md h-[50%] w-[50%]"> 
                                
                                    <div className="flex justify-between items-center px-5 py-3 border-b-2 ">
                                        <div className=" text-xl font-bold text-gray-800">Contact info</div>
                                        <button onClick={()=>{setContectInFo(false)}} type="button" className="text-2xl font-bold "><RxCross2 /></button>
                                        
                                    </div>
                                    <div>
                                        <div className="flex gap-2 justify-start items-center px-5">
                                            <span className="text-2xl"><FaLinkedin /></span>
                                            <h3 className="text-base font-bold text-gray-800">Your profile</h3>
                                        </div>
                                        <div className="text-base px-[55px]">linkedin.com/in/sagar-kumar-221a50361</div>
                                    </div>
                                    <div>
                                          <div className="flex gap-2 justify-start items-center px-5">
                                            <span className="text-2xl"><MdOutlineEmail /></span>
                                            <h3 className="text-base font-bold text-gray-800">Email</h3>
                                        </div>
                                        <div className="text-base px-[55px]">{props.user.profileEmail}</div>
                                    </div>
                                    <div>
                                        <div className="flex gap-2 justify-start items-center px-5">
                                            <span className="text-xl"><FaPhoneAlt /></span>
                                            <h3 className="text-base font-bold text-gray-800">Phone no</h3>
                                        </div>
                                        <div className="text-base px-[55px]">{props.user.phoneNumber}</div>
                                    </div>
                                    
    
                                </div>
                              </div>  
                            )
                        }

                    </div>
                
            </div>



        </div>
      



    </div>
)


}

export default Profile;