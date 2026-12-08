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
    console.log(tasks);

    res.status(201).json({ message: "Task added successfully", tasks });

}

export const deleteTask = async (req, res) => {
    const { id } = req.params;
    tasks.reduce(tasks => tasks.id !== parseInt(id))

    console.log(tasks);


}