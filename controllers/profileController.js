const Profile = require('../models/profileModel');

// GET all profiles
const getProfiles = (req, res) => {
    const profiles = Profile.getAllProfiles();

    res.status(200).json({
        success: true,
        data: profiles
    });
};

// GET profile by ID
const getProfile = (req, res) => {
    const id = Number(req.params.id);

    const profile = Profile.getProfileById(id);

    if (!profile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found"
        });
    }

    res.status(200).json({
        success: true,
        data: profile
    });
};

// POST create profile
const createProfile = (req, res) => {
    const newProfile = Profile.createProfile(req.body);

    res.status(201).json({
        success: true,
        message: "Profile created successfully",
        data: newProfile
    });
};

// PUT update profile
const updateProfile = (req, res) => {
    const id = Number(req.params.id);

    const updatedProfile = Profile.updateProfile(id, req.body);

    if (!updatedProfile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: updatedProfile
    });
};

// DELETE profile
const deleteProfile = (req, res) => {
    const id = Number(req.params.id);

    const deletedProfile = Profile.deleteProfile(id);

    if (!deletedProfile) {
        return res.status(404).json({
            success: false,
            message: "Profile not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Profile deleted successfully",
        data: deletedProfile
    });
};

module.exports = {
    getProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
};