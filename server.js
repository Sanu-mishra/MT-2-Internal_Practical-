const express = require('express');
const app = express();

let agents = [
	{id: 1, name: "winter soldier", designation: "Siberia"},
	{id: 2, name: "agent citwell", designation: "washington DC"},
	{id: 3, name: "black widow", designation: "CIA"}
];

app.use(express.json());

app.get("/classified", (req, res)=>{
	res.json(agents);
});

app.post("/classified", (req, res)=>{
	let id = req.body.id;
	let name = req.body.name;
	let designation = req.body.designation;

	let temp = {id: id, name: name, designation: designation};
	agents.push(temp);

	res.sendStatus(201);
});

app.put("/classified/:id", (req, res)=>{
	let id = Number(req.params.id);
	for(let i of agents){
		if(i.id == id){
			i.name = req.body.name;
			i.designation = req.body.designation;
			return res.sendStatus(201);
		}
	}
	res.sendStatus(404);
})

app.delete("/classified/:id", (req, res)=>{
	let id = Number(req.params.id);
	const initialLength = agents.length;
	agents = agents.filter(agent => agent.id !== id);
	if (agents.length === initialLength) {
		return res.sendStatus(404);
	}

	res.sendStatus(200);
});

app.listen(3000, ()=>{
	console.log("server is listening...");
})