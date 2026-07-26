const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Invitation = sequelize.define(
  "invitations",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    /* =========================================================
       ENTERPRISE CONTEXT
    ========================================================= */

    enterpriseId: {
      type: DataTypes.UUID,
      allowNull: false
    },

    programId: {
      type: DataTypes.UUID,
      allowNull: true
    },

    /* =========================================================
       INVITATION DETAILS
    ========================================================= */

    invitedBy: {
      type: DataTypes.UUID,
      allowNull: true
    },

    identityUserId: {
      type: DataTypes.UUID,
      allowNull: true
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false
    },

    role: {
      type: DataTypes.ENUM(
        "MODERATOR",
        "SCHOOL_MANAGEMENT",
        "VC_PROVC",
        "ADMIN",
        "REGISTRAR",
        "DEAN_DIRECTORS",
        "PROGRAM_MANAGER",
        "HODs",
        "FACULTY_MENTORS"
      ),
      allowNull: false
    },

    /* =========================================================
       INVITATION TOKEN
    ========================================================= */

    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    /* =========================================================
       STATUS
    ========================================================= */

    status: {
      type: DataTypes.ENUM(
        "PENDING",
        "ACCEPTED",
        "EXPIRED",
        "REVOKED"
      ),
      defaultValue: "PENDING"
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false
    },

    acceptedAt: {
      type: DataTypes.DATE,
      allowNull: true
    },

    lastSentAt: {
      type: DataTypes.DATE,
      allowNull: true
    }
  },
  {
    timestamps: true,
    underscored: true
  }
);

module.exports = Invitation;