const getResources = (req, res) => {
    res.json({ message: "Get all resources" });
};

const addResource = (req, res) => {
    res.json({ message: "Add a new resource" });
};

const updateResource = (req, res) => {
    res.json({ message: `Update resource with ID ${req.params.id}` });
};

const deleteResource = (req, res) => {
    res.json({ message: `Delete resource with ID ${req.params.id}` });
};

module.exports = { getResources, addResource, updateResource, deleteResource };
