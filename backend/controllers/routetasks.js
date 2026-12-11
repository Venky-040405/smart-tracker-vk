const tasks = [];


export const getTasks = async (req, res) => {
    res.status(200).json(tasks);
}

export const tasksfunc = async (req, res) => {
    const task = req.body;
    if (!task.title || task.title.trim() === "") {
        return res.status(400).json({ message: "Title is required" });
    }

    tasks.push(task);
    res.status(201).json({ message: "Task added successfully", tasks });

}

export const deleteTask = async (req, res) => {
    const { id } = req.params;
    console.log(id)
    tasks.map((elements, index) => {
        if (elements.id === parseInt(id)) {
            tasks.splice(index, 1)
        }
    })
    console.log(tasks);

    res.json({ message: "deleted" })
}


export const updateTask = (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }
    tasks[index] = { ...tasks[index], ...req.body, id: id };

    res.status(200).json(tasks[index]);
};
