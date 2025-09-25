// const jwt = require("jsonwebtoken");

// const middleware = async (req, res, next) => {
//   try {
//     // read token from headers
//     let token = req.header("token");  
//  console.log(token);
//     if (!token) {
//       return res.status(400).json({ message: "Token not found" });
     
//     }
//     let decoded = jwt.verify(token, "SecretKey");
//     req.user = decoded.user;
//     console.log(req.user)
//     next();

//   } catch (err) {
//     console.log(err);
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// module.exports = middleware;
const jwt = require("jsonwebtoken");

const middleware = async (req, res, next) => {
  try {
    const token = req.header("token");  
    if (!token) {
      return res.status(400).json({ message: "Token not found" });
    }

    const decoded = jwt.verify(token, "SecretKey");
    req.user = decoded.user;  // attach user info to request
    next();
  } catch (err) {
    console.log(err);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = middleware;
