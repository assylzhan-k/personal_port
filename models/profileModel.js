let profiles = [
    {
        id: 1,
        name: "Alex Johnson",
        email: "alex@gmail.com",
        professionalTitle: "Software Engineer",
        biography: "Experienced software developer."
    },
    {
        id: 2,
        name: "Sarah Smith",
        email: "sarah@gmail.com",
        professionalTitle: "UI/UX Designer",
        biography: "Creative designer interested in user experience."
    }
];

let nextId = 3;

// Get all profiles
const getAllProfiles = () => {
    return profiles;
};

// Get profile by ID
const getProfileById = (id) => {
    return profiles.find(profile => profile.id === id);
};

// Create profile
const createProfile = (data) => {
    const newProfile = {
        id: nextId++,
        ...data
    };

    profiles.push(newProfile);
    return newProfile;
};

// Update profile
const updateProfile = (id, data) => {
    const index = profiles.findIndex(profile => profile.id === id);
    if (index === -1) {
        return null;
    }
    profiles[index] = {
        id,
        ...data
    };
    return profiles[index];
};
// Delete profile
const deleteProfile = (id) => {
    const index = profiles.findIndex(profile => profile.id === id);
    if (index === -1) {
        return null;
    }
    const deletedProfile = profiles.splice(index, 1)[0];
    return deletedProfile;
};
module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};