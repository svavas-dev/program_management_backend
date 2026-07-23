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

    enterpriseId: {
      type: DataTypes.UUID,
      allowNull: false
    },

    programId: {
      type: DataTypes.UUID,
      allowNull: false
    },

    invitedBy: {
      type: DataTypes.UUID,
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

    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    status: {
      type: DataTypes.ENUM(
        "PENDING",
        "ACCEPTED",
        "EXPIRED",
        "CANCELLED"
      ),
      defaultValue: "PENDING"
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false
    },

    acceptedAt: {
      type: DataTypes.DATE
    }
  },
  {
    timestamps: true,
    underscored: true
  }
);

module.exports = Invitation;