const db = require("../config/db");

const addSchool = (req, res) => {
    const { name, address, latitude, longitude } = req.body;

    // Check required fields
    if (
        !name ||
        !address ||
        latitude == null ||
        longitude == null
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Validate latitude & longitude
    if (
        typeof latitude !== "number" ||
        typeof longitude !== "number"
    ) {
        return res.status(400).json({
            success: false,
            message: "Latitude and longitude must be numbers"
        });
    }

    const sql =
        "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

    db.query(
        sql,
        [name, address, latitude, longitude],
        (err, result) => {
            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Database error"
                });
            }

            res.status(201).json({
                success: true,
                message: "School added successfully",
                schoolId: result.insertId
            });
        }
    );
};

// Haversine Formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;

    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
};

const listSchools = (req, res) => {
    const { latitude, longitude } = req.query;

    // Validate query params
    if (!latitude || !longitude) {
        return res.status(400).json({
            success: false,
            message: "Latitude and longitude are required"
        });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    if (isNaN(userLat) || isNaN(userLon)) {
        return res.status(400).json({
            success: false,
            message: "Invalid latitude or longitude"
        });
    }

    db.query("SELECT * FROM schools", (err, results) => {
        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: "Database error"
            });
        }

        const sortedSchools = results
            .map((school) => {
                const distance = calculateDistance(
                    userLat,
                    userLon,
                    school.latitude,
                    school.longitude
                );

                return {
                    id: school.id,
                    name: school.name,
                    address: school.address,
                    latitude: school.latitude,
                    longitude: school.longitude,
                    distance: `${distance.toFixed(2)} km`
                };
            })
            .sort(
                (a, b) =>
                    parseFloat(a.distance) -
                    parseFloat(b.distance)
            );

        res.status(200).json({
            success: true,
            count: sortedSchools.length,
            schools: sortedSchools
        });
    });
};

module.exports = {
    addSchool,
    listSchools
};