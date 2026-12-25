
import React from "react";
import Linkify from 'react-linkify';
import profileImage from "../constence/images.jpeg"
import { Link } from "react-router-dom";

function Comment(props)
{
    return<div  className="p-5 flex gap-4 items-start   ">
            
           <Link to={`user/${props.commentData?.userDto?.slugUserPublicId}`}>
            <div className="w-[40px] h-[40px] border-2 rounded-full">
               <img src={props?.commentData?.userDto?.profilePictureUrl || profileImage} alt="comment another profile" className="object-cover h-full w-full rounded-full "></img>
            </div>
            </Link>
            
             <div className="flex flex-col  items-start gap-2 ">
                <Link to={`user/${props.commentData?.userDto?.slugUserPublicId}`}>
                <div className="  border-2  ">
                   <h3 className="text-sm font-bold  ">{props?.commentData?.userDto?.name}</h3>
                   <p className="text-sm text-gray-500 ">{props?.commentData?.userDto?.headline} </p>
                 </div>
                </Link>
                

               <div className=" w-full border-2">
                <p className="leading-5 text-[16px] ">
                    <Linkify>
                    {props.commentData.commentContent}
                    
                    </Linkify>
                    
                </p>
            </div>
        </div>
    </div>
}

export default Comment;