import { Request, Response } from "express";
import { flushCompileCache } from "node:module";
import { User } from "../types/user.type";

let users: User[] = [
    {id:1, name:'kone',  email:"kone@gmail.com"},
    {id:2, name:'konee', email:"khone@gmail.com"},
    {id:3, name:'koneeeeee', email:"khone@gmail.com"},
];

export const getUsers = (req: Request, res:Response) => {

    if(!req.query.limit){
        res.status(400).json({
            success : false,
            message: "Limit must required"
        })
        return;
    }
    
    console.log({
        query:req.query,
        page:req.query.page,
        limit:req.query.limit,
    })

    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const start = (page - 1) * limit;

    const _user = users.slice(start, start + limit);

    res.status(200).json({
        success: true,
        message:"Get users success",
        data:_user,
    });
};

export const getUserByParams = (req: Request, res: Response) => {
/*     console.log({
            query:req.params,
            id: req.params.id,
    })
    
    const id = Number(req.params.id);

    const user = users.find((u) => {return u.id === id});

    if(!user){
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }
        res.status(200).json({
        success: true,
        message:"Get users success",
        data:user,
    }); */

    const id = Number(req.params.id);

    if(!id){
        return res.status(400).json({
            success: false,
            message: " User must request"
        })
    }

    // Using find
    //const user = users.find((u) => {return u.id === id});

    //Using filter
    const user = users.filter((u) => {return u.id === id});

    if(!user.length) {
        return res.status(404).json({
            success: false,
            message: " user id not found " + id,
        })
    }

    console.log({
        params: req.params,
        id: req.params.id
    });

    res.status(200).json({
        success: true,
        message:"Get user success" + id,
        data:user, 
    })
};

/* export const getUserByQuery = (req: Request, res: Response) => {
    if (!req.query.filter || !req.query.value) {
        return res.status(400).json({
            success: false,
            message : "filter and value must request"
        })
    }
    const filter = String(req.query.filter);
    const value = String(req.query.value);

    const user = users.filter((u) => {
        return String(u[filter as keyof typeof u]).includes(value);})

    res.status(200).json({
        sccuess: true,
        message: "Get user sccuess",
        data: user
    })
}; */

export const findUser = (req: Request, res: Response) => {
    const keyWord = String(req.query.q);

    const _user = users.filter((u) => 
    u.name.toUpperCase().includes(keyWord.toUpperCase()) || 
    u.email.toUpperCase().includes(keyWord.toUpperCase())
)

if(!_user.length){
    return res.status(400).json({
        success: false,
        message: "Not found",
    })
}

res.status(200).json({
    success: true,
    message:"Get user success",
    data: _user,
})
};

export const addNewUser = (req: Request , res: Response) => {
    const data = req.body;

    if(!data.name){
        return res.status(400).json({
            success: false,
            message: "Name must required"
        })
    }

    if(!data.email){
        return res.status(400).json({
            success: false,
            message: "Email must required"
        })
    }
    const newUserId = users.length +1;
    const newUser = { id: newUserId, ...data};
    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "Create new user success",
        data: newUser,
    })
}

export const updateUserByAllKeys = (req: Request, res: Response) => {
  const userId = Number(req.params.id);
  if (!userId)
    return res
      .status(400)
      .json({ success: false, message: "User id must required" });

  const data = req.body;
  const existingUser = users.some((u) => u.id === userId);
  if (!existingUser)
    return res
      .status(404)
      .json({ success: false, message: "This user not foud" });

  let updateUserData = {};

  users = users.map((u) => {
    if (u.id === userId) {
      updateUserData = { ...u, ...data };
      return { ...u, ...data };
    }

    return u;
  });

  res.status(200).json({
    success: true,
    message: "Update user success",
    data: updateUserData,
  });
};

export const updateUser = (req:Request, res:Response) =>{
    const userId = Number(req.params.id);
    const userIndex = users.findIndex((u)=>u.id === userId);

    if(userIndex <0 ){
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }

    const data = req.body

    users[userIndex].name = data.name;
    users[userIndex].email = data.email;

    res.status(200).json({
        success: true,
        message: "Update user success",
        data: users[userIndex]
    })
}

export const delateUser = (req: Request, res: Response) => {
    const userId = Number(req.params.id);
    
    if(!userId) {
        return res.status(400).json({
            success: false,
            message:"User id is required"
        })
    }


    const Index = users.findIndex((u) => u.id === userId);

    if(Index<0) {
        return res.status(404).json({
            success: false,
            message:"User not found"
        })
    }

    const delatedUser = users[Index];

    users.splice(Index, 1);

    res.status(200).json({
        success:true,
        message:"Delate user success",
        data:delatedUser
    })
}
