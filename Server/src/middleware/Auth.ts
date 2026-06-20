import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import config from "../config/index.js";

interface UserPayload {
    id : number,
    email : string
}

export const handleAuth = ( req : Request, res :Response, next : NextFunction) : void => {
try {
    const token = req.cookies.accessToken;

    if (!token) {
        res.status(401).json({
        message: "No AccesToken Found!",
      });
      return;
    }

    const decoded = jwt.verify(
        token,
        config.Access_JWT
    ) as UserPayload;
    
    req.user = decoded;
    next();

  } catch (error) {
    console.log(error);
    
     res.status(401).json({
      message: "Token Invalid",
    });
    return
  }
} 