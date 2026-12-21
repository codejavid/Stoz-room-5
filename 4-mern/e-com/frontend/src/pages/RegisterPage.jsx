import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";


const RegisterPage = () => {

  const {user} = useAuth();

  console.log(user);

  return (
    <div>
      RegisterPage
    </div>
  )
}

export default RegisterPage
