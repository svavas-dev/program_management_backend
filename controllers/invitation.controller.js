const sequelize = require("../config/db");

const InvitationService = require("../services/invitationservice");
const EnterpriseUserService = require("../services/enterpriseuser.service");

/* =========================================================
   GET INVITATION BY TOKEN
========================================================= */

const getInvitationByToken = async (req, res) => {

  try {

    const { token } = req.params;

    const invitation =
      await InvitationService.getInvitationByToken(token);

    return res.status(200).json({
      success: true,
      data: invitation
    });

  } catch (err) {

    return res.status(404).json({
      success: false,
      message: err.message
    });

  }

};

/* =========================================================
   ACCEPT INVITATION
========================================================= */

const acceptInvitation = async (req, res) => {
  console.log("\n========== ACCEPT INVITATION CONTROLLER ==========");
  console.log("Request Body:", req.body);
  const transaction = await sequelize.transaction();

  try {

    const {
      token,
      iamUserId
    } = req.body;

    await InvitationService.acceptInvitation(
      token,
      transaction
    );
console.log("\n========== ACCEPT INVITATION ==========");
console.log("Token:", token);
console.log("iamUserId received:", iamUserId);
    const enterpriseUser =
      await EnterpriseUserService.createEnterpriseUser(
        token,
        iamUserId,
        transaction
      );

    await transaction.commit();

    return res.status(200).json({

      success: true,

      message: "Invitation accepted successfully.",

      data: enterpriseUser

    });

  } catch (err) {

    await transaction.rollback();

    return res.status(400).json({

      success: false,

      message: err.message

    });

  }

};

/* =========================================================
   REVOKE INVITATION
========================================================= */

const revokeInvitation = async (req, res) => {

  const transaction = await sequelize.transaction();

  try {

    const { invitationId } = req.params;

    const invitation =
      await InvitationService.revokeInvitation(
        invitationId,
        transaction
      );

    await transaction.commit();

    return res.status(200).json({

      success: true,

      message: "Invitation revoked successfully.",

      data: invitation

    });

  } catch (err) {

    await transaction.rollback();

    return res.status(400).json({

      success: false,

      message: err.message

    });

  }

};

/* =========================================================
   GET MY ENTERPRISE MEMBERSHIPS
========================================================= */



module.exports = {

  getInvitationByToken,

  acceptInvitation,

  revokeInvitation,



};