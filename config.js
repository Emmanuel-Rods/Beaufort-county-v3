const base = "https://beaufortcountysc-energovpub.tylerhost.net/apps"; // No trailing slash

const dateOffset = 2; // 1 = yesterday

// statuses that need to pulled using daily.js
const requiredStatuses = ["Issued", "Complete", "On Hold"]; // Issued , complete , on hold

// permit types
const requiredSecondaryData = [
  "BMT-Building (Residential) - New Single Family",
  "Building Residential New",
  "Building Residential Addition",
  "Building Commercial New",
];

//status that need be updated
const updateStatuses = ["Issued"];

// exports
module.exports = {
  base,
  dateOffset,
  requiredStatuses,
  requiredSecondaryData,
  updateStatuses,
};
