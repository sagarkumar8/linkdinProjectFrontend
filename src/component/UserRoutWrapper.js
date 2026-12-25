import React from "react";
import { useParams } from "react-router-dom";
import SearchUser from "./SearchUser";
import { Navigate } from "react-router-dom";

function UserRoutWrapper(props)

{ const{id} = useParams();
   if(props.currentUser && String(id)===String(props.currentUser))
   {
    return <Navigate to="/me" replace></Navigate>
   }
   return <SearchUser></SearchUser>

}
export default UserRoutWrapper