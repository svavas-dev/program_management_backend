// models/associations.js

const Enterprise = require("./enterprise");
const Program = require("./programs");
const EnterpriseUser = require("./enterpriseuser");
const Invitation = require("./invitation");
const sequelize = require("../config/db");

/* =========================================================
   Enterprise ↔ Program
========================================================= */

Enterprise.hasMany(Program, {
  foreignKey: "enterpriseId",
  as: "programs",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Program.belongsTo(Enterprise, {
  foreignKey: "enterpriseId",
  as: "enterprise",
});

/* =========================================================
   Enterprise ↔ EnterpriseUser
========================================================= */

Enterprise.hasMany(EnterpriseUser, {
  foreignKey: "enterpriseId",
  as: "users",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

EnterpriseUser.belongsTo(Enterprise, {
  foreignKey: "enterpriseId",
  as: "enterprise",
});

/* =========================================================
   Program ↔ EnterpriseUser
========================================================= */

Program.hasMany(EnterpriseUser, {
  foreignKey: "programId",
  as: "users",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

EnterpriseUser.belongsTo(Program, {
  foreignKey: "programId",
  as: "program",
});

/* =========================================================
   Enterprise ↔ Invitation
========================================================= */

Enterprise.hasMany(Invitation, {
  foreignKey: "enterpriseId",
  as: "invitations",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Invitation.belongsTo(Enterprise, {
  foreignKey: "enterpriseId",
  as: "enterprise",
});

/* =========================================================
   Program ↔ Invitation
========================================================= */

Program.hasMany(Invitation, {
  foreignKey: "programId",
  as: "invitations",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Invitation.belongsTo(Program, {
  foreignKey: "programId",
  as: "program",
});

/* =========================================================
   EnterpriseUser ↔ Invitation
   (User who sent the invitation)
========================================================= */

EnterpriseUser.hasMany(Invitation, {
  foreignKey: "invitedBy",
  as: "sentInvitations",
});

Invitation.belongsTo(EnterpriseUser, {
  foreignKey: "invitedBy",
  as: "invitedByUser",
});

/* =========================================================
   EnterpriseUser ↔ Invitation
   (User who accepted the invitation)
========================================================= */

EnterpriseUser.hasMany(Invitation, {
  foreignKey: "iamUserId",
  as: "acceptedInvitations",
});

Invitation.belongsTo(EnterpriseUser, {
  foreignKey: "iamUserId",
  as: "acceptedByUser",
});

module.exports = {
  Enterprise,
  Program,
  EnterpriseUser,
  Invitation,
  sequelize,
};