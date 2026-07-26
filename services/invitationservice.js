const crypto = require("crypto");

const { 
  Invitation
} = require("../models");

/* =========================================================
   GENERATE INVITATION TOKEN
========================================================= */

const generateInvitationToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

/* =========================================================
   CREATE INVITATION
========================================================= */

const createInvitation = async (
  {
    enterpriseId,
    programId = null,
    invitedBy = null,
    name,
    email,
    role
  },
  transaction
) => {

  const token = generateInvitationToken();

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);

  return Invitation.create(
    {
      enterpriseId,
      programId,
      invitedBy,
      name,
      email,
      role,
      token,
      status: "PENDING",
      expiresAt
    },
    {
      transaction
    }
  );

};

/* =========================================================
   CREATE MODERATOR INVITATION
========================================================= */

const createModeratorInvitation = async (
  enterprise,
  billingRequest,
  transaction
) => {

  return createInvitation(
    {
      enterpriseId: enterprise.id,

      name: billingRequest.moderatorName,

      email: billingRequest.moderatorEmail,

      role: "MODERATOR"
    },
    transaction
  );

};

/* =========================================================
   CREATE COORDINATOR INVITATIONS
========================================================= */

const createCoordinatorInvitations = async (
  enterprise,
  programs,
  accounts,
  transaction
) => {

  const invitations = [];

  for (let i = 0; i < programs.length; i++) {

    const invitation =
      await createInvitation(
        {
          enterpriseId: enterprise.id,

          programId: programs[i].id,

          name: accounts[i].coordinatorName,

          email: accounts[i].coordinatorEmail,

          role: "PROGRAM_MANAGER"
        },
        transaction
      );

    invitations.push(invitation);

  }

  return invitations;

};

/* =========================================================
   PROVISION ENTERPRISE INVITATIONS
========================================================= */

const provisionEnterpriseInvitations = async (
  enterprise,
  programs,
  billingRequest,
  transaction
) => {

  const moderatorInvitation =
    await createModeratorInvitation(
      enterprise,
      billingRequest,
      transaction
    );

  const coordinatorInvitations =
    await createCoordinatorInvitations(
      enterprise,
      programs,
      billingRequest.accounts,
      transaction
    );

  return [
    moderatorInvitation,
    ...coordinatorInvitations
  ];

};

/* =========================================================
   GET INVITATION BY TOKEN
========================================================= */

const getInvitationByToken = async (token) => {

  const invitation = await Invitation.findOne({
    where: {
      token
    }
  });

  if (!invitation) {
    throw new Error("Invitation not found.");
  }

  if (invitation.status !== "PENDING") {
    throw new Error("Invitation is no longer valid.");
  }

  if (new Date() > invitation.expiresAt) {

    await invitation.update({
      status: "EXPIRED"
    });

    throw new Error("Invitation has expired.");
  }

  return {
    invitationId: invitation.id,

    enterpriseId: invitation.enterpriseId,

    programId: invitation.programId,

    name: invitation.name,

    email: invitation.email,

    role: invitation.role,

    status: invitation.status,

    expiresAt: invitation.expiresAt
  };

};

/* =========================================================
   ACCEPT INVITATION
========================================================= */

const acceptInvitation = async (
  token,
  transaction
) => {

  const invitation =
    await Invitation.findOne({
      where: {
        token
      },
      transaction
    });

  if (!invitation) {
    throw new Error("Invitation not found.");
  }

  if (invitation.status !== "PENDING") {
    throw new Error("Invitation is no longer valid.");
  }

  if (new Date() > invitation.expiresAt) {

    await invitation.update(
      {
        status: "EXPIRED"
      },
      {
        transaction
      }
    );

    throw new Error("Invitation has expired.");
  }

  await invitation.update(
    {
      status: "ACCEPTED",
      acceptedAt: new Date()
    },
    {
      transaction
    }
  );

  return invitation;

};

/* =========================================================
   REVOKE INVITATION
========================================================= */

const revokeInvitation = async (
  invitationId,
  transaction
) => {

  const invitation =
    await Invitation.findByPk(
      invitationId,
      {
        transaction
      }
    );

  if (!invitation) {
    throw new Error("Invitation not found.");
  }

  if (invitation.status === "ACCEPTED") {
    throw new Error("Accepted invitations cannot be revoked.");
  }

  await invitation.update(
    {
      status: "REVOKED"
    },
    {
      transaction
    }
  );

  return invitation;

};

module.exports = {

  createInvitation,

  createModeratorInvitation,

  createCoordinatorInvitations,

  provisionEnterpriseInvitations,

  getInvitationByToken,

  acceptInvitation,

  revokeInvitation

};