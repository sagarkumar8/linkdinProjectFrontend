import React, { useRef, useState } from "react"
import { GiHomeGarage } from "react-icons/gi";
import { Form } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { useEffect } from "react";




const CreatePostSection = (props)=>{


   const [content, setContent] = useState("");
    const [postFile, setPostFile] = useState(null);

    const [createPost,setCreatePost]=useState(false)

    const postRef=useRef(null)


        useEffect(()=>{
            const handleClickOutside = (event) => {
                    if (postRef.current && !postRef.current.contains(event.target)) {
                        setCreatePost(false); }
                     }
                     if (createPost) {
                       document.addEventListener("mousedown", handleClickOutside);
                      }
                      return () => {
                    document.removeEventListener("mousedown", handleClickOutside);
                     };
    
        },[createPost])

         useEffect(() => {
            if (createPost) {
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
            }, [createPost]);
        
    


    

    


    function fileChangeHandler(event) {
        const file = event.target.files[0];
        if (file) {
            setPostFile(file);
        }
    }

  

  async  function submitHandler(event)
    {
      event.preventDefault();
      if (!content.trim() && !postFile) {
        alert("Please write something or select a file.");
        return;
    }

       props.createPost(content,postFile);
        console.log (content)
        console.log(postFile)
        setCreatePost(false)

    }

    
    return (
        <div className="p-4  border-2  shadow-md rounded-md bg-white">
            <div className="flex justify-between ">
                <h3 className="text-xl font-bold text">Activity</h3>
                <button type="button" className="blue-btn" onClick={()=>{setCreatePost(true)}}>Create a post</button>
                { createPost &&

                    (<div className="fixed  inset-0 flex justify-center items-center  bg-black/40 backdrop-blur-sm  ">    
                    <div ref={postRef} className="top-[-300px]   h-[50%] w-[50%] bg-white p-2 z-10  rounded-md shadow-lg">

                        <div className="w-full flex justify-end">
                        <button type="button" 
                        onClick={(e)=>{setCreatePost(false)}}
                        className="border-2 p-1 red text-red-500 "
                        ><RxCross2 /></button>
                        

                        </div>
                        
                        <form onSubmit={submitHandler}>
                            <div>
                            <textarea
                            placeholder="What do you want to talk about"
                            className="border-2 w-full  " 
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            
                            ></textarea>

                            <input 
                            type="file"
                            accept="image/*, video/*"
                            onChange={fileChangeHandler}
                            ></input>

                           </div>
                           <button type="submit" 
                           className="button"
                           >Post</button>
                            
                        </form>
                    </div>
                </div>
              
                )
               

                }

            </div>

        </div>
    
    )

}

export default CreatePostSection;






// {/* 📸 Sirf Images ke liye (.jpg, .png, .jpeg etc.) */}
// <input type="file" accept="image/*" onChange={fileChangeHandler} />

// {/* 🎥 Sirf Videos ke liye (.mp4, .mkv, .mov etc.) */}
// <input type="file" accept="video/*" onChange={fileChangeHandler} />

// {/* 🛠️ Agar strictly batana ho ki sirf PNG aur PDF chahiye */}
// <input type="file" accept=".png, .pdf" onChange={fileChangeHandler} />


// size check karne ke liee predefine method nhi hai khud se code karna hoga