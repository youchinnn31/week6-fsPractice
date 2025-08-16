import express from "express";
import {Request,Response,NextFunction} from "express";
import fs from "fs";        
import path from "path";
import helloRouter from "./routes/hello";

const app = express();
const PORT = 3000;
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use("/hello",helloRouter);
app.use((err:any,req:Request,res:Response,next:NextFunction) => {
    console.log(err.stack);
    res.status(500).json({error:"Internal Server Error"});
});
app.use(express.static("public"));

const filePath = path.join(__dirname,"data.txt");

app.get("/",(req:Request,res:Response) => {
    if(fs.existsSync(filePath)){
        const content = fs.readFileSync(filePath,"utf-8");
        res.send(`ファイルの内容：${content}`);
    }else{
        res.send("ファイルがありません");
    }
})

app.post("/write",(req:Request,res:Response) => {
    const {text} = req.body;
    fs.writeFileSync(filePath,text,"utf-8");
    res.json({message:"ファイルに書き込みました",text});
});

app.get("/download",(req:Request,res:Response) => {
    res.download(filePath);
});

app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
