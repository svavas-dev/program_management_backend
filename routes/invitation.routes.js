const express = require("express");

const router = express.Router();

const InvitationController = require("../controllers/invitation.controller");
const EnterpriseUserController = require("../controllers/enterprise.controller");
const authMiddleware = require("../middleware/auth.middleware");
/* =========================================================
   INTERNAL APIS (IAM ↔ PRODUCT)
========================================================= */

// Validate invitation token
router.get(
  "/internal/invitations/:token",
  InvitationController.getInvitationByToken
);

// Accept invitation after IAM creates the user
router.post(
  "/internal/invitations/accept",
  InvitationController.acceptInvitation
);

/* =========================================================
   INVITATION MANAGEMENT
========================================================= */

// Revoke invitation
router.patch(
  "/invitations/:invitationId/revoke",
  InvitationController.revokeInvitation
);

/* =========================================================
   ENTERPRISE USER MANAGEMENT
========================================================= */

// // Get enterprise user by ID
// router.get(
//   "/users/:id",
//   EnterpriseUserController.getEnterpriseUser
// );

// // Get all users of an enterprise
// router.get(
//   "/enterprises/:enterpriseId/users",
//   EnterpriseUserController.getEnterpriseUsers
// );

// // Get all users of a program
// router.get(
//   "/programs/:programId/users",
//   EnterpriseUserController.getProgramUsers
// );

// // Remove enterprise user
// router.delete(
//   "/users/:id",
//   EnterpriseUserController.removeEnterpriseUser
// );

router.get(
    "/my-memberships",
    authMiddleware,
    EnterpriseUserController.getMyMemberships
);
module.exports = router;