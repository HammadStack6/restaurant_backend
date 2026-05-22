const db = require("../db");

const getFoods = (req, res) => {

    db.query("SELECT * FROM foods", (err, result) => {

        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }

    });

};

const addFood = (req, res) => {

    const { name, price, description, category, image } = req.body;

    const sql =
        "INSERT INTO foods(name, price, description, category, image) VALUES (?, ?, ?, ?, ?)";

    db.query(
        sql,
        [name, price, description, category, image],
        (err, result) => {

            if (err) {
                res.status(500).json(err);
            } else {
                res.json({
                    message: "Food Added"
                });
            }

        }
    );
};

const deleteFood = (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM foods WHERE id=?",
        [id],
        (err, result) => {

            if (err) {
                res.status(500).json(err);
            } else {
                res.json({
                    message: "Food Deleted"
                });
            }
        }
    );
};

module.exports = {
    getFoods,
    addFood,
    deleteFood
};