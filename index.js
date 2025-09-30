const express = require("express");
const app = express();
let port = 8080;
let path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "Public")));
app.use(express.urlencoded({ extended: true }));
const { v4: uuid4 } = require('uuid');
uuid4();
app.post("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    id = Number(id);
    let post = posts.find((p) => p.id === id);
    if (!post) return res.status(404).send("Post not found");
    post.bio = req.body.bio;
    res.redirect(`/posts/${id}`);
});
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    id = Number(id);
    let post = posts.find((p) => p.id === id);
    if (!post) return res.status(404).send("Post not found");
    res.render("edit.ejs", { post });
});


app.listen(port,()=>{
    console.log("Server is Running on port ",port)
})

//api

let posts = [
    { id: 1, username: "AyeshaK", bio: "Front-end developer who loves React and Tailwind." },
    { id: 2, username: "AliCoder", bio: "Backend engineer exploring Node.js and databases." },
    { id: 3, username: "SaraTech", bio: "AI enthusiast and Python programmer." },
    { id: 4, username: "DevHassan", bio: "Cybersecurity student, learning penetration testing." },
    { id: 5, username: "FatimaWrites", bio: "Tech blogger writing about modern web apps." },
    { id: 6, username: "OmarDesigns", bio: "UI/UX designer passionate about clean interfaces." },
    { id: 7, username: "ZaraAI", bio: "Working on machine learning models in TensorFlow." },
    { id: 8, username: "BilalCloud", bio: "Exploring AWS and cloud native applications." },
    { id: 9, username: "NoorBuilds", bio: "Mobile app developer using Flutter and Dart." },
    { id: 10, username: "TariqData", bio: "Data analyst who loves SQL and dashboards." },
    { id: 11, username: "HamzaDev", bio: "Full-stack developer focusing on MERN stack." },
    { id: 12, username: "SanaCodes", bio: "Software engineer learning DevOps practices." },
    { id: 13, username: "ImranAI", bio: "Interested in deep learning and neural networks." },
    { id: 14, username: "LaibaUX", bio: "UX researcher passionate about human-centered design." },
    { id: 15, username: "RizwanScripts", bio: "Automation enthusiast writing Python scripts." },
    { id: 16, username: "MehwishWrites", bio: "Content creator covering new tech trends." },
    { id: 17, username: "AdilJS", bio: "JavaScript lover building cool web apps." },
    { id: 18, username: "MariamML", bio: "Machine learning student experimenting with models." },
    { id: 19, username: "ShahidOps", bio: "DevOps engineer exploring CI/CD pipelines." },
    { id: 20, username: "KiranCloud", bio: "Cloud computing learner focusing on Azure." },
    { id: 21, username: "UsmanBuilds", bio: "Game developer learning Unity and C#." },
    { id: 22, username: "HiraData", bio: "Data scientist experimenting with Kaggle datasets." },
    { id: 23, username: "AsadEngineer", bio: "Software engineer exploring microservices." },
    { id: 24, username: "NidaTech", bio: "Mobile app enthusiast working on Android apps." },
    { id: 25, username: "FarhanCyber", bio: "Studying ethical hacking and system security." },
    { id: 26, username: "LubnaDev", bio: "Web developer creating responsive websites." },
    { id: 27, username: "YasirCode", bio: "Backend specialist interested in APIs." },
    { id: 28, username: "AreebaAI", bio: "Building AI chatbots and natural language tools." },
    { id: 29, username: "JunaidSys", bio: "Systems administrator learning Linux deeply." },
    { id: 30, username: "SamraCloud", bio: "Exploring serverless architecture and cloud tools." },
    { id: 31, username: "KamranDB", bio: "Database designer focused on MySQL and MongoDB." },
    { id: 32, username: "IqraDev", bio: "Learning Flutter to create cross-platform apps." },
    { id: 33, username: "NomanScripts", bio: "Enjoys scripting in Bash and Python." },
    { id: 34, username: "BushraWeb", bio: "Front-end developer passionate about accessibility." },
    { id: 35, username: "TalhaCoder", bio: "Full-stack learner building personal projects." },
    { id: 36, username: "RidaAI", bio: "Interested in AI ethics and data privacy." },
    { id: 37, username: "ShayanTech", bio: "Tech enthusiast experimenting with IoT devices." },
    { id: 38, username: "MahnoorUX", bio: "Designing user experiences for mobile platforms." },
    { id: 39, username: "FahadML", bio: "Training models with scikit-learn and PyTorch." },
    { id: 40, username: "HumaWrites", bio: "Writing tutorials about programming for beginners." },
    { id: 41, username: "AdeelDev", bio: "Exploring TypeScript for large applications." },
    { id: 42, username: "SadiaOps", bio: "Interested in monitoring and observability tools." },
    { id: 43, username: "MubashirCloud", bio: "Working with Kubernetes and Docker." },
    { id: 44, username: "AnumDesigns", bio: "UI designer focusing on minimal design systems." },
    { id: 45, username: "OwaisAI", bio: "Researching reinforcement learning." },
    { id: 46, username: "NashitDev", bio: "PHP developer creating CMS plugins." },
    { id: 47, username: "SehrishTech", bio: "Interested in blockchain and Web3 projects." },
    { id: 48, username: "ArslanData", bio: "Analyzing data with Python and Power BI." },
    { id: 49, username: "ZainFullstack", bio: "Enjoys working on both frontend and backend." },
    { id: 50, username: "HafsaDev", bio: "Learning about APIs and third-party integrations." },
    { id: 51, username: "RehanCoder", bio: "Experimenting with Arduino and robotics." }
];

app.get("/posts", (req, res) => {
    res.render("index", { posts });
})
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})
app.post("/posts",(req,res)=>{
    let { username, bio }=req.body;
    posts.push({username,bio})
    res.redirect("/posts")
})
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    id = Number(id); // Convert id to number
    let post = posts.find((p) => p.id === id); // Correct arrow function
    console.log(post);
    res.render("show.ejs",{ post });
});
app.get("/posts/:id/edit",(req,res)=>{
    let { id }=req.params;

})
app.post("/posts/:id/delete", (req, res) => {
    let { id } = req.params;
    id = Number(id);
    // Remove post from array
    posts = posts.filter(p => p.id !== id);
    // Redirect to posts page
    res.redirect("/posts");
});
