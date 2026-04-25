let services = require('../data/services.json');
let saved = [];
let hired = [];


exports.getServices = (req, res) => {
    res.status(200).json(services);
};

exports.getServiceById = (req, res) => {
    const id = parseInt(req.params.id);

    // check if id is a valid number
    if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID format" });
    }

    const service = services.find(s => s.id === id);

    if (!service) {
        return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json(service);
};

exports.addService = (req, res) => {
    const { title, category, price, rating, description, delivery, seller } = req.body;

    // basic validation
    if (!title || !category || !price) {
        return res.status(400).json({ message: "title, category, and price are required" });
    }

    const newService = {
        id: services.length + 1,
        title,
        category,
        price: parseFloat(price),
        rating: rating ? parseFloat(rating) : 0,
        description: description || "",
        delivery: delivery || "TBD",
        seller: seller || "Unknown"
    };

    services.push(newService);
    res.status(201).json({ message: "Service added!", service: newService });
};

exports.saveService = (req, res) => {
    // validate the body
    if (!req.body || !req.body.id) {
        return res.status(400).json({ message: "Invalid data, id is required" });
    }

    const alreadySaved = saved.find(s => s.id === req.body.id);
    if (alreadySaved) {
        return res.status(200).json({ message: "Already saved!" });
    }

    saved.push(req.body);
    res.status(200).json({ message: "Saved successfully!" });
};

exports.hireService = (req, res) => {
    if (!req.body || !req.body.id) {
        return res.status(400).json({ message: "Invalid data, id is required" });
    }

    const alreadyHired = hired.find(h => h.id === req.body.id);
    if (alreadyHired) {
        return res.status(200).json({ message: "Already hired!" });
    }

    hired.push(req.body);
    res.status(200).json({ message: "Hired successfully!" });
};

exports.getSaved = (req, res) => {
    res.status(200).json(saved);
};

exports.getHired = (req, res) => {
    res.status(200).json(hired);
};