const db = require("../config/db");
const calculateDistance = require("../utils/distance");

exports.addSchool = (req, res) => {
    const { name, address, latitude, longitude } = req.body;

    if (!name || !address || latitude == null || longitude == null) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        });
    }

    if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({
            success: false,
            message: "Latitude and Longitude must be numbers",
        });
    }

    const sql =
        "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, address, latitude, longitude], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }

        res.status(201).json({
            success: true,
            message: "School added successfully",
            schoolId: result.insertId,
        });
    });
};

exports.listSchools = (req, res) => {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
        return res.status(400).json({
            success: false,
            message: "Latitude and Longitude are required",
        });
    }

    db.query("SELECT * FROM schools", (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }

        const schoolsWithDistance = results.map((school) => {
            const distance = calculateDistance(
                parseFloat(latitude),
                parseFloat(longitude),
                school.latitude,
                school.longitude
            );

            return {
                ...school,
                distance: distance.toFixed(2) + " km",
            };
        });

        schoolsWithDistance.sort(
            (a, b) => parseFloat(a.distance) - parseFloat(b.distance)
        );

        res.status(200).json({
            success: true,
            schools: schoolsWithDistance,
        });
    });
};