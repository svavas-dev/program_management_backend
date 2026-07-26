const ProvisioningService = require("../services/provisioning.service");
const AllocationService = require("../services/allocation.service");
const enterpriseUserService = require("../services/enterpriseUser.service");

/* =========================================================
   PROVISION ENTERPRISE
========================================================= */

const provisionEnterprise = async (req, res) => {
  try {
    const { requestId } = req.body;

    if (!requestId) {
      return res.status(400).json({
        success: false,
        message: "Request ID is required."
      });
    }

    const result = await ProvisioningService.provisionEnterprise(requestId);

    return res.status(201).json({
      success: true,
      message: "Enterprise provisioned successfully.",
      data: result
    });

  } catch (error) {
    console.error("Provision Enterprise Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================================================
   ALLOCATE PROGRAMS
========================================================= */

const allocatePrograms = async (req, res) => {
  try {
    const { enterpriseId, accounts } = req.body;

    if (!enterpriseId) {
      return res.status(400).json({
        success: false,
        message: "Enterprise ID is required."
      });
    }

    if (!accounts || !Array.isArray(accounts)) {
      return res.status(400).json({
        success: false,
        message: "Accounts are required."
      });
    }

    const result = await AllocationService.allocatePrograms(
      enterpriseId,
      accounts
    );

    return res.status(201).json({
      success: true,
      message: "Programs allocated successfully.",
      data: result
    });

  } catch (error) {
    console.error("Allocate Programs Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
const getMyMemberships = async (req, res) => {

  try {

    const { id: iamUserId } = req.user;

    const memberships =
      await enterpriseUserService.getMyMemberships(
        iamUserId
      );

    return res.status(200).json({

      success: true,

      memberships

    });

  } catch (err) {

    return res.status(500).json({

      success: false,

      message: err.message

    });

  }

};
module.exports = {
  provisionEnterprise,
  allocatePrograms,
  getMyMemberships
};