const {
  EnterpriseUser,
  Invitation
} = require("../models");

/* =========================================================
   CREATE ENTERPRISE USER
========================================================= */

const createEnterpriseUser = async (
  token,
  iamUserId,
  transaction 
) => {

  const invitation = await Invitation.findOne({
    where: {
      token
    },
    transaction
  });

  if (!invitation) {
    throw new Error("Invitation not found.");
  }

  if (invitation.status !== "ACCEPTED") {
    throw new Error("Invitation has not been accepted.");
  }

  const existingUser = await EnterpriseUser.findOne({
    where: {
      enterpriseId: invitation.enterpriseId,
      programId: invitation.programId,
      iamUserId
    },
    transaction
  });

  if (existingUser) {
    throw new Error("Enterprise user already exists.");
  }
console.log("\n========== ACCEPT INVITATION ==========");
console.log("Token:", token);
console.log("iamUserId received:", iamUserId);
  const enterpriseUser = await EnterpriseUser.create(
    {
      enterpriseId: invitation.enterpriseId,

      programId: invitation.programId,

      iamUserId,

      role: invitation.role,

      status: "ACTIVE",

      joinedAt: new Date()
    },
    {
      transaction
    }
  );

  return enterpriseUser;

};

/* =========================================================
   GET ENTERPRISE USER
========================================================= */

const getEnterpriseUser = async (id) => {

  return EnterpriseUser.findByPk(id);

};

/* =========================================================
   GET USERS OF ENTERPRISE
========================================================= */

const getEnterpriseUsers = async (enterpriseId) => {

  return EnterpriseUser.findAll({

    where: {

      enterpriseId

    }

  });

};

/* =========================================================
   GET USERS OF PROGRAM
========================================================= */

const getProgramUsers = async (programId) => {

  return EnterpriseUser.findAll({

    where: {

      programId

    }

  });

};

/* =========================================================
   REMOVE USER
========================================================= */

const removeEnterpriseUser = async (
  id,
  transaction
) => {

  const user =
    await EnterpriseUser.findByPk(
      id,
      {
        transaction
      }
    );

  if (!user) {
    throw new Error("Enterprise user not found.");
  }

  await user.destroy({
    transaction
  });

};

/* =========================================================
   GET MY MEMBERSHIPS
========================================================= */

const getMyMemberships = async (iamUserId) => {
  console.log("\n========== GET MY MEMBERSHIPS ==========");
  console.log("Incoming iamUserId:", iamUserId);

  const memberships = await EnterpriseUser.findAll({
    where: {
      iamUserId,
      status: "ACTIVE"
    },
    raw: true
  });

  console.log("Memberships found:", memberships);

  return memberships.map(m => ({
    id: m.id,
    enterpriseId: m.enterpriseId,
    programId: m.programId,
    role: m.role
  }));
};

module.exports = {

  createEnterpriseUser,

  getEnterpriseUser,

  getEnterpriseUsers,

  getProgramUsers,

  removeEnterpriseUser,

    getMyMemberships

};