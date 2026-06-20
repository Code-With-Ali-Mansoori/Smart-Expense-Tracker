import jwt from "jsonwebtoken";
import config from "../config/index.js";

interface userData {
    id : number,
    email : string
}

// Access Token - Short lived
export const generateAccessToken = (user: userData) => {
  return jwt.sign(
    { 
      userId: user.id,
      email: user.email,
    },
    config.Access_JWT, { expiresIn: '10m'}
  );
};

// Refresh Token - Long lived
export const generateRefreshToken = (user : userData) => {

  return jwt.sign(
    { 
      userId: user.id,
      email: user.email,
    }, 
    config.Refresh_JWT, { expiresIn: '1d' }
  );

};